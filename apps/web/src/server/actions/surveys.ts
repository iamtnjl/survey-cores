"use server";

import { revalidatePath } from "next/cache";
import { CreateSurveySchema, SurveyListSchema } from "@survey-cores/contracts";
import { getApiClient } from "../api";

export async function getSurveysAction() {
  const client = getApiClient();
  const { data, error } = await client.GET("/surveys");

  if (error) {
    throw new Error("Failed to load surveys");
  }

  return SurveyListSchema.parse(data);
}

export async function createSurveyAction(formData: FormData) {
  const client = getApiClient();
  const payload = CreateSurveySchema.parse({
    title: formData.get("title"),
    description: formData.get("description") || undefined,
    questions: [
      {
        id: crypto.randomUUID(),
        label: formData.get("question"),
        required: true
      }
    ]
  });

  const { error } = await client.POST("/surveys", {
    body: payload
  });

  if (error) {
    throw new Error("Failed to create survey");
  }

  revalidatePath("/");
}
