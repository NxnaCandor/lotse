-- Lotse: eigenes Schema, damit nichts mit anderen Apps im selben Projekt kollidiert.
-- Zugriff hat nur die Edge Function (service_role). anon und authenticated kommen nicht heran.
create schema if not exists lotse;

create table lotse.hosts (
  id uuid primary key,
  token_hash text not null unique,
  name text not null,
  tz text not null default 'Europe/Berlin',
  discreet boolean not null default true,
  subs jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table lotse.profiles (
  id uuid primary key,
  host_id uuid not null references lotse.hosts(id) on delete cascade,
  label text not null,
  relation text not null check (relation in ('zusammen','getrennt','freundin')),
  invite_hash text unique,
  guest_hash text unique,
  data jsonb,
  consent_at timestamptz,
  ended boolean not null default false,
  last_phase text,
  created_at timestamptz not null default now(),
  -- ohne Zustimmung keine Gesundheitsdaten
  check (data is null or consent_at is not null)
);
create index on lotse.profiles (host_id);

create table lotse.praise (
  id uuid primary key,
  profile_id uuid not null references lotse.profiles(id) on delete cascade,
  phase text not null,
  kinds jsonb not null default '[]',
  note text not null default '',
  seen boolean not null default false,
  pushed boolean not null default false,
  created_at timestamptz not null default now()
);
create index on lotse.praise (profile_id);

-- Schlüssel, die nur der Server kennt. Das VAPID-Paar für Push legt die Edge Function beim ersten Aufruf an.
create table lotse.config (key text primary key, value text not null);
insert into lotse.config values ('cron_secret', replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''));

alter table lotse.config enable row level security;
alter table lotse.hosts enable row level security;
alter table lotse.profiles enable row level security;
alter table lotse.praise enable row level security;

revoke all on schema lotse from public;
grant usage on schema lotse to service_role;
grant select, insert, update, delete on all tables in schema lotse to service_role;
