import { vi } from "vitest";
vi.mock("@/server/db/seed", () => import("@/server/db/seed.fixture"));
import { expect, it } from "vitest";
import { donorRepository } from "@/server/repositories/donor.repository";
import { donorContactRepository } from "@/server/repositories/donor-contact.repository";
import { bloodRequestRepository } from "@/server/repositories/blood-request.repository";
import { completeness, steps } from "../profile";
import { matchingAlerts } from "./alerts";

it("counts saved answers once and ignores skipped fields", () => {
  expect(completeness([])).toBe(50);
  expect(completeness(["area", "area", "unknown"])).toBe(60);
  expect(completeness(steps.map(([key]) => key))).toBe(100);
});

it("keeps new numbers private and allows sharing to be revoked", async () => {
  const repo = donorContactRepository;
  await repo.setPhone("test-user", "01712345678");
  expect(await repo.phoneFor("test-user")).toBeNull();
  await repo.setHidden("test-user", false);
  expect(await repo.phoneFor("test-user")).toBe("01712345678");
  await repo.setHidden("test-user", true);
  expect(await repo.phoneFor("test-user")).toBeNull();
});

it("alerts only available donors about live exact matches from other people", async () => {
  const donor = (await donorRepository.findById("donor-tanvir"))!;
  const request = (await bloodRequestRepository.findMany())[0]!;
  const match = { ...request, kind: "broadcast" as const, status: "open" as const,
    ownerId: "other", bloodGroup: donor.bloodGroup, neededBy: new Date(Date.now() + 60000) };
  const alerts = matchingAlerts(donor, [match, { ...match, ownerId: donor.id },
    { ...match, status: "fulfilled" }, { ...match, neededBy: new Date(0) },
    { ...match, kind: "direct", responses: [] }, { ...match, bloodGroup: "AB+" }]);
  expect(alerts).toHaveLength(1);
  expect(alerts[0]).not.toHaveProperty("contactPhone");
  expect(matchingAlerts({ ...donor, available: false }, [match])).toEqual([]);
  expect(matchingAlerts({ ...donor, lastDonation: new Date() }, [match])).toEqual([]);
});
