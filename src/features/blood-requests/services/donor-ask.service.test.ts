import { vi } from "vitest";
vi.mock("@/server/db/seed", () => import("@/server/db/seed.fixture"));
import { beforeEach, describe, expect, it } from "vitest";
import { askDonor, askMoreDonors, getDirectAskView, respondToAsk } from "./donor-ask.service";
import { closeBloodRequest } from "./blood-request.service";

const OWNER = { id: "seeker-1", phone: "01711111111" };
const STRANGER = "someone-else";
const ask = { donorId: "donor-tanvir", bloodGroup: "B-" as const, units: 2, urgency: "Within 3 hours" as const, hospital: "Dhaka Medical College Hospital" };

/** Fresh in-memory store for every test. */
beforeEach(() => {
  delete (globalThis as { __quickBloodStore?: unknown }).__quickBloodStore;
});

async function newAsk() {
  const result = await askDonor(ask, OWNER);
  if (!result.ok) throw new Error(result.reason);
  return result.code;
}

describe("asking a donor directly", () => {
  it("creates a direct request with the donor waiting to answer", async () => {
    const view = await getDirectAskView(await newAsk(), OWNER.id);
    expect(view?.request.kind).toBe("direct");
    expect(view?.waiting.map((r) => r.donorId)).toEqual(["donor-tanvir"]);
    expect(view?.accepted).toEqual([]);
  });

  it("refuses a donor whose group can't give to the patient", async () => {
    const result = await askDonor({ ...ask, donorId: "donor-farhana" }, OWNER); // A+ can't give to B−
    expect(result.ok).toBe(false);
  });

  it("refuses a donor still in their rest period", async () => {
    const result = await askDonor({ ...ask, donorId: "donor-tania" }, OWNER); // gave 30 days ago
    expect(result.ok).toBe(false);
  });
});

describe("donor number privacy", () => {
  it("is hidden while the donor hasn't answered", async () => {
    const view = await getDirectAskView(await newAsk(), OWNER.id);
    expect(view?.accepted).toEqual([]);
    expect(JSON.stringify(view)).not.toContain("01700000418");
  });

  it("is shown to the owner once the donor says yes", async () => {
    const code = await newAsk();
    await respondToAsk(code, "donor-tanvir", true);
    const view = await getDirectAskView(code, OWNER.id);
    expect(view?.accepted[0]?.phone).toBe("01700000418");
  });

  it("is never shown to anyone else, even after yes", async () => {
    const code = await newAsk();
    await respondToAsk(code, "donor-tanvir", true);
    const view = await getDirectAskView(code, STRANGER);
    expect(view?.isOwner).toBe(false);
    expect(view?.accepted[0]?.phone).toBeNull();
  });

  it("is hidden again when the request closes", async () => {
    const code = await newAsk();
    await respondToAsk(code, "donor-tanvir", true);
    await closeBloodRequest(code, OWNER.id, "fulfilled");
    const view = await getDirectAskView(code, OWNER.id);
    expect(view?.accepted[0]?.phone).toBeNull();
  });

  it("stays hidden when the donor says no", async () => {
    const code = await newAsk();
    await respondToAsk(code, "donor-tanvir", false);
    const view = await getDirectAskView(code, OWNER.id);
    expect(view?.allDeclined).toBe(true);
    expect(view?.accepted).toEqual([]);
  });
});

describe("asking more donors", () => {
  it("only the owner can add donors, and not the same donor twice", async () => {
    const code = await newAsk();
    expect((await askMoreDonors(code, STRANGER, ["donor-nusrat"])).ok).toBe(false);
    expect((await askMoreDonors(code, OWNER.id, ["donor-tanvir"])).ok).toBe(false);
    expect((await askMoreDonors(code, OWNER.id, ["donor-nusrat"])).ok).toBe(true);
    const view = await getDirectAskView(code, OWNER.id);
    expect(view?.waiting.map((r) => r.donorId)).toEqual(["donor-tanvir", "donor-nusrat"]);
    expect(view?.alternatives.map((d) => d.id)).not.toContain("donor-nusrat");
  });

  it("a donor can only answer once", async () => {
    const code = await newAsk();
    expect((await respondToAsk(code, "donor-tanvir", false)).ok).toBe(true);
    expect((await respondToAsk(code, "donor-tanvir", true)).ok).toBe(false);
  });
});
