import { createSurveyAction, getSurveysAction } from "../server/actions/surveys";

export const dynamic = "force-dynamic";

export default async function Home() {
  const surveys = await getSurveysAction().catch(() => ({ data: [] }));

  return (
    <main className="shell">
      <section className="intro">
        <p className="eyebrow">Contracts first</p>
        <h1>Survey Cores</h1>
        <p>
          Next.js server actions proxy typed OpenAPI calls to Fastify. Zod contracts stay shared
          across the database, backend validation, and generated frontend client.
        </p>
      </section>

      <section className="workspace">
        <form action={createSurveyAction} className="panel">
          <div>
            <p className="eyebrow">New survey</p>
            <h2>Create from a server action</h2>
          </div>
          <label>
            Title
            <input name="title" minLength={3} maxLength={160} required placeholder="Customer onboarding pulse" />
          </label>
          <label>
            Description
            <textarea name="description" maxLength={500} placeholder="Optional context for the team" />
          </label>
          <label>
            First question
            <input name="question" required placeholder="What should we improve first?" />
          </label>
          <button type="submit">Create survey</button>
        </form>

        <div className="panel">
          <div>
            <p className="eyebrow">Live data</p>
            <h2>Surveys</h2>
          </div>
          {surveys.data.length === 0 ? (
            <p className="empty">No surveys yet. Create one after Neon is configured.</p>
          ) : (
            <ul className="surveyList">
              {surveys.data.map((survey) => (
                <li key={survey.id}>
                  <strong>{survey.title}</strong>
                  <span>{survey.questions.length} question(s)</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
