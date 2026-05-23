import cors from "@fastify/cors";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import Fastify from "fastify";
import { randomUUID } from "node:crypto";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider
} from "fastify-type-provider-zod";
import {
  CreateSurveySchema,
  ErrorResponseSchema,
  HealthSchema,
  SurveyListSchema,
  SurveySchema
} from "@survey-cores/contracts";
import { createSql, createSurvey, listSurveys, pingRedis } from "@survey-cores/db";
import { getApiEnv } from "@survey-cores/env";
import { createLoggerOptions, registerRequestLogging } from "./logger.js";

export function buildApp() {
  const env = getApiEnv();
  const app = Fastify({
    logger: createLoggerOptions(env),
    disableRequestLogging: true,
    genReqId: (request) => {
      const requestId = request.headers["x-request-id"];
      return typeof requestId === "string" ? requestId : randomUUID();
    }
  }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  registerRequestLogging(app);

  app.register(cors, {
    origin: env.WEB_ORIGIN
  });

  app.register(swagger, {
    openapi: {
      info: {
        title: "Survey Cores API",
        version: "0.0.0"
      }
    },
    transform: jsonSchemaTransform
  });

  app.register(swaggerUi, {
    routePrefix: "/docs"
  });

  app.get("/openapi.json", async () => app.swagger());

  app.get(
    "/health",
    {
      schema: {
        response: {
          200: HealthSchema
        }
      }
    },
    async () => ({
      ok: true as const,
      service: "api" as const,
      timestamp: new Date().toISOString(),
      redis: await pingRedis()
    })
  );

  app.get(
    "/surveys",
    {
      schema: {
        response: {
          200: SurveyListSchema
        }
      }
    },
    async () => listSurveys(createSql())
  );

  app.post(
    "/surveys",
    {
      schema: {
        body: CreateSurveySchema,
        response: {
          201: SurveySchema,
          400: ErrorResponseSchema
        }
      }
    },
    async (request, reply) => {
      const survey = await createSurvey(createSql(), request.body);
      return reply.code(201).send(survey);
    }
  );

  return app;
}
