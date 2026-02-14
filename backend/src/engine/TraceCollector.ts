import { EventTrace, EventMessage } from "./types.js";

export class TraceCollector {
  private traces: Map<string, EventTrace> = new Map();

  initTrace(event: EventMessage) {
    const trace: EventTrace = {
      eventId: event.id,
      traceId: event.traceId,
      path: [
        {
          service: event.source,
          action: "published",
          timestamp: event.timestamp,
        },
      ],
      status: "in-progress",
    };
    this.traces.set(event.traceId, trace);
  }

  addStep(traceId: string, step: EventTrace["path"][number]) {
    const trace = this.traces.get(traceId);
    if (!trace) return;
    trace.path.push(step);
    if (step.action === "processed") trace.completedAt = step.timestamp;
    if (step.action === "failed" || step.action === "dead-letter")
      trace.status = "failed";
    if (step.action === "processed") trace.status = "completed";
  }

  get(traceId: string) {
    return this.traces.get(traceId);
  }

  all() {
    return Array.from(this.traces.values());
  }

  clear() {
    this.traces.clear();
  }
}
