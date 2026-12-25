-- Quick Blood BD 2.0: initial schema.
--
-- The app reads and writes only from the server, using the secret (service role) key.
-- RLS is enabled on every table with no policies, so the public anon key can read nothing.
-- Donor phone numbers live in their own table so they can't reach a page by accident.

create type blood_group as enum ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-');
create type request_kind as enum ('broadcast', 'direct');
create type request_status as enum ('open', 'fulfilled', 'cancelled');
create type blood_bank_kind as enum ('licensed', 'voluntary');

create table donors (
  id                     text primary key,
  name                   text not null,
  blood_group            blood_group not null,
  district               text not null,
  area                   text not null,
  distance_km            numeric(6, 1) not null default 0,
  last_donation          timestamptz,
  donation_count         integer not null default 0 check (donation_count >= 0),
  phone_verified         boolean not null default false,
  verified               boolean not null default false,
  available              boolean not null default true,
  usually_free           text not null default '',
  travel_km              integer not null default 10 check (travel_km >= 0),
  reply_minutes          integer,
  phone_verified_at      timestamptz,
  eligibility_checked_at timestamptz,
  available_since        timestamptz,
  created_at             timestamptz not null default now()
);
create index donors_search_idx on donors (district, blood_group) where available;

create table donor_phones (
  donor_id text primary key references donors (id) on delete cascade,
  phone    text not null
);

create table blood_requests (
  id             text primary key,
  kind           request_kind not null,
  code           text not null unique,
  blood_group    blood_group not null,
  units          integer not null check (units > 0),
  hospital       text not null,
  hospital_short text not null,
  area           text not null,
  district       text not null,
  reason         text,
  ward           text,
  details        text,
  urgency        text not null,
  needed_by      timestamptz not null,
  created_at     timestamptz not null default now(),
  alerted_count  integer not null default 0,
  view_count     integer not null default 0,
  status         request_status not null default 'open',
  closed_at      timestamptz,
  owner_id       text not null,
  contact_phone  text not null,
  -- Donor responses: [{ donorId, donorName, bloodGroup, distanceKm, status, askedAt?, respondedAt? }]
  responses      jsonb not null default '[]'::jsonb
);
create index blood_requests_status_idx on blood_requests (status, created_at desc);
create index blood_requests_owner_idx on blood_requests (owner_id, created_at desc);

create table donations (
  id       text primary key,
  donor_id text not null references donors (id) on delete cascade,
  place    text not null,
  date     timestamptz not null,
  purpose  text not null
);
create index donations_donor_idx on donations (donor_id, date desc);

create table blood_banks (
  id          text primary key,
  name        text not null,
  kind        blood_bank_kind not null,
  district    text not null,
  address     text not null,
  hours       text not null,
  phone       text,
  placeholder boolean not null default false
);
create index blood_banks_district_idx on blood_banks (district);

create table contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  contact    text not null,
  topic      text not null,
  message    text not null,
  created_at timestamptz not null default now()
);

alter table donors           enable row level security;
alter table donor_phones     enable row level security;
alter table blood_requests   enable row level security;
alter table donations        enable row level security;
alter table blood_banks      enable row level security;
alter table contact_messages enable row level security;
