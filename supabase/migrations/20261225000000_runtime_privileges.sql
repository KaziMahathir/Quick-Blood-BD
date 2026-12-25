-- Run as the table owner after the donor preferences migration. No seed privileges.
begin;
set local search_path = pg_catalog;

-- Fail closed on an unexpected security baseline. Do not change policies or ownership.
do $guard$
declare
  target regclass;
begin
  foreach target in array array[
    'public.donors'::regclass, 'public.donor_phones'::regclass,
    'public.blood_requests'::regclass, 'public.donations'::regclass,
    'public.blood_banks'::regclass, 'public.contact_messages'::regclass
  ] loop
    if not exists (
      select 1 from pg_class c
      where c.oid = target and c.relkind = 'r' and c.relowner = 'postgres'::regrole
        and c.relrowsecurity and not exists (select from pg_policy where polrelid = c.oid)
    ) then
      raise exception 'Review owner, RLS and policies on %', target;
    end if;
  end loop;
end
$guard$;

-- ALL includes MAINTAIN where supported, plus corresponding per-column grants.
-- RESTRICT makes dependent grants an error instead of cascading to other roles.
revoke all privileges on table
  public.donors, public.donor_phones, public.blood_requests,
  public.donations, public.blood_banks, public.contact_messages
from anon, authenticated, service_role restrict;

-- These repositories read complete records or return them after writes.
grant select on table public.donors, public.donor_phones, public.blood_requests,
  public.donations, public.blood_banks to service_role;

grant insert (id, name, blood_group, district, area, distance_km, last_donation,
              donation_count, phone_verified, verified, available, usually_free, travel_km),
      update (district, area, usually_free, travel_km, last_donation, available, profile_steps)
on table public.donors to service_role;

-- PostgREST merge-upsert assigns all submitted columns, including the conflict key.
grant insert (donor_id, phone, hidden), update (donor_id, phone, hidden)
on table public.donor_phones to service_role;

grant insert (id, kind, code, blood_group, units, hospital, hospital_short, area,
              district, reason, ward, details, urgency, needed_by, created_at,
              alerted_count, view_count, status, closed_at, owner_id, contact_phone, responses),
      update (responses, alerted_count, status, closed_at)
on table public.blood_requests to service_role;

-- The server requests only these two generated values with RETURNING.
grant insert (name, contact, topic, message), select (id, created_at)
on table public.contact_messages to service_role;

commit;
