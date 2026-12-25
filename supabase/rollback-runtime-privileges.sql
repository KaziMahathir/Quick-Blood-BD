-- MANUAL ONLY, PostgreSQL 17+. Restores the reported direct ACL baseline.
-- This removes application data access and restores powerful API privileges.
-- Use only if the baseline was confirmed and no intervening grants must survive.
begin;
revoke all privileges on table
  public.donors, public.donor_phones, public.blood_requests,
  public.donations, public.blood_banks, public.contact_messages
from service_role restrict;
grant maintain, references, trigger, truncate on table
  public.donors, public.donor_phones, public.blood_requests,
  public.donations, public.blood_banks, public.contact_messages
to anon, authenticated, service_role;
commit;
