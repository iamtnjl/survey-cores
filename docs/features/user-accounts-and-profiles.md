# PRD: User Accounts And Profiles

## Summary

Users need an account and a targeting profile so the platform can match them with relevant surveys from providers.

## Goals

- Store basic user identity.
- Store survey targeting profile data.
- Show profile completeness.
- Let users update profile fields from the web app.
- Prepare for real auth without blocking initial implementation.

## Non-Goals

- Full OAuth or password authentication in the first pass.
- KYC verification.
- Multi-currency profiles.

## User Stories

- As a user, I can see my account details.
- As a user, I can complete my profile to unlock better surveys.
- As a user, I can edit profile fields used for survey targeting.
- As the system, I can pass normalized profile data to survey providers.

## Data Requirements

User:

- `id`
- `email`
- `name`
- `country`
- `dateOfBirth`
- `gender`
- `createdAt`
- `updatedAt`

Profile:

- `userId`
- `country`
- `postalCode`
- `gender`
- `birthYear`
- `employmentStatus`
- `educationLevel`
- `householdIncomeUsdCents`
- `profileCompleteness`

## API Requirements

- `GET /me`
- `GET /me/profile`
- `PATCH /me/profile`

## UX Requirements

- Dashboard shows profile completion.
- Profile page has clear required and optional fields.
- Validation errors are shown near fields.
- Save action revalidates dashboard and profile routes.

## Acceptance Criteria

- Profile contracts exist in `packages/contracts`.
- DB migration exists for `users` and `user_profiles`.
- Profile update validates through Zod.
- Next.js server action proxies profile update through API.
- Profile completeness updates after profile changes.
