# Data Model

## Currency Policy

USD is the only supported currency.

Rules:

- Store money as integer cents.
- Use names like `reward_usd_cents`, `balance_usd_cents`, and `amount_usd_cents`.
- API responses can include formatted display values if useful, but integer cents remain canonical.
- Do not use floating point numbers for wallet or payout math.

## Tables

### `users`

Represents an account.

Fields:

- `id uuid primary key`
- `email text unique not null`
- `name text`
- `country text not null`
- `date_of_birth date`
- `gender text`
- `created_at timestamptz not null`
- `updated_at timestamptz not null`

### `user_profiles`

Survey targeting profile.

Fields:

- `user_id uuid primary key references users(id)`
- `country text not null`
- `postal_code text`
- `gender text`
- `birth_year integer`
- `employment_status text`
- `education_level text`
- `household_income_usd_cents integer`
- `profile_completeness integer not null default 0`
- `created_at timestamptz not null`
- `updated_at timestamptz not null`

### `wallets`

Current user wallet balance.

Fields:

- `id uuid primary key`
- `user_id uuid unique not null references users(id)`
- `balance_usd_cents integer not null default 0`
- `lifetime_earned_usd_cents integer not null default 0`
- `currency text not null default 'USD'`
- `created_at timestamptz not null`
- `updated_at timestamptz not null`

### `wallet_transactions`

Append-only ledger for wallet changes.

Fields:

- `id uuid primary key`
- `wallet_id uuid not null references wallets(id)`
- `user_id uuid not null references users(id)`
- `type text not null`
- `amount_usd_cents integer not null`
- `balance_after_usd_cents integer not null`
- `source text`
- `source_id uuid`
- `metadata jsonb not null default '{}'`
- `created_at timestamptz not null`

Types:

- `survey_started`
- `survey_completed`
- `survey_rejected`
- `payout_requested`
- `payout_paid`
- `adjustment`

### `survey_offers`

Normalized provider survey inventory.

Fields:

- `id uuid primary key`
- `provider text not null`
- `external_survey_id text not null`
- `title text not null`
- `estimated_minutes integer`
- `reward_usd_cents integer not null`
- `currency text not null default 'USD'`
- `conversion_rate numeric`
- `score integer`
- `entry_url text`
- `tags jsonb not null default '[]'`
- `raw_provider_payload jsonb`
- `created_at timestamptz not null`
- `updated_at timestamptz not null`

Unique index:

- `(provider, external_survey_id)`

### `survey_attempts`

Tracks a user starting and completing an offer.

Fields:

- `id uuid primary key`
- `user_id uuid not null references users(id)`
- `survey_offer_id uuid not null references survey_offers(id)`
- `provider text not null`
- `external_survey_id text not null`
- `status text not null`
- `reward_usd_cents integer not null`
- `started_at timestamptz not null`
- `completed_at timestamptz`
- `rejected_at timestamptz`
- `provider_transaction_id text`
- `metadata jsonb not null default '{}'`

Statuses:

- `started`
- `completed`
- `rejected`
- `expired`

### `provider_events`

Stores provider callbacks and idempotency keys.

Fields:

- `id uuid primary key`
- `provider text not null`
- `event_type text not null`
- `idempotency_key text not null unique`
- `user_id uuid`
- `survey_attempt_id uuid`
- `payload jsonb not null`
- `processed_at timestamptz`
- `created_at timestamptz not null`

### `payout_requests`

Tracks payout requests.

Fields:

- `id uuid primary key`
- `user_id uuid not null references users(id)`
- `amount_usd_cents integer not null`
- `currency text not null default 'USD'`
- `method text not null`
- `status text not null`
- `destination jsonb not null`
- `requested_at timestamptz not null`
- `reviewed_at timestamptz`
- `paid_at timestamptz`

Statuses:

- `pending`
- `approved`
- `rejected`
- `paid`
