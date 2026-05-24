# Provider Integrations

## Goal

Support many survey providers through a stable internal adapter interface. CPX Research and BitLabs are the first target providers, but the architecture should make future providers straightforward.

The platform should use provider APIs, direct-link entry URLs, and S2S postback/webhook tracking. Do not build the main survey experience around embedded iframe offerwalls.

## Provider Names

Initial provider enum:

- `cpx`
- `bitlabs`
- `mock`

Future examples:

- `theoremreach`
- `wannads`
- `ayetstudios`
- `pollfish`

## Normalized Offer

Every provider offer must be transformed into:

```ts
type NormalizedSurveyOffer = {
  id: string;
  provider: "cpx" | "bitlabs" | "mock";
  externalSurveyId: string;
  title: string;
  estimatedMinutes: number | null;
  rewardUsdCents: number;
  currency: "USD";
  conversionRate: number | null;
  score: number | null;
  entryUrl: string | null;
  tags: string[];
  rawProviderPayload?: unknown;
  createdAt: string;
};
```

## Adapter Interface

```ts
type SurveyProvider = {
  name: SurveyProviderName;
  getAvailableSurveys(input: ProviderSurveyRequest): Promise<NormalizedSurveyOffer[]>;
  buildSurveyEntryUrl(input: ProviderEntryUrlRequest): Promise<string>;
  verifyCallback(input: ProviderCallbackRequest): Promise<ProviderCallbackResult>;
};
```

`getAvailableSurveys` should fetch or construct survey inventory through provider APIs where available. `buildSurveyEntryUrl` should return a direct provider URL containing the platform user ID, survey attempt ID, callback identifiers, and any provider-required tracking parameters.

## CPX Research

Environment variables:

- `CPX_APP_ID`
- `CPX_SECURE_HASH`
- `CPX_BASE_URL`

Implementation notes:

- Use user profile data for targeting.
- Always include a platform user ID in provider URLs.
- Verify S2S postback/webhook callbacks with the secure hash before crediting rewards.
- Convert provider payout values into integer USD cents.
- Persist raw callback payloads in `provider_events`.
- Do not embed the CPX iframe offerwall as the primary integration path.

## BitLabs

Environment variables:

- `BITLABS_API_TOKEN`
- `BITLABS_BASE_URL`

Implementation notes:

- Use API token only on the backend.
- Normalize rewards to USD cents.
- Verify S2S callback signature or token according to BitLabs docs.
- Use callback idempotency keys before crediting rewards.
- Prefer BitLabs API/direct-link inventory over iframe wall embeds.

## Caching

Survey offer lists may be cached in Redis.

Recommended key:

```text
survey-offers:{userId}:{profileHash}
```

Recommended TTL:

```text
300 seconds
```

## Idempotency

Provider callbacks must never credit the same reward twice.

Use:

- Provider event unique idempotency key.
- Database transaction around provider event insert, survey attempt update, wallet balance update, and wallet transaction insert.
- Redis lock only as an optimization, not the only source of truth.

## No-Iframe Policy

The user-facing marketplace should show normalized first-party offer cards. Provider iframe walls should not be embedded in the app as the main experience because they make offer ranking, tracking, UX consistency, and reward auditability harder.

Allowed:

- Fetch offers through provider APIs.
- Generate provider direct links.
- Redirect users after creating a platform survey attempt.
- Receive S2S postback/webhook callbacks.

Avoid:

- Rendering provider iframe offerwalls directly in dashboard pages.
- Crediting rewards from client-side redirect parameters alone.
- Trusting browser-only completion events.
