import { describe, expect, it } from "vitest";
import { BLOOD_GROUPS } from "./blood-groups";
import {
  canDonate,
  compatibleDonorGroups,
  describeCompatibleGroups,
  describeCompatibleGroupsInline,
  recipientGroupsFor,
} from "./compatibility";

describe("blood compatibility", () => {
  it("O- is the universal red-cell donor", () => {
    expect(recipientGroupsFor("O-")).toEqual([...BLOOD_GROUPS]);
  });

  it("AB+ is the universal recipient", () => {
    expect(compatibleDonorGroups("AB+")).toHaveLength(8);
  });

  it("Rh-negative patients never receive Rh-positive blood", () => {
    for (const patient of BLOOD_GROUPS.filter((g) => g.endsWith("-"))) {
      expect(compatibleDonorGroups(patient).every((g) => g.endsWith("-"))).toBe(true);
    }
  });

  it("lists the patient's own group first", () => {
    for (const patient of BLOOD_GROUPS) expect(compatibleDonorGroups(patient)[0]).toBe(patient);
  });

  it("matches the design's copy", () => {
    expect(describeCompatibleGroups("B-")).toBe("B-, O-");
    expect(describeCompatibleGroups("AB+")).toBe("all groups");
    expect(describeCompatibleGroups("O-")).toBe("O- only");
    expect(describeCompatibleGroupsInline("B-")).toBe("B- and O-");
  });

  it("A+ cannot give to B+", () => {
    expect(canDonate("A+", "B+")).toBe(false);
    expect(canDonate("O+", "B+")).toBe(true);
  });
});
