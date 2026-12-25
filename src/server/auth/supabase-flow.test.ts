import { afterEach, expect, it, vi } from "vitest";
import { initialFormState } from "@/lib/forms/form-state";
import { registerDonorAction } from "@/features/donor-registration/actions/register-donor.action";
import { donorRepository } from "@/server/repositories/donor.repository";
import { donorContactRepository } from "@/server/repositories/donor-contact.repository";
import { signInDonor } from "./sign-in.action";

const auth = vi.hoisted(() => ({
  signUp: vi.fn(), signInWithPassword: vi.fn(), setSession: vi.fn(),
}));
vi.mock("./donor-auth", () => ({
  donorAuth: () => ({ auth }),
  setDonorSession: auth.setSession,
}));
vi.mock("next/navigation", () => ({ redirect: () => { throw new Error("redirect"); } }));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

it("rejects production writes when Supabase is unavailable", async () => {
  vi.stubEnv("NODE_ENV", "production");
  await expect(donorContactRepository.setPhone("offline", "01711111111")).rejects.toThrow("Supabase is required");
});

it("creates a private donor profile on confirmed login and preserves subsequent edits", async () => {
  const form = new FormData();
  for (const [field, value] of Object.entries({
    email: "fixture@example.invalid", password: "test-only", name: "Test Donor",
    phone: "01711111111", bloodGroup: "A+",
  })) form.set(field, value);
  auth.signUp.mockResolvedValue({ data: { session: null }, error: null });
  expect((await registerDonorAction(initialFormState, form)).status).toBe("success");
  const user = { id: "fixture-user", user_metadata: auth.signUp.mock.calls[0]?.[0].options.data };
  const session = { access_token: "mock", refresh_token: "mock-refresh", expires_in: 60 };
  auth.signInWithPassword.mockResolvedValueOnce({ data: { user, session } });
  expect((await signInDonor(initialFormState, form)).status).toBe("error");
  expect(auth.setSession).not.toHaveBeenCalled();
  expect(await donorRepository.findById(user.id)).toBeNull();

  auth.signInWithPassword.mockResolvedValue({
    data: { user: { ...user, email_confirmed_at: "2026-01-01" }, session },
  });
  await expect(signInDonor(initialFormState, form)).rejects.toThrow("redirect");
  expect(auth.setSession).toHaveBeenCalledWith(session);
  expect(await donorContactRepository.privateContact(user.id)).toMatchObject({ hidden: true });
  await donorRepository.update(user.id, { name: "Updated Donor" });
  await expect(signInDonor(initialFormState, form)).rejects.toThrow("redirect");
  expect((await donorRepository.findById(user.id))?.name).toBe("Updated Donor");
});
