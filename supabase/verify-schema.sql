-- Read-only catalog check. Expect zero rows. Review any findings before applying SQL.
-- Checks names, RLS and policy presence, not every type, constraint or grant.
with expected(tbl, cols) as (
  values
    ('donors', 'id name blood_group district area distance_km last_donation donation_count phone_verified verified available usually_free travel_km reply_minutes phone_verified_at eligibility_checked_at available_since created_at'),
    ('donor_phones', 'donor_id phone'),
    ('blood_requests', 'id kind code blood_group units hospital hospital_short area district reason ward details urgency needed_by created_at alerted_count view_count status closed_at owner_id contact_phone responses'),
    ('donations', 'id donor_id place date purpose'),
    ('blood_banks', 'id name kind district address hours phone placeholder'),
    ('contact_messages', 'id name contact topic message created_at')
), actual as (
  select c.relname::text as tbl, c.relrowsecurity as rls,
         exists (select 1 from pg_catalog.pg_policy p where p.polrelid = c.oid) as policies
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r'
), required_columns as (
  select 'initial' as migration, tbl, unnest(string_to_array(cols, ' ')) as col from expected
  union all values ('preferences', 'donors', 'profile_steps'), ('preferences', 'donor_phones', 'hidden')
)
select 'initial' as migration, e.tbl as object_name, 'missing table' as finding
from expected e left join actual a using (tbl) where a.tbl is null
union all
select 'initial', tbl, 'RLS disabled or policies need review'
from actual join expected using (tbl) where not rls or policies
union all
select r.migration, r.tbl || '.' || r.col, 'missing column'
from required_columns r join actual using (tbl)
where not exists (
  select 1 from information_schema.columns c
  where c.table_schema = 'public' and c.table_name = r.tbl and c.column_name = r.col
)
union all
select 'initial', t, 'missing enum'
from unnest(array['blood_group','request_kind','request_status','blood_bank_kind']) as types(t)
where not exists (
  select 1 from pg_type p join pg_namespace n on n.oid = p.typnamespace
  where n.nspname = 'public' and p.typname = t and p.typtype = 'e'
)
union all
select 'initial', idx, 'missing index'
from unnest(array['donors_search_idx','blood_requests_status_idx','blood_requests_owner_idx',
                  'donations_donor_idx','blood_banks_district_idx']) as indexes(idx)
where not exists (select 1 from pg_indexes where schemaname = 'public' and indexname = idx)
order by 1, 2;
