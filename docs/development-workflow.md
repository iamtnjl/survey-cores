# Development Workflow

## Setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Scripts

```bash
pnpm dev
pnpm dev:api
pnpm dev:web
pnpm typecheck
pnpm contracts:build
pnpm contracts:generate
pnpm contracts:refresh
pnpm db:migrate
```

## Environment

All apps use the root `.env` through `dotenv-cli`.

Important variables:

- `PORT`
- `HOST`
- `WEB_ORIGIN`
- `BACKEND_URL`
- `BACKEND_OPENAPI_URL`
- `DATABASE_URL`
- `REDIS_URL`
- `CPX_APP_ID`
- `CPX_SECURE_HASH`
- `CPX_BASE_URL`
- `BITLABS_API_TOKEN`
- `BITLABS_BASE_URL`

## Adding A Feature

1. Add Zod schemas in `packages/contracts`.
2. Add migrations in `packages/db/migrations`.
3. Add DB functions in `packages/db/src`.
4. Add Fastify routes in `apps/api/src`.
5. Run API locally.
6. Run `pnpm contracts:generate`.
7. Add server actions in `apps/web/src/server/actions`.
8. Build UI in `apps/web/src/app`.
9. Run `pnpm typecheck`.

## Adding A Provider

1. Add provider enum value in contracts.
2. Add env vars in `.env.example` and `packages/env`.
3. Implement adapter with the provider interface.
4. Add provider to registry.
5. Normalize offers to USD cents.
6. Implement callback verification.
7. Add idempotency tests or checks.
8. Update provider docs.

## Logging

API logs should be human-readable in development and structured in production.

Development logs should show:

- Request method
- Path
- Status code
- Response time
- Errors with stack traces

Production logs should remain machine-readable JSON.
