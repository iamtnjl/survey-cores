import { buildApp } from "./app.js";
import { getApiEnv } from "@survey-cores/env";

const { port, host } = (() => {
  const env = getApiEnv();
  return {
    port: env.PORT,
    host: env.HOST
  };
})();
const app = buildApp();

try {
  await app.listen({ port, host });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
