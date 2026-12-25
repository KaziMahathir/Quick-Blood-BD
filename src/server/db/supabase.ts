import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * True when Supabase credentials are set. Without them the repositories fall back to the
 * in-memory store, so local dev and tests run with no database.
 */
export const isSupabaseConfigured = Boolean(url && secretKey);

const globalForSupabase = globalThis as unknown as { __quickBloodSupabase?: SupabaseClient };

/**
 * Server-side Supabase client using the secret key (bypasses RLS). Never import this from
 * client components; the `server-only` import above makes that a build error.
 */
export function getSupabase(): SupabaseClient {
  if (!url || !secretKey) throw new Error("Supabase is not configured: set SUPABASE_URL and SUPABASE_SECRET_KEY.");
  globalForSupabase.__quickBloodSupabase ??= createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return globalForSupabase.__quickBloodSupabase;
}

/** Unwraps a Supabase result, throwing on error so failures surface instead of looking like empty data. */
export function unwrap<T>(result: { data: T | null; error: { message: string } | null }): T {
  if (result.error) throw new Error(`Supabase: ${result.error.message}`);
  return result.data as T;
}

export const toDate = (value: string | null): Date | null => (value ? new Date(value) : null);
export const toOptionalDate = (value: string | null): Date | undefined => (value ? new Date(value) : undefined);
export const toIso = (value: Date | null | undefined): string | null => (value ? value.toISOString() : null);
