import { EventBus } from "./EventBus.js";
import { QueueManager } from "./QueueManager.js";
import { TraceCollector } from "./TraceCollector.js";
import { FailureInjector } from "./FailureInjector.js";
import { ServiceRegistry } from "./ServiceRegistry.js";
import {
  EventMessage,
  SimulationConfig,
  SimulationStats,
  FailureConfig,
} from "./types.js";
import { v4 as uuid } from "uuid";

export class SimulationEngine {
  private bus = new EventBus();
  private queues = new QueueManager();
  private traces = new TraceCollector();
  private failures = new FailureInjector();
  private running = false;
  private startedAt = Date.now();
  private processedLatencies: number[] = [];
  private processed = 0;
  private errors = 0;
  private loopHandle: NodeJS.Timeout | null = null;
  private registry: ServiceRegistry;
  private status: "stopped" | "running" | "paused" = "stopped";

  constructor(
    private config: SimulationConfig,
    private emitUpdate: (payload: any) => void,
  ) {
    this.registry = new ServiceRegistry(config);
    this.bus.on("event", (event) => this.traces.initTrace(event));
    this.bus.on("event", (event) => this.routeEvent(event));
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.status = "running";
    this.startedAt = Date.now();
    this.loopHandle = setInterval(() => this.tick(), 20);
    this.emitState();
  }

  pause() {
    this.status = "paused";
    this.emitState();
  }

  stop(reason?: string) {
    this.running = false;
    this.status = "stopped";
    if (this.loopHandle) clearInterval(this.loopHandle);
    this.queues.clear();
    this.traces.clear();
    this.emitUpdate({ type: "simulation:stopped", reason });
    this.emitState();
  }

  injectEvent(event: Partial<EventMessage>) {
    const msg: EventMessage = {
      id: uuid(),
      type: event.type || "custom",
      source: event.source || "manual",
      timestamp: Date.now(),
      data: event.data || {},
      traceId: event.traceId || uuid(),
      parentId: event.parentId,
      metadata: event.metadata || { retryCount: 0, ttl: 10000, priority: 5 },
    };
    this.bus.publish(msg);
  }

  injectFailure(config: FailureConfig) {
    this.failures.add(config);
    this.emitUpdate({
      type: "simulation:failure-injected",
      failureConfig: config,
    });
  }

  private routeEvent(event: EventMessage) {
    const targets = this.registry
      .getConnections(event.source)
      .filter((c) => c.eventTypes.includes(event.type))
      .map((c) => c.to);
    targets.forEach((serviceId) => {
      if (this.failures.shouldDrop(event)) {
        this.traces.addStep(event.traceId, {
          service: serviceId,
          action: "failed",
          timestamp: Date.now(),
          error: "message-loss",
        });
        this.errors += 1;
        this.emitTrace(event.traceId);
        return;
      }
      this.traces.addStep(event.traceId, {
        service: serviceId,
        action: "queued",
        timestamp: Date.now(),
      });
      this.queues.enqueue(serviceId, event);
      this.emitTrace(event.traceId);
    });
    this.emitQueues();
  }

  private tick() {
    if (!this.running || this.status !== "running") return;
    this.config.services.forEach((service) => {
      const event = this.queues.dequeue(service.id);
      if (!event) return;
      if (this.failures.isCrashed(service.id)) {
        this.queues.moveToDeadLetter(event);
        this.traces.addStep(event.traceId, {
          service: service.id,
          action: "dead-letter",
          timestamp: Date.now(),
          error: "crash",
        });
        this.errors += 1;
        this.emitTrace(event.traceId);
        return;
      }
      const delay = service.processingTime + this.failures.getDelay(service.id);
      this.traces.addStep(event.traceId, {
        service: service.id,
        action: "received",
        timestamp: Date.now(),
      });
      this.emitTrace(event.traceId);
      setTimeout(() => this.processEvent(service.id, event, delay), delay);
    });
  }

  private processEvent(
    serviceId: string,
    event: EventMessage,
    latency: number,
  ) {
    const service = this.registry.getService(serviceId);
    if (!service) return;
    const failed = Math.random() < service.errorRate;
    if (failed) {
      this.errors += 1;
      const retried =
        event.metadata.retryCount < this.config.globalSettings.maxRetries;
      this.traces.addStep(event.traceId, {
        service: serviceId,
        action: "failed",
        timestamp: Date.now(),
        latency,
        error: "service-error",
      });
      this.emitTrace(event.traceId);
      if (retried) {
        const retryEvent: EventMessage = {
          ...event,
          metadata: {
            ...event.metadata,
            retryCount: event.metadata.retryCount + 1,
          },
        };
        this.traces.addStep(event.traceId, {
          service: serviceId,
          action: "retried",
          timestamp: Date.now(),
        });
        this.emitTrace(event.traceId);
        this.queues.enqueue(serviceId, retryEvent);
      } else if (this.config.globalSettings.deadLetterEnabled) {
        this.queues.moveToDeadLetter(event);
        this.traces.addStep(event.traceId, {
          service: serviceId,
          action: "dead-letter",
          timestamp: Date.now(),
          error: "max-retries",
        });
        this.emitTrace(event.traceId);
      }
      return;
    }

    this.processed += 1;
    this.processedLatencies.push(latency);
    this.traces.addStep(event.traceId, {
      service: serviceId,
      action: "processed",
      timestamp: Date.now(),
      latency,
    });
    this.emitTrace(event.traceId);

    service.eventsPublished.forEach((eventType) => {
      const newEvent: EventMessage = {
        id: uuid(),
        type: eventType,
        source: serviceId,
        timestamp: Date.now(),
        data: event.data,
        traceId: event.traceId,
        parentId: event.id,
        metadata: {
          retryCount: 0,
          ttl: event.metadata.ttl,
          priority: event.metadata.priority,
        },
      };
      this.bus.publish(newEvent);
      this.emitUpdate({
        type: "simulation:event",
        event: newEvent,
        trace: this.traces.get(event.traceId),
      });
    });

    this.emitStats();
    this.emitQueues();
  }

  private emitStats() {
    const latencies = this.processedLatencies.slice().sort((a, b) => a - b);
    const percentile = (p: number) =>
      latencies[Math.floor((p / 100) * latencies.length)] || 0;
    const stats: SimulationStats = {
      eventsProcessed: this.processed,
      eventsPerSecond:
        this.processed / ((Date.now() - this.startedAt) / 1000 + 0.001),
      avgLatency:
        latencies.reduce((a, b) => a + b, 0) / (latencies.length || 1),
      p95Latency: percentile(95),
      p99Latency: percentile(99),
      errorRate: this.processed
        ? this.errors / (this.processed + this.errors)
        : 0,
      errorCount: this.errors,
      queueDepths: this.queues.getQueueDepths(),
      deadLetterQueueDepth: this.queues.getDeadLetterDepth(),
      startTime: this.startedAt,
      uptime: Date.now() - this.startedAt,
    };
    this.emitUpdate({ type: "simulation:stats", stats });
  }

  private emitQueues() {
    this.emitUpdate({
      type: "simulation:queue-update",
      queueDepths: this.queues.getQueueDepths(),
    });
  }

  private emitState() {
    this.emitUpdate({
      type: "simulation:state",
      status: this.status,
      config: this.registry.getConfig(),
    });
  }

  private emitTrace(traceId: string) {
    const trace = this.traces.get(traceId);
    if (trace) this.emitUpdate({ type: "simulation:trace", trace });
  }

  getTraces() {
    return this.traces.all();
  }
}
