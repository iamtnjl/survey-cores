import { neon } from "@neondatabase/serverless";
import { getApiEnv } from "@survey-cores/env";

export function createSql(databaseUrl = getApiEnv().DATABASE_URL) {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required for database operations");
  }

  return neon(databaseUrl);
}

export type Sql = ReturnType<typeof createSql>;
