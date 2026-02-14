import { z } from "zod";

export const serviceSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  processingTime: z.number().min(0).max(2000),
  errorRate: z.number().min(0).max(1),
  eventsPublished: z.array(z.string()),
  eventsSubscribed: z.array(z.string()),
  position: z.object({ x: z.number(), y: z.number() }),
  metadata: z.record(z.any()).optional(),
});
