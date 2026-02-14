import { Worker } from "bullmq";
import { redisUrl, redisOptions } from "../config/redis.js";

export const cleanupWorker = new Worker(
  "cleanup-jobs",
  async (job) => {
    // Implement cleanup of old traces/queues if needed
    return job.data;
  },
  { connection: { url: redisUrl, ...redisOptions } },
);
