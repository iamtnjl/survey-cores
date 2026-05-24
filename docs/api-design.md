# API Design

## Base URLs

Local API:

```text
http://localhost:4000
```

Swagger UI:

```text
http://localhost:4000/docs
```

OpenAPI JSON:

```text
http://localhost:4000/openapi.json
```

## Route List

### `GET /health`

Returns API, Redis, and service health.

### `GET /me`

Returns the current user.

Initial implementation may use a mock user until authentication is added.

### `GET /me/profile`

Returns survey targeting profile and profile completeness.

### `PATCH /me/profile`

Updates user profile fields.

Validation:

- Country required.
- Birth year must produce allowed survey age range.
- Income values must be USD cents.

### `GET /me/wallet`

Returns wallet balance.

### `GET /me/wallet/transactions`

Returns paginated wallet ledger.

### `GET /survey-offers`

Returns normalized survey offers from all enabled providers.

Query params:

- `provider`
- `limit`
- `cursor`

Sort order:

1. Highest reward per minute.
2. Provider score.
3. Reward amount.

### `POST /survey-offers/:id/start`

Creates a survey attempt and returns a provider entry URL.

This route must return a direct provider entry URL, not iframe markup. The URL should include provider-required tracking values so the provider can later send an S2S callback tied to the survey attempt.

### `POST /providers/:provider/callback`

Receives provider completion/rejection callbacks.

Requirements:

- Verify provider signature.
- Store raw event.
- Enforce idempotency.
- Update survey attempt.
- Credit wallet only once.
- Never rely on client-side completion redirects as proof of completion.

### `POST /payouts/request`

Creates a payout request.

Validation:

- Minimum payout threshold.
- Amount cannot exceed available balance.
- Currency must be USD.

## Error Shape

All API errors should use:

```ts
{
  error: string;
  message: string;
  details?: unknown;
}
```

## OpenAPI Generation

After changing API contracts:

```bash
pnpm dev:api
pnpm contracts:generate
```

Full refresh:

```bash
pnpm contracts:refresh
```
