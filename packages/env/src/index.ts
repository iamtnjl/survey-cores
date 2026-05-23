import { z } from "zod";

const optionalUrl = z
  .string()
  .url()
  .optional()
  .or(z.literal("").transform(() => undefined));

const SharedEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
  BACKEND_URL: z.string().url().default("http://localhost:4000"),
  BACKEND_OPENAPI_URL: z.string().url().default("http://localhost:4000/openapi.json")
});

const ApiEnvSchema = SharedEnvSchema.extend({
  PORT: z.coerce.number().int().positive().default(4000),
  HOST: z.string().min(1).default("0.0.0.0"),
  WEB_ORIGIN: z.string().url().default("http://localhost:3000"),
  DATABASE_URL: optionalUrl,
  REDIS_URL: optionalUrl
});

const WebEnvSchema = SharedEnvSchema;

export type ApiEnv = z.infer<typeof ApiEnvSchema>;
export type WebEnv = z.infer<typeof WebEnvSchema>;

export function getApiEnv(source: NodeJS.ProcessEnv = process.env): ApiEnv {
  return ApiEnvSchema.parse(source);
}

export function getWebEnv(source: NodeJS.ProcessEnv = process.env): WebEnv {
  return WebEnvSchema.parse(source);
}

export function getBackendOpenApiUrl(source: NodeJS.ProcessEnv = process.env) {
  return SharedEnvSchema.parse(source).BACKEND_OPENAPI_URL;
}
