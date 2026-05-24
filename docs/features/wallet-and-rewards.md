# PRD: Wallet And Rewards

## Summary

Users need a wallet that tracks earned USD rewards and a reliable ledger that records every balance change.

## Goals

- Store wallet balances in USD cents.
- Maintain an append-only wallet transaction ledger.
- Credit users after verified survey completion.
- Show transaction history in the web app.

## Non-Goals

- Multi-currency wallets.
- Crypto payouts.
- Manual admin adjustments in the first user-facing pass.

## Wallet Model

- `id`
- `userId`
- `balanceUsdCents`
- `lifetimeEarnedUsdCents`
- `currency: "USD"`
- `createdAt`
- `updatedAt`

## Transaction Model

- `id`
- `walletId`
- `userId`
- `type`
- `amountUsdCents`
- `balanceAfterUsdCents`
- `source`
- `sourceId`
- `metadata`
- `createdAt`

## Transaction Types

- `survey_started`
- `survey_completed`
- `survey_rejected`
- `payout_requested`
- `payout_paid`
- `adjustment`

## API Requirements

- `GET /me/wallet`
- `GET /me/wallet/transactions`

## Acceptance Criteria

- Wallet math uses integer cents only.
- Survey completion callback creates one wallet transaction.
- Duplicate callbacks do not duplicate credit.
- Wallet page shows balance and transaction history.
