-- Read only. Compare effective rights (including inherited and PUBLIC grants)
-- with the server's runtime requirements. Run after checking the schema.
-- Each row is one role and table. A blank array means no columns have that right.
with targets as (
  select c.oid, c.relname, c.relrowsecurity
  from pg_catalog.pg_class c
  where c.relnamespace = 'public'::regnamespace and c.relkind = 'r'
    and c.relname in ('donors','donor_phones','blood_requests','donations','blood_banks','contact_messages')
), roles as (
  select oid, rolname from pg_catalog.pg_roles
  where rolname in ('anon','authenticated','service_role')
)
select r.rolname, t.relname, t.relrowsecurity as rls,
       has_schema_privilege(r.oid, 'public', 'USAGE') as schema_usage,
       array(select a.attname from pg_catalog.pg_attribute a
             where a.attrelid = t.oid and a.attnum > 0 and not a.attisdropped
               and has_column_privilege(r.oid, t.oid, a.attnum, 'SELECT')
             order by a.attnum) as readable_columns,
       array(select a.attname from pg_catalog.pg_attribute a
             where a.attrelid = t.oid and a.attnum > 0 and not a.attisdropped
               and has_column_privilege(r.oid, t.oid, a.attnum, 'INSERT')
             order by a.attnum) as insertable_columns,
       array(select a.attname from pg_catalog.pg_attribute a
             where a.attrelid = t.oid and a.attnum > 0 and not a.attisdropped
               and has_column_privilege(r.oid, t.oid, a.attnum, 'UPDATE')
             order by a.attnum) as updatable_columns,
       has_table_privilege(r.oid, t.oid, 'DELETE') as can_delete,
       has_table_privilege(r.oid, t.oid, 'TRUNCATE') as can_truncate,
       has_any_column_privilege(r.oid, t.oid, 'REFERENCES') as can_reference,
       has_table_privilege(r.oid, t.oid, 'TRIGGER') as can_trigger
from targets t cross join roles r
order by t.relname, r.rolname;
