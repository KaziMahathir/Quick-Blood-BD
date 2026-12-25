alter table donor_phones add column if not exists hidden boolean not null default true;
alter table donors add column if not exists profile_steps text[] not null default '{}';
