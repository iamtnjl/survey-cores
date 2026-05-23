import createClient from "openapi-fetch";
import type { paths } from "./generated/schema.js";

export type ApiPaths = paths;

export function createApiClient(baseUrl: string, init?: Parameters<typeof createClient<paths>>[0]) {
  return createClient<paths>({
    ...init,
    baseUrl
  });
}

export type ApiClient = ReturnType<typeof createApiClient>;
