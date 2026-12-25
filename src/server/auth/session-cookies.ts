import type { Session } from "@supabase/supabase-js";

export const sessionCookie = "qb-donor-session";
export const refreshCookie = "qb-donor-refresh";
export type DonorSession = Pick<Session, "access_token" | "refresh_token" | "expires_in" | "expires_at">;

export function sessionCookies(session: DonorSession) {
  const options = {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/",
  } as const;
  // Drop the access cookie early so the next request renews before JWT expiry.
  const remaining = session.expires_at
    ? session.expires_at - Math.floor(Date.now() / 1000)
    : session.expires_in;
  return [
    { ...options, name: sessionCookie, value: session.access_token, maxAge: Math.max(1, remaining - 30) },
    { ...options, name: refreshCookie, value: session.refresh_token, maxAge: 30 * 86400 },
  ];
}
