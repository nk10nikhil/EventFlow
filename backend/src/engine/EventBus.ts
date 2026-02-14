import { EventEmitter } from "events";
import { EventMessage } from "./types.js";
import { v4 as uuid } from "uuid";

export class EventBus extends EventEmitter {
  publish(event: Omit<EventMessage, "id" | "timestamp">) {
    const message: EventMessage = {
      ...event,
      id: uuid(),
      timestamp: Date.now(),
    };
    this.emit("event", message);
    this.emit(event.type, message);
    return message;
  }
}
