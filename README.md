# survey-cores monorepo

This workspace is a pnpm monorepo for a contracts-first stack:

- `apps/web`: Next.js 16 frontend with server actions as a proxy to the backend
- `apps/api`: Fastify backend with Neon + Redis integration
- `packages/contracts`: shared Zod schemas and inferred types used as the single source of truth
- `packages/db`: Neon + Redis access layer that validates data with shared contracts
- `packages/api-client`: `openapi-fetch` client types generated from the API OpenAPI document

## Development

```bash
pnpm install
pnpm dev
```

Create local environment files first:

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

## Contracts-first flow

1. Update Zod schemas in `packages/contracts/src`.
2. Use those schemas in the DB layer and Fastify route schemas.
3. Run the API and generate frontend OpenAPI types:

```bash
pnpm dev:api
pnpm generate:openapi
```

4. Import server actions from `apps/web/src/server/actions/*`; the browser never calls the backend directly.

## Notes

- `BACKEND_URL` is read by the Next.js server only.
- `DATABASE_URL` should point at Neon Postgres.
- `REDIS_URL` should point at your Redis instance.
