import { vi } from "vitest";
vi.mock("@/server/db/seed", () => import("@/server/db/seed.fixture"));
import { beforeEach, expect, it } from "vitest";
import { bloodRequestRepository } from "@/server/repositories/blood-request.repository";
import { donorRepository } from "@/server/repositories/donor.repository";
import { confirmBroadcastDonation } from "./confirm-donation.service";

beforeEach(() => {
  delete (globalThis as { __quickBloodStore?: unknown }).__quickBloodStore;
});

it("records a compatible donor once and blocks repeat confirmation", async () => {
  const request = (await bloodRequestRepository.findByCode("B7K2"))!;
  await bloodRequestRepository.update(request.id, { status: "open", neededBy: new Date(Date.now() + 3600000), responses: [] });
  const first = await confirmBroadcastDonation("B7K2", "donor-tanvir");
  expect(first.ok).toBe(true);
  const saved = (await bloodRequestRepository.findByCode("B7K2"))!;
  expect(saved.responses).toMatchObject([{ donorId: "donor-tanvir", status: "confirmed" }]);
  expect((await confirmBroadcastDonation("B7K2", "donor-tanvir")).ok).toBe(false);
  expect((await bloodRequestRepository.findByCode("B7K2"))?.responses).toHaveLength(1);
});

it("rejects ineligible, unavailable, mismatched and closed requests", async () => {
  const request = (await bloodRequestRepository.findByCode("B7K2"))!;
  await bloodRequestRepository.update(request.id, { status: "open", neededBy: new Date(Date.now() + 3600000), responses: [] });
  expect((await confirmBroadcastDonation("B7K2", "donor-farhana")).ok).toBe(false);
  expect((await confirmBroadcastDonation("B7K2", "donor-tania")).ok).toBe(false);
  await donorRepository.update("donor-tanvir", { available: false });
  expect((await confirmBroadcastDonation("B7K2", "donor-tanvir")).ok).toBe(false);
  await donorRepository.update("donor-tanvir", { available: true });
  await bloodRequestRepository.update(request.id, { status: "cancelled" });
  expect((await confirmBroadcastDonation("B7K2", "donor-tanvir")).ok).toBe(false);
});
