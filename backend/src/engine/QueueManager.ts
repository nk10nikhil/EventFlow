import { EventMessage } from "./types.js";

interface QueueItem {
  priority: number;
  event: EventMessage;
}

export class QueueManager {
  private queues: Record<string, QueueItem[]> = {};
  private deadLetter: QueueItem[] = [];

  enqueue(serviceId: string, event: EventMessage) {
    const queue = this.queues[serviceId] || [];
    queue.push({ priority: event.metadata.priority, event });
    queue.sort((a, b) => b.priority - a.priority);
    this.queues[serviceId] = queue;
  }

  dequeue(serviceId: string) {
    const queue = this.queues[serviceId];
    if (!queue || queue.length === 0) return undefined;
    return queue.shift()?.event;
  }

  moveToDeadLetter(event: EventMessage) {
    this.deadLetter.push({ priority: event.metadata.priority, event });
  }

  getQueueDepths() {
    const depths: Record<string, number> = {};
    Object.entries(this.queues).forEach(([id, q]) => (depths[id] = q.length));
    return depths;
  }

  getDeadLetterDepth() {
    return this.deadLetter.length;
  }

  clear(serviceId?: string) {
    if (serviceId) {
      this.queues[serviceId] = [];
    } else {
      this.queues = {};
      this.deadLetter = [];
    }
  }
}
