# Architecture

## Monorepo Boundaries

### `apps/web`

Next.js 16 application.

Responsibilities:

- Render the user-facing survey platform.
- Own pages, layouts, UI components, and server actions.
- Use `@survey-cores/api-client` from server actions only.
- Never expose provider credentials or backend URLs to client components.

### `apps/api`

Fastify backend.

Responsibilities:

- Own HTTP routes.
- Validate request bodies, params, query strings, and responses with Zod schemas from `packages/contracts`.
- Expose Swagger UI at `/docs`.
- Expose OpenAPI JSON at `/openapi.json`.
- Coordinate provider integrations, DB writes, wallet events, and payout requests.

### `packages/contracts`

Shared contract package.

Responsibilities:

- Define Zod schemas.
- Export inferred TypeScript types.
- Act as the source of truth for API, DB, and frontend action data.

### `packages/db`

Database and cache access.

Responsibilities:

- Create Neon SQL client.
- Create Redis client.
- Implement domain-level DB functions.
- Validate DB inputs and outputs using contracts.
- Hold migrations.

### `packages/api-client`

Generated API client package.

Responsibilities:

- Generate OpenAPI TypeScript definitions from `BACKEND_OPENAPI_URL`.
- Export typed `openapi-fetch` client helpers.

### `packages/env`

Environment validation package.

Responsibilities:

- Validate shared env vars with Zod.
- Export typed env helpers for API and web runtimes.

## Contracts Flow

1. Add or update schemas in `packages/contracts`.
2. Import schemas into Fastify route definitions.
3. Import schemas into DB functions for parse/validation.
4. Run API locally.
5. Run `pnpm contracts:generate`.
6. Use regenerated `packages/api-client` types from Next.js server actions.

## Runtime Flow

```text
Browser
  -> Next.js page/server component
  -> Next.js server action
  -> generated openapi-fetch client
  -> Fastify API
  -> contracts validation
  -> provider adapter and/or DB layer
  -> Neon Postgres / Redis
```

## Provider Flow

```text
User opens dashboard
  -> web server action requests /survey-offers
  -> API loads user profile
  -> API requests offers from provider API adapters
  -> API normalizes offers into USD SurveyOffer
  -> API caches offer list in Redis
  -> user starts offer
  -> API creates survey_attempt
  -> API returns provider direct-link entry URL
  -> provider sends S2S postback/webhook callback
  -> API verifies callback
  -> API idempotently credits wallet
```

Provider iframe offerwalls are not the default architecture. The product should behave like a first-party marketplace that displays normalized survey offers and sends users to provider direct links only after creating a tracked survey attempt.
