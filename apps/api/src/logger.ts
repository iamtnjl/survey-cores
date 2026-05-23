import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import type { ApiEnv } from "@survey-cores/env";

export function createLoggerOptions(env: ApiEnv) {
  const isDevelopment = env.NODE_ENV === "development";

  return {
    level: env.LOG_LEVEL,
    redact: {
      paths: [
        "req.headers.authorization",
        "req.headers.cookie",
        "request.headers.authorization",
        "request.headers.cookie",
        "DATABASE_URL",
        "REDIS_URL"
      ],
      censor: "[redacted]"
    },
    transport: isDevelopment
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "HH:MM:ss.l",
            ignore: "pid,hostname,reqId",
            singleLine: true,
            messageFormat: "{msg}"
          }
        }
      : undefined
  };
}

export function registerRequestLogging(app: FastifyInstance) {
  app.addHook("onRequest", (request, _reply, done) => {
    request.log.info(
      {
        method: request.method,
        path: request.url
      },
      "request started"
    );
    done();
  });

  app.addHook("onResponse", (request, reply, done) => {
    logResponse(request, reply);
    done();
  });

  app.addHook("onError", (request, reply, error, done) => {
    request.log.error(
      {
        method: request.method,
        path: request.url,
        statusCode: reply.statusCode,
        err: error
      },
      "request failed"
    );
    done();
  });
}

function logResponse(request: FastifyRequest, reply: FastifyReply) {
  const payload = {
    method: request.method,
    path: request.url,
    statusCode: reply.statusCode,
    responseTimeMs: Math.round(reply.elapsedTime)
  };

  if (reply.statusCode >= 500) {
    request.log.error(payload, "request completed");
    return;
  }

  if (reply.statusCode >= 400) {
    request.log.warn(payload, "request completed");
    return;
  }

  request.log.info(payload, "request completed");
}

export type ApiLogger = FastifyBaseLogger;
