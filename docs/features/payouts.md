# PRD: Payouts

## Summary

Users need to request payouts from their earned USD wallet balance.

## Goals

- Let users request a payout in USD.
- Validate minimum payout threshold.
- Deduct or reserve balance safely.
- Track payout request status.

## Non-Goals

- Automated payment processor integration in the first pass.
- Multi-currency payouts.
- Tax reporting.

## Payout Model

- `id`
- `userId`
- `amountUsdCents`
- `currency: "USD"`
- `method`
- `status`
- `destination`
- `requestedAt`
- `reviewedAt`
- `paidAt`

## Statuses

- `pending`
- `approved`
- `rejected`
- `paid`

## API Requirements

- `POST /payouts/request`

## UX Requirements

- Show available balance.
- Show minimum payout amount.
- Disable request button when balance is insufficient.
- Show payout status after request.

## Acceptance Criteria

- Payout request validates against available wallet balance.
- Amount is stored as USD cents.
- Request creates a wallet transaction of type `payout_requested`.
- Payout request appears in user history.
