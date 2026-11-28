-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- Safe to run again; it only creates what's missing.

create extension if not exists unaccent with schema extensions;

-- Same rules as normalizeName() in src/lib/names.ts:
-- lowercase, accents removed, punctuation to spaces, single spaces.
create or replace function public.normalize_name(value text)
returns text
language sql
stable
set search_path = ''
as $$
  select btrim(regexp_replace(
    regexp_replace(lower(extensions.unaccent(coalesce(value, ''))), '[^a-z0-9'' -]', ' ', 'g'),
    '\s+', ' ', 'g'))
$$;

-- ---------------------------------------------------------------- RSVPs
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  name_key text not null unique,          -- "first|last" normalized: one seat per guest
  email_status text check (email_status in ('sent', 'failed', 'skipped')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Invite codes for check-in at the door (/checkin). The site makes the codes itself;
-- the default only fills in replies saved before codes existed.
-- Same alphabet as src/lib/inviteCode.ts: no 0/O or 1/I/L.
create or replace function public.new_invite_code()
returns text
language sql
volatile
set search_path = ''
as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1), '')
  from generate_series(1, 6)
$$;

alter table public.rsvps add column if not exists invite_code text unique default public.new_invite_code();
alter table public.rsvps add column if not exists checked_in_at timestamptz;

-- ----------------------------------------------------------- Guest list
-- Optional. When it has rows, only these names can RSVP.
-- Import a CSV with just two columns, first_name and last_name
-- (Table Editor > guest_list > Insert > Import data from CSV). name_key fills itself in.
create table if not exists public.guest_list (
  id bigint generated always as identity primary key,
  first_name text not null,
  last_name text not null,
  name_key text unique,
  created_at timestamptz not null default now()
);

create or replace function public.guest_list_set_name_key()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.name_key := public.normalize_name(new.first_name) || '|' || public.normalize_name(new.last_name);
  return new;
end;
$$;

drop trigger if exists guest_list_name_key on public.guest_list;
create trigger guest_list_name_key
  before insert or update of first_name, last_name on public.guest_list
  for each row execute function public.guest_list_set_name_key();

-- The site talks to Supabase from the server only (secret key), so lock both
-- tables against the public keys. No policies = no public access.
alter table public.rsvps enable row level security;
alter table public.guest_list enable row level security;
