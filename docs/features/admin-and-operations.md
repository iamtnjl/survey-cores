# PRD: Admin And Operations

## Summary

Operators need visibility into provider events, user rewards, survey attempts, and payout requests.

## Goals

- Provide a future-ready admin model.
- Track provider callbacks and processing errors.
- Review payout requests.
- Audit wallet transactions.

## Non-Goals

- Full admin UI in the first user-facing implementation.
- Complex role-based access control in the first pass.

## Operational Views

Future admin pages:

- Provider event log
- Survey attempts
- Wallet transaction audit
- Payout request queue
- User lookup

## API Requirements

Initial internal/admin routes can be deferred, but data models should support:

- Filtering by user.
- Filtering by provider.
- Filtering by status.
- Viewing raw provider payloads.

## Acceptance Criteria

- Provider events are persisted.
- Payout requests have reviewable statuses.
- Wallet transactions are append-only.
- Failed callback processing is logged with enough context to debug.
