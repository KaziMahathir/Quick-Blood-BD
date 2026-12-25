import { expect, it, vi } from "vitest";
import { getSignedInDonorId, setDemoDonorSession } from "./donor-auth";
import { logout } from "./logout.action";
import { registerDonorAction } from "@/features/donor-registration/actions/register-donor.action";
import { signInDonor } from "./sign-in.action";
import { initialFormState } from "@/lib/forms/form-state";

const jar = new Map<string, string>();
vi.mock("next/headers", () => ({
  cookies: async () => ({
    set: (key: string, value: string) => jar.set(key, value),
    get: (key: string) => ({ value: jar.get(key) }),
    delete: (key: string) => jar.delete(key),
  }),
}));
vi.mock("next/navigation", () => ({ redirect: (url: string) => { throw new Error("redirect " + url); } }));
vi.mock("@/server/db/supabase", () => ({ isSupabaseConfigured: false }));

it("signs back into the same demo profile only with the registered credentials", async () => {
  vi.stubEnv("NODE_ENV", "development");
  try {
    const form = new FormData();
    const password = crypto.randomUUID();
    for (const [key, value] of Object.entries({
      email: "demo@example.com", password, name: "Test Donor", phone: "01711111111", bloodGroup: "A+",
    })) form.set(key, value);
    const otp = await registerDonorAction(initialFormState, form);
    expect(otp.status).toBe("demo-verification");
    form.set("demoCode", "123456");
    await expect(registerDonorAction(otp, form)).rejects.toThrow("redirect /dashboard");
    const id = await getSignedInDonorId();
    expect(id).toBeTruthy();
    await expect(logout()).rejects.toThrow("redirect /");
    form.set("password", "wrong-password");
    expect((await signInDonor(initialFormState, form)).status).toBe("error");
    expect(await getSignedInDonorId()).toBeNull();
    form.set("password", password);
    await expect(signInDonor(initialFormState, form)).rejects.toThrow("redirect /dashboard");
    expect(await getSignedInDonorId()).toBe(id);
  } finally {
    vi.unstubAllEnvs();
    jar.clear();
  }
});

it("logs out, redirects home and invalidates the previous demo session", async () => {
  vi.stubEnv("NODE_ENV", "development");
  try {
    await setDemoDonorSession("test", "Demo Donor");
    expect(await getSignedInDonorId()).toBe("test");
    const previous = new Map(jar);
    await expect(logout()).rejects.toThrow("redirect /");
    expect(jar.size).toBe(0);
    previous.forEach((value, key) => jar.set(key, value));
    expect(await getSignedInDonorId()).toBeNull();
  } finally {
    vi.unstubAllEnvs();
    jar.clear();
  }
});

it("clears both donor cookies even after the access cookie expires", async () => {
  jar.set("qb-donor-refresh", "old");
  await expect(logout()).rejects.toThrow("redirect /");
  expect(jar.size).toBe(0);
});
