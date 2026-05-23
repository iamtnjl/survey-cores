import { neon } from "@neondatabase/serverless";

export function createSql(databaseUrl = process.env.DATABASE_URL) {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }

  return neon(databaseUrl);
}

export type Sql = ReturnType<typeof createSql>;
