import { SimulationConfig, ServiceConfig } from "./types.js";

export class ServiceRegistry {
  constructor(private config: SimulationConfig) {}

  getService(id: string): ServiceConfig | undefined {
    return this.config.services.find((s) => s.id === id);
  }

  getSubscriptions(eventType: string) {
    return this.config.services.filter((s) =>
      s.eventsSubscribed.includes(eventType),
    );
  }

  getConnections(from: string) {
    return this.config.connections.filter((c) => c.from === from);
  }

  getConfig() {
    return this.config;
  }
}
