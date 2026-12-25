// Run with node --env-file=.env.local scripts/check-supabase.mjs
// Read-only. Never log response bodies, headers, or credentials.
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL?.trim();
const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
const secret = process.env.SUPABASE_SECRET_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
if (!url || !key || !secret) {
  console.error("Missing Supabase URL, publishable key or secret key.");
  process.exit(1);
}

try {
  const response = await fetch(new URL("/auth/v1/settings", url), {
    headers: { apikey: key }, redirect: "error",
  });
  if (!response.ok) throw new Error();
  const settings = await response.json();
  if (!settings.external?.email || settings.disable_signup) {
    console.error("Check email authentication and signup settings.");
    process.exitCode = 1;
  } else {
    console.log("Email authentication and signup enabled.");
  }

  const db = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
  for (const [table, columns] of [
    ["donors", "id,name,blood_group"],
    ["donor_phones", "donor_id,phone"],
    ["blood_requests", "id"],
    ["donations", "id"],
    ["blood_banks", "id"],
    ["contact_messages", "id"],
    ["donors", "profile_steps"],
    ["donor_phones", "hidden"],
  ]) {
    const { error, status } = await db.from(table).select(columns, { head: true }).limit(0);
    console.log(table, columns, status);
    if (error || status < 200 || status >= 300) process.exitCode = 1;
  }
} catch {
  console.error("Connection check failed. Check project URL, keys and network access.");
  process.exitCode = 1;
}
