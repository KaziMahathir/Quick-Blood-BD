# Quick Blood BD development handoff

Redacted conversation summary for resuming work on another device, 25 December 2026.

## Resume here

The app changes are on `release/supabase-runtime-20261225`. Commit `8d76d03` passed the production build and [Vercel preview deployment](https://vercel.com/mahathir6/quick-blood-bd/Cni5z3nEpevDwsbRSfeDFpRjBb4d). At handoff, GitHub main was still at `e2e7fc7`. Pushing to main triggers production deployment. Keep working on the release branch until database access is verified.

For a fresh checkout with GitHub access already configured, run

```sh
git clone --branch release/supabase-runtime-20261225 https://github.com/KaziMahathir/Quick-Blood-BD.git
cd Quick-Blood-BD
npm ci
npm test
npm run typecheck
npm run lint
```

Local checks passed with 45 tests and 17 lint warnings, zero errors. Tests isolate Supabase variables and mock authentication. They do not establish live database access.

## Conversation decisions and changes

- GitHub access was switched to the repository owner on the original device. Sign-in state does not travel with Git.
- Signup uses Supabase Auth. The first confirmed login creates the donor profile and private phone entry. Later logins preserve profile edits. Production refuses in-memory storage. Development can use temporary demo data.
- Middleware renews the session when the short-lived access cookie is absent. The refresh cookie rolls for 30 days subject to Auth limits. Existing users may need a fresh login. See [renewal logic](../src/server/auth/renew-session.ts) and [tests](../src/server/auth/renew-session.test.ts).
- The original SQL submission was still running when last observed. The owner later applied both preference columns successfully. The schema checker was corrected to use pg_policy after error 42703. No full schema result was reported. Do not blindly replay the initial migration.
- The owner reported 18 role/table combinations with schema USAGE, no data access and no DELETE. Direct ACLs showed MAINTAIN, REFERENCES, TRIGGER and TRUNCATE for anon, authenticated and service_role. No PUBLIC grants were reported. The runtime privileges migration was prepared locally. Its application has not been confirmed.

## Remaining release checklist

1. Review [schema verification](../supabase/verify-schema.sql) and [current permissions](../supabase/verify-api-privileges.sql) in the intended project. Both are read-only. The schema check should return no findings.
2. Review [runtime privileges](../supabase/migrations/20261225000000_runtime_privileges.sql) separately before authorizing any database changes. Only service_role needs runtime data access. No sequences or seed privileges are required. [Rollback](../supabase/rollback-runtime-privileges.sql) restores powerful historical privileges and removes runtime access. Do not run it as setup.
3. After an approved change, [verify runtime permissions](../supabase/verify-runtime-privileges.sql). Expect zero findings on PostgreSQL 17+. Inspect any exceptions before proceeding.
4. Confirm the intended Vercel environment has SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY and SUPABASE_SECRET_KEY (legacy alternative SUPABASE_SERVICE_ROLE_KEY). Local .env.local is ignored. Obtain approval before configuring credentials. Never paste values into chat or Git. With approved local configuration, run `node --env-file=.env.local scripts/check-supabase.mjs` for read-only connectivity checks.
5. Review Auth email confirmation and redirect URLs. With approval, test signup, confirmed login, profile persistence, session renewal and logout on a suitable test project. Verify database-backed pages before promoting to main. No live Auth test, SQL execution by the assistant or production release was confirmed in this conversation.
