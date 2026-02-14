export interface ServiceConfig {
  id: string;
  name: string;
  processingTime: number;
  errorRate: number;
  eventsPublished: string[];
  eventsSubscribed: string[];
  position: { x: number; y: number };
  metadata?: Record<string, any>;
}

export interface EventMessage {
  id: string;
  type: string;
  source: string;
  timestamp: number;
  data: any;
  traceId: string;
  parentId?: string;
  metadata: {
    retryCount: number;
    ttl: number;
    priority: number;
  };
}

export interface EventTrace {
  eventId: string;
  traceId: string;
  path: Array<{
    service: string;
    action:
      | "published"
      | "received"
      | "processed"
      | "failed"
      | "queued"
      | "retried"
      | "dead-letter";
    timestamp: number;
    latency?: number;
    error?: string;
  }>;
  completedAt?: number;
  status: "in-progress" | "completed" | "failed";
}

export interface SimulationStats {
  eventsProcessed: number;
  eventsPerSecond: number;
  avgLatency: number;
  p95Latency: number;
  p99Latency: number;
  errorRate: number;
  errorCount: number;
  queueDepths: Record<string, number>;
  deadLetterQueueDepth: number;
  startTime: number;
  uptime: number;
}

export interface FailureConfig {
  type: "crash" | "network-delay" | "message-loss" | "slow-consumer";
  serviceId?: string;
  probability?: number;
  duration?: number;
  delay?: number;
  lossRate?: number;
  startTime?: number;
  endTime?: number;
}

export interface SimulationConfig {
  id: string;
  name: string;
  services: ServiceConfig[];
  connections: Array<{ from: string; to: string; eventTypes: string[] }>;
  defaultProcessingTime: number;
  defaultErrorRate: number;
  globalSettings: {
    maxRetries: number;
    deadLetterEnabled: boolean;
    tracingEnabled: boolean;
    maxQueueSize: number;
  };
}
