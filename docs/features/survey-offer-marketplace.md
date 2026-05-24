# PRD: Survey Offer Marketplace

## Summary

Users need a dashboard marketplace where they can browse available surveys, compare rewards, and start the best offer.

## Goals

- Aggregate survey offers from multiple providers.
- Normalize every offer to a single internal model.
- Display rewards in USD.
- Sort offers by value and quality.
- Start a survey through a backend-controlled redirect URL.
- Track completion through provider S2S callbacks/webhooks.

## Non-Goals

- Direct browser calls to provider APIs.
- Embedded provider iframe offerwalls as the main marketplace.
- Manual survey creation by admins in the first pass.
- Multiple currency support.

## User Stories

- As a user, I can see available survey offers.
- As a user, I can compare reward, time, and provider.
- As a user, I can start a survey and get redirected to the provider.
- As a user, I can return later and see updated offers.

## Offer Model

- `id`
- `provider`
- `externalSurveyId`
- `title`
- `estimatedMinutes`
- `rewardUsdCents`
- `currency: "USD"`
- `conversionRate`
- `score`
- `entryUrl`
- `tags`
- `createdAt`

## API Requirements

- `GET /survey-offers`
- `POST /survey-offers/:id/start`

## UX Requirements

- Offer cards show provider, reward, time, and estimated value.
- Empty state tells users to complete profile if no offers are available.
- Starting a survey creates an attempt before redirect.
- Survey start uses a direct provider URL returned from the backend.
- The UI handles provider unavailable states.

## Acceptance Criteria

- Offers from CPX and BitLabs mock adapters appear in one list.
- Rewards display as USD.
- API response validates with Zod.
- Survey start returns a provider entry URL.
- Redis cache is used when available.
