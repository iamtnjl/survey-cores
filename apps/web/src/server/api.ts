import "server-only";

import { createApiClient } from "@survey-cores/api-client";
import { getWebEnv } from "@survey-cores/env";

export function getApiClient() {
  const { BACKEND_URL: baseUrl } = getWebEnv();

  return createApiClient(baseUrl, {
    headers: {
      accept: "application/json"
    }
  });
}
