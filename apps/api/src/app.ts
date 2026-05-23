import cors from "@fastify/cors";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import Fastify from "fastify";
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

export function buildApp() {
  const app = Fastify({
    logger: true
  }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  app.register(cors, {
    origin: process.env.WEB_ORIGIN ?? "http://localhost:3000"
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
      ok: true,
      service: "api",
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
