# Survey Cores Documentation

Survey Cores is a contracts-first paid survey platform inspired by products such as Prime Opinion and HeyCash. The platform aggregates survey inventory from multiple providers, normalizes offers into a single USD reward model, and lets users complete surveys, earn wallet credit, and request payouts.

## Documentation Map

- [Project Implementation](./project-implementation.md): full technical implementation blueprint.
- [Architecture](./architecture.md): monorepo boundaries, contracts-first flow, runtime architecture.
- [Data Model](./data-model.md): planned Neon Postgres tables and domain models.
- [Provider Integrations](./provider-integrations.md): CPX Research, BitLabs, and future provider adapter design.
- [API Design](./api-design.md): Fastify routes and OpenAPI expectations.
- [Development Workflow](./development-workflow.md): local scripts, contracts refresh, migrations, and verification.

## Feature PRDs

- [User Accounts And Profiles](./features/user-accounts-and-profiles.md)
- [Survey Offer Marketplace](./features/survey-offer-marketplace.md)
- [Provider Integrations](./features/provider-integrations.md)
- [Wallet And Rewards](./features/wallet-and-rewards.md)
- [Payouts](./features/payouts.md)
- [Admin And Operations](./features/admin-and-operations.md)

## Product Principles

- USD is the only platform currency.
- Zod contracts are the single source of truth.
- Browser code never calls backend APIs directly.
- Next.js server actions proxy API calls through the generated OpenAPI client.
- Provider-specific complexity stays behind provider adapters.
- Provider integrations use API/direct-link offers, not embedded iframe offerwalls.
- Survey completions are tracked through S2S postback/webhook callbacks.
- Survey completion callbacks must be idempotent.
- Money is stored as integer USD cents, never floating point values.
