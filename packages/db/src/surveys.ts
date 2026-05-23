import {
  CreateSurveySchema,
  SurveyListSchema,
  SurveySchema,
  type CreateSurveyInput,
  type Survey
} from "@survey-cores/contracts";
import type { Sql } from "./neon.js";

type SurveyRow = {
  id: string;
  title: string;
  description: string | null;
  questions: unknown;
  created_at: string | Date;
};

function toSurvey(row: SurveyRow): Survey {
  return SurveySchema.parse({
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    questions: row.questions,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : new Date(row.created_at).toISOString()
  });
}

export async function listSurveys(sql: Sql) {
  const rows = await sql`
    select id, title, description, questions, created_at
    from surveys
    order by created_at desc
  `;

  return SurveyListSchema.parse({
    data: rows.map((row) => toSurvey(row as SurveyRow))
  });
}

export async function createSurvey(sql: Sql, input: CreateSurveyInput) {
  const payload = CreateSurveySchema.parse(input);
  const [row] = await sql`
    insert into surveys (title, description, questions)
    values (${payload.title}, ${payload.description ?? null}, ${JSON.stringify(payload.questions)}::jsonb)
    returning id, title, description, questions, created_at
  `;

  return toSurvey(row as SurveyRow);
}
