import { expect, it, vi } from "vitest";
import { donorRepository } from "@/server/repositories/donor.repository";
import { updateProfile } from "./profile.action";
import { completeness } from "../profile";

vi.mock("@/server/db/seed", () => import("@/server/db/seed.fixture"));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/server/auth/donor-auth", () => ({ getSignedInDonorId: async () => "donor-tanvir" }));

it("saves each optional answer, rejects invalid edits and resets the area after moving", async () => {
  const read = () => donorRepository.findById("donor-tanvir");
  for (const [field, answer] of Object.entries({
    district: "Sylhet", area: "Zindabazar", travelKm: "12", usuallyFree: "Evenings", lastDonation: "2025-01-01",
  })) {
    expect(await updateProfile(field, answer)).toBeNull();
  }
  const saved = (await read())!;
  expect(saved).toMatchObject({ district: "Sylhet", area: "Zindabazar", travelKm: 12, usuallyFree: "Evenings" });
  expect(saved.lastDonation).toBeInstanceOf(Date);
  expect(completeness(saved.profileSteps!)).toBe(100);
  expect(await updateProfile("travelKm", "-1")).toBeTruthy();
  expect(await updateProfile("verified", true)).toBeTruthy();
  expect(await updateProfile("district", "Dhaka")).toBeNull();
  expect(completeness((await read())!.profileSteps!)).toBe(90);
});
