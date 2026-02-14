// Placeholder worker for long-running simulations using BullMQ
import { Worker } from "bullmq";
import { redisUrl, redisOptions } from "../config/redis.js";

export const simulationWorker = new Worker(
  "simulation-jobs",
  async (job) => {
    // For extended background processing; currently handled in-memory
    return job.data;
  },
  { connection: { url: redisUrl, ...redisOptions } },
);
