import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "@/server/db/supabase";

const sessionCookie = "qb-donor-session";
const demoCookie = "qb-demo-donor-session";
const demoSessionLifetime = 3600;
const developmentState = globalThis as typeof globalThis & {
  demoDonorSessions?: Map<string, { donorId: string; fullName: string; expiresAt: number }>;
};

export function isDemoDonorRegistrationEnabled() {
  return process.env.NODE_ENV === "development" && !isSupabaseConfigured;
}

export async function setDemoDonorSession(donorId: string, fullName: string) {
  if (!isDemoDonorRegistrationEnabled()) throw new Error("Demo sessions are disabled.");
  const token = crypto.randomUUID();
  const now = Date.now();
  const sessions = developmentState.demoDonorSessions ??= new Map();
  for (const [id, session] of sessions) {
    if (session.expiresAt <= now) sessions.delete(id);
  }
  sessions.set(token, { donorId, fullName, expiresAt: now + demoSessionLifetime * 1000 });
  (await cookies()).set(demoCookie, token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: demoSessionLifetime,
  });
}

export function donorAuth() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key || !(process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function getSignedInDonorId() {
  return (await getSignedInDonor())?.donorId ?? null;
}

export async function getSignedInDonor() {
  const cookieStore = await cookies();
  if (isDemoDonorRegistrationEnabled()) {
    const token = cookieStore.get(demoCookie)?.value;
    const demo = token ? developmentState.demoDonorSessions?.get(token) : undefined;
    return demo && demo.expiresAt > Date.now() ? demo : null;
  }
  const token = cookieStore.get(sessionCookie)?.value;
  const client = donorAuth();
  if (!token || !client) return null;
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user?.email_confirmed_at) return null;
  const name = data.user.user_metadata.donor?.name;
  return { donorId: data.user.id, fullName: typeof name === "string" ? name.trim() : null };
}

export async function clearDonorSession() {
  const jar = await cookies();
  const demo = jar.get(demoCookie)?.value;
  const token = jar.get(sessionCookie)?.value;
  if (demo) developmentState.demoDonorSessions?.delete(demo);
  jar.delete(demoCookie);
  jar.delete(sessionCookie);
  if (token) {
    try {
      await donorAuth()?.auth.admin.signOut(token, "local");
    } catch {
      // Local logout must still work if the auth service is offline.
    }
  }
}

export async function setDonorSession(token: string, expiresIn: number) {
  (await cookies()).set(sessionCookie, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: expiresIn,
  });
}
