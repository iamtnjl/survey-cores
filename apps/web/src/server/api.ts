import "server-only";

import { createApiClient } from "@survey-cores/api-client";

export function getApiClient() {
  const baseUrl = process.env.BACKEND_URL;

  if (!baseUrl) {
    throw new Error("BACKEND_URL is required");
  }

  return createApiClient(baseUrl, {
    headers: {
      accept: "application/json"
    }
  });
}
