import { NextRequest } from "next/server";
import { afterEach, expect, it, vi } from "vitest";
import { renewSession } from "./renew-session";
import { refreshCookie, sessionCookie, sessionCookies } from "./session-cookies";

const request = (cookie = refreshCookie + "=old") =>
  new NextRequest("https://example.invalid/dashboard", { headers: { cookie } });

afterEach(() => { vi.unstubAllEnvs(); });

it("skips renewal for guests and unexpired access cookies", async () => {
  const refresh = vi.fn();
  await renewSession(request(""), refresh);
  await renewSession(request(refreshCookie + "=old; " + sessionCookie + "=active"), refresh);
  expect(refresh).not.toHaveBeenCalled();
});

it("rotates both cookies for the current request and the browser", async () => {
  vi.stubEnv("NODE_ENV", "production");
  const session = { access_token: "new", refresh_token: "rotated", expires_in: 3600 };
  const refresh = vi.fn().mockResolvedValue({ data: { session }, error: null });
  const response = await renewSession(request(), refresh);
  expect(refresh).toHaveBeenCalledWith({ refresh_token: "old" });
  expect(response.headers.get("cache-control")).toContain("no-store");
  for (const cookie of sessionCookies(session)) {
    expect(response.headers.get("x-middleware-request-cookie")).toContain(cookie.name + "=" + cookie.value);
    expect(response.cookies.get(cookie.name)).toMatchObject({ ...cookie, secure: true, httpOnly: true });
  }
  expect(response.cookies.get(sessionCookie)?.maxAge).toBe(3570);
  expect(response.cookies.get(refreshCookie)?.maxAge).toBeGreaterThan(3600);
});

it("expires a rejected refresh cookie", async () => {
  const refresh = vi.fn().mockResolvedValue({ data: { session: null }, error: { status: 400 } });
  const response = await renewSession(request(), refresh);
  expect(response.cookies.get(refreshCookie)?.expires?.valueOf()).toBe(0);
  expect(response.cookies.has(sessionCookie)).toBe(false);
});

it("preserves refresh state on rate limits and outages", async () => {
  const refresh = vi.fn().mockResolvedValueOnce({ data: {}, error: { status: 429 } })
    .mockRejectedValueOnce(new Error("offline"));
  for (let i = 0; i < 2; i++) {
    const response = await renewSession(request(), refresh);
    expect(response.status).toBe(503);
    expect(response.cookies.getAll()).toHaveLength(0);
  }
});
