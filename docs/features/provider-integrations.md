# PRD: Provider Integrations

## Summary

The platform needs a provider integration layer that can support CPX Research, BitLabs, and future survey providers without leaking provider-specific details through the rest of the app.

The provider model is API/direct-link first. Embedded iframe offerwalls are not part of the primary implementation. Reward tracking must happen through S2S postbacks/webhooks.

## Goals

- Create a provider adapter interface.
- Implement CPX Research adapter.
- Implement BitLabs adapter.
- Start with mock behavior when credentials are unavailable.
- Normalize provider offers into platform survey offers.
- Verify provider S2S callbacks before wallet credit.

## Non-Goals

- Building provider-specific UI.
- Embedded provider iframe offerwalls.
- Supporting every provider in the first pass.
- Crediting rewards without verified callbacks.

## Provider Interface

- `getAvailableSurveys`
- `buildSurveyEntryUrl`
- `verifyCallback`

## Environment Variables

CPX:

- `CPX_APP_ID`
- `CPX_SECURE_HASH`
- `CPX_BASE_URL`

BitLabs:

- `BITLABS_API_TOKEN`
- `BITLABS_BASE_URL`

## Callback Requirements

- Verify signatures or secure tokens.
- Store raw payload.
- Generate idempotency key.
- Reject duplicate callback processing.
- Credit wallet in a DB transaction.
- Treat browser redirects as UX only, not proof of completion.

## Acceptance Criteria

- Provider registry can enable multiple providers.
- CPX and BitLabs adapters implement the same interface.
- Missing credentials do not crash local development.
- Mock provider data can power the dashboard.
- Callback processing is idempotent.
- No iframe offerwall is required for the user survey marketplace.
