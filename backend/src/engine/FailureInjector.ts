import { FailureConfig, EventMessage } from "./types.js";

export class FailureInjector {
  private failures: FailureConfig[] = [];

  add(failure: FailureConfig) {
    const now = Date.now();
    this.failures.push({
      ...failure,
      startTime: now,
      endTime: failure.duration ? now + failure.duration : undefined,
    });
  }

  clear() {
    this.failures = [];
  }

  shouldDrop(event: EventMessage) {
    return this.failures.some(
      (f) =>
        f.type === "message-loss" &&
        Math.random() < (f.lossRate || f.probability || 0),
    );
  }

  getDelay(serviceId: string) {
    const delayFailure = this.failures.find(
      (f) =>
        f.type === "network-delay" &&
        (!f.serviceId || f.serviceId === serviceId),
    );
    return delayFailure?.delay || 0;
  }

  isCrashed(serviceId: string) {
    return this.failures.some(
      (f) => f.type === "crash" && (!f.serviceId || f.serviceId === serviceId),
    );
  }
}
