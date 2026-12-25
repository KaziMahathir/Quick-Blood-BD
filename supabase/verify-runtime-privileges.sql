-- Read-only postflight, PostgreSQL 17+ (MAINTAIN). Expect zero rows.
-- Missing roles/tables fail their regrole/regclass casts rather than disappearing.
with targets(tbl, ins, upd) as (
  values
    ('public.donors'::regclass,
     'id name blood_group district area distance_km last_donation donation_count phone_verified verified available usually_free travel_km',
     'district area usually_free travel_km last_donation available profile_steps'),
    ('public.donor_phones'::regclass, 'donor_id phone hidden', 'donor_id phone hidden'),
    ('public.blood_requests'::regclass,
     'id kind code blood_group units hospital hospital_short area district reason ward details urgency needed_by created_at alerted_count view_count status closed_at owner_id contact_phone responses',
     'responses alerted_count status closed_at'),
    ('public.contact_messages'::regclass, 'name contact topic message', ''),
    ('public.donations'::regclass, '', ''),
    ('public.blood_banks'::regclass, '', '')
), roles(r) as (
  values ('anon'::regrole), ('authenticated'::regrole), ('service_role'::regrole)
), cols as (
  select t.*, a.attname::text as col, a.attnum, a.attidentity
  from targets t join pg_catalog.pg_attribute a on a.attrelid = t.tbl
  where a.attnum > 0 and not a.attisdropped
), table_checks as (
  select tbl, r, op,
         (r = 'service_role'::regrole and op = 'SELECT'
          and tbl <> 'public.contact_messages'::regclass) as wanted
  from targets cross join roles
  cross join unnest(array['SELECT','INSERT','UPDATE','DELETE','MAINTAIN','TRUNCATE','REFERENCES','TRIGGER']) ops(op)
), column_checks as (
  select tbl, col, attnum, r, op,
    (r = 'service_role'::regrole and case op
      when 'SELECT' then tbl <> 'public.contact_messages'::regclass or col in ('id','created_at')
      when 'INSERT' then col = any(string_to_array(ins,' '))
      when 'UPDATE' then col = any(string_to_array(upd,' '))
      else false end) as wanted
  from cols cross join roles
  cross join unnest(array['SELECT','INSERT','UPDATE','REFERENCES']) ops(op)
)
select tbl::text as object_name, r::text as role_name, op || ' expected ' || wanted::text as finding
from table_checks
where has_table_privilege(r::oid, tbl::oid, op) is distinct from wanted
   or has_table_privilege(r::oid, tbl::oid, op || ' WITH GRANT OPTION')
union all
select tbl::text || '.' || col, r::text, op || ' expected ' || wanted::text
from column_checks
where has_column_privilege(r::oid, tbl::oid, attnum, op) is distinct from wanted
   or has_column_privilege(r::oid, tbl::oid, attnum, op || ' WITH GRANT OPTION')
union all
select 'public', r::text, 'missing schema USAGE'
from roles where not has_schema_privilege(r::oid, 'public', 'USAGE')
union all
select tbl::text, 'postgres', 'review owner, RLS or policies'
from targets join pg_catalog.pg_class c on c.oid = tbl
where c.relowner <> 'postgres'::regrole or not c.relrowsecurity
   or exists (select from pg_catalog.pg_policy p where p.polrelid = tbl)
union all
select tbl::text, 'service_role', 'missing column ' || required
from targets t cross join lateral unnest(string_to_array(concat_ws(' ',nullif(ins,''),nullif(upd,''),
  case when tbl = 'public.contact_messages'::regclass then 'id created_at' end),' ')) as names(required)
where not exists (select from cols c where c.tbl = t.tbl and c.col = required)
union all
select tbl::text || '.' || col, 'service_role', 'unexpected identity or sequence dependency'
from cols c
where attidentity <> '' or pg_get_serial_sequence(tbl::text, col) is not null
   or exists (
     select from pg_catalog.pg_attrdef d
     join pg_catalog.pg_depend dep on dep.classid = 'pg_catalog.pg_attrdef'::regclass and dep.objid = d.oid
     join pg_catalog.pg_class seq on dep.refclassid = 'pg_catalog.pg_class'::regclass and seq.oid = dep.refobjid
     where d.adrelid = c.tbl and d.adnum = c.attnum and seq.relkind = 'S'
   )
order by 1, 2, 3;
