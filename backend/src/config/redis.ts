import { RedisOptions } from "ioredis";

export const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";

export const redisOptions: RedisOptions = {
  maxRetriesPerRequest: null,
};
