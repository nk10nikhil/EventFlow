import { z } from "zod";
import { serviceSchema } from "./service-schema";

export const simulationSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  services: z.array(serviceSchema),
  connections: z.array(
    z.object({
      from: z.string(),
      to: z.string(),
      eventTypes: z.array(z.string()),
    }),
  ),
  defaultProcessingTime: z.number(),
  defaultErrorRate: z.number(),
  globalSettings: z.object({
    maxRetries: z.number(),
    deadLetterEnabled: z.boolean(),
    tracingEnabled: z.boolean(),
    maxQueueSize: z.number(),
  }),
});
