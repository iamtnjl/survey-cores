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
cp .env.example .env
pnpm dev
```

Useful scripts:

```bash
pnpm dev        # run API and web together
pnpm dev:api    # run Fastify only
pnpm dev:web    # run Next.js only
pnpm db:migrate # apply the Neon survey migration with psql
```

All apps use the shared root `.env`, loaded by root scripts with `dotenv-cli`.

## Contracts-first flow

1. Update Zod schemas in `packages/contracts/src`.
2. Use those schemas in the DB layer and Fastify route schemas.
3. Run the API and refresh frontend OpenAPI types:

```bash
pnpm dev:api
pnpm contracts:generate
```

For the full loop:

```bash
pnpm contracts:refresh
```

This builds the shared contract package, regenerates `packages/api-client/src/generated/schema.d.ts` from `BACKEND_OPENAPI_URL`, and runs the workspace typecheck.

4. Import server actions from `apps/web/src/server/actions/*`; the browser never calls the backend directly.

## Notes

- `BACKEND_URL` is read by the Next.js server only through `@survey-cores/env`.
- `DATABASE_URL` should point at Neon Postgres.
- `REDIS_URL` should point at your Redis instance.

## Documentation

Full implementation docs and feature PRDs live in [`docs`](./docs/README.md).
