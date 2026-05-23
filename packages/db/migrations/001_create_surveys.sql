create extension if not exists "pgcrypto";

create table if not exists surveys (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 160),
  description text check (description is null or char_length(description) <= 500),
  questions jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists surveys_created_at_idx on surveys (created_at desc);
