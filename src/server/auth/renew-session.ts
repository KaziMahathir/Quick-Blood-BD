import { NextRequest, NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { refreshCookie, sessionCookie, sessionCookies } from "@/server/auth/session-cookies";

type Refresh = SupabaseClient["auth"]["refreshSession"];

export async function renewSession(request: NextRequest, refreshSession: Refresh) {
  const refresh = request.cookies.get(refreshCookie)?.value;
  if (!refresh || request.cookies.get(sessionCookie)?.value) return NextResponse.next();

  const unavailable = () => new NextResponse("Session renewal unavailable. Please retry.", {
    status: 503, headers: { "Cache-Control": "private, no-store" },
  });
  try {
    const { data, error } = await refreshSession({ refresh_token: refresh });
    if (error || !data.session) {
      if (!error || ![400, 401, 403].includes(error.status ?? 0)) return unavailable();
      request.cookies.delete(refreshCookie);
      const response = NextResponse.next({ request: { headers: request.headers } });
      response.cookies.delete(refreshCookie);
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    }

    // Server components verify the new access token with getUser on this same request.
    const rotated = sessionCookies(data.session);
    for (const { name, value } of rotated) request.cookies.set(name, value);
    const response = NextResponse.next({ request: { headers: request.headers } });
    for (const cookie of rotated) response.cookies.set(cookie);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  } catch {
    return unavailable();
  }
}
