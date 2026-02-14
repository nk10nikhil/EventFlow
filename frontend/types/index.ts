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

export interface EventTrace {
  eventId: string;
  traceId: string;
  path: Array<{
    service: string;
    action: string;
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
