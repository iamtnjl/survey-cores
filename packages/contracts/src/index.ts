import { z } from "zod";

export const SurveyIdSchema = z.string().uuid();

export const SurveyQuestionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(240),
  required: z.boolean().default(false)
});

export const SurveySchema = z.object({
  id: SurveyIdSchema,
  title: z.string().min(3).max(160),
  description: z.string().max(500).optional(),
  questions: z.array(SurveyQuestionSchema).min(1),
  createdAt: z.string().datetime()
});

export const CreateSurveySchema = SurveySchema.omit({
  id: true,
  createdAt: true
});

export const SurveyListSchema = z.object({
  data: z.array(SurveySchema)
});

export const HealthSchema = z.object({
  ok: z.literal(true),
  service: z.literal("api"),
  timestamp: z.string().datetime(),
  redis: z.enum(["connected", "unavailable"])
});

export const ErrorResponseSchema = z.object({
  error: z.string(),
  message: z.string()
});

export type Survey = z.infer<typeof SurveySchema>;
export type CreateSurveyInput = z.infer<typeof CreateSurveySchema>;
export type SurveyList = z.infer<typeof SurveyListSchema>;
export type Health = z.infer<typeof HealthSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
