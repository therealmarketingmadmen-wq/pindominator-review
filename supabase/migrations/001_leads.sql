-- Leads table for the Pin Check email sign-up.
-- Run in the Supabase SQL editor (or via `supabase db push`).

create extension if not exists citext;

create table if not exists public.leads (
  id           uuid primary key default gen_random_uuid(),
  email        citext not null unique,
  consent      boolean not null check (consent = true),
  consent_text text not null,
  source       text,
  created_at   timestamptz not null default now()
);

alter table public.leads enable row level security;

-- Anonymous visitors may INSERT only. No select, update or delete policies exist,
-- so the anon key cannot read or change any rows.
drop policy if exists "anon can insert leads" on public.leads;
create policy "anon can insert leads"
  on public.leads
  for insert
  to anon
  with check (consent = true);

revoke all on public.leads from anon;
grant insert on public.leads to anon;
