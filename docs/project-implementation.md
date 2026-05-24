# Project Implementation

## Goal

Build a production-ready paid survey platform where users can discover survey offers from multiple providers, complete surveys through provider redirects, earn USD wallet rewards, and request payouts.

Provider integrations must use API/direct-link style survey offers. The platform should not embed provider iframe offerwalls as the primary survey experience. Completion, rejection, and reward events must be processed through server-to-server postbacks/webhooks.

The technical implementation must preserve the current monorepo architecture:

- `apps/web`: Next.js 16 frontend.
- `apps/api`: Fastify backend.
- `packages/contracts`: Zod schemas and inferred TypeScript types.
- `packages/db`: Neon Postgres and Redis access layer.
- `packages/api-client`: generated `openapi-fetch` client.
- `packages/env`: shared environment validation.

## Architecture Rules

1. Contracts start in `packages/contracts`.
2. API route schemas reuse those contracts.
3. DB functions validate input and output with contracts.
4. Fastify exposes OpenAPI at `/openapi.json` and Swagger UI at `/docs`.
5. `packages/api-client` generates frontend types from OpenAPI.
6. Next.js server actions call the backend through `openapi-fetch`.
7. Client components do not call backend endpoints directly.
8. Provider survey inventory is fetched via provider APIs or generated direct links, not iframe embeds.
9. Provider reward tracking uses S2S postback/webhook callbacks.

## Implementation Phases

### Phase 1: Domain Contracts

Add Zod contracts for:

- Users
- User profiles
- Wallets
- Wallet transactions
- Survey providers
- Survey offers
- Survey attempts
- Provider callback events
- Payout requests
- API error responses

All currency fields must be integer USD cents:

```ts
rewardUsdCents: number;
balanceUsdCents: number;
currency: "USD";
```

### Phase 2: Database

Add Neon migrations for:

- `users`
- `user_profiles`
- `wallets`
- `wallet_transactions`
- `survey_offers`
- `survey_attempts`
- `provider_events`
- `payout_requests`

Add indexes for:

- `user_id`
- `provider`
- `external_survey_id`
- `status`
- `created_at`
- provider callback idempotency keys

### Phase 3: Provider Layer

Create a provider abstraction:

```ts
type SurveyProvider = {
  name: SurveyProviderName;
  getAvailableSurveys(input: ProviderSurveyRequest): Promise<NormalizedSurveyOffer[]>;
  buildSurveyEntryUrl(input: ProviderEntryUrlRequest): Promise<string>;
  verifyCallback(input: ProviderCallbackRequest): Promise<ProviderCallbackResult>;
};
```

Start with mocked adapters for:

- CPX Research
- BitLabs

Keep the adapter shape ready for real credentials and API calls.

Do not implement iframe offerwall rendering as the main provider integration. If a provider only supports iframe offerwalls, wrap it behind the same provider interface and mark it as unsupported until an API/direct-link or S2S-capable integration is available.

### Phase 4: API Routes

Implement these routes:

- `GET /health`
- `GET /me`
- `GET /me/profile`
- `PATCH /me/profile`
- `GET /me/wallet`
- `GET /me/wallet/transactions`
- `GET /survey-offers`
- `POST /survey-offers/:id/start`
- `POST /providers/:provider/callback`
- `POST /payouts/request`
- `GET /openapi.json`
- `GET /docs`

### Phase 5: Frontend Server Actions

Implement server actions:

- `getCurrentUser`
- `getUserProfile`
- `updateUserProfile`
- `getWallet`
- `getWalletTransactions`
- `getSurveyOffers`
- `startSurveyOffer`
- `requestPayout`

Every action should call `@survey-cores/api-client` and revalidate affected paths after mutations.

### Phase 6: Frontend Experience

Build the actual app, not a marketing landing page:

- Dashboard
- Survey marketplace
- Profile editor
- Wallet
- Payout request form
- Survey redirect/start flow

The app should feel trustworthy, fast, and reward-focused.

## Definition Of Done

- `pnpm typecheck` passes.
- OpenAPI generation works with `pnpm contracts:generate`.
- `pnpm contracts:refresh` works.
- API docs are available at `http://localhost:4000/docs`.
- OpenAPI JSON is available at `http://localhost:4000/openapi.json`.
- Web uses server actions for backend communication.
- Provider offers are API/direct-link based, not iframe based.
- Provider callbacks are handled server-to-server and are idempotent.
- No money fields use floats.
- README and docs are updated when major behavior changes.
