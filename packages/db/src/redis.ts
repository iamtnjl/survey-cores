import Redis from "ioredis";
import { getApiEnv } from "@survey-cores/env";

export function createRedis(redisUrl = getApiEnv().REDIS_URL) {
  if (!redisUrl) {
    return null;
  }

  return new Redis(redisUrl, {
    maxRetriesPerRequest: 1,
    lazyConnect: true
  });
}

export async function pingRedis(redis = createRedis()) {
  if (!redis) {
    return "unavailable" as const;
  }

  try {
    await redis.connect();
    await redis.ping();
    return "connected" as const;
  } catch {
    return "unavailable" as const;
  } finally {
    redis.disconnect();
  }
}
