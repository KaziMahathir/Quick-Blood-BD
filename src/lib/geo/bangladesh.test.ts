import { describe, expect, it } from "vitest";
import { ALL_DISTRICTS, DIVISIONS, divisionOf, neighbouringDistricts } from "./bangladesh";

describe("bangladesh geography", () => {
  it("has 8 divisions and 64 unique districts", () => {
    expect(DIVISIONS).toHaveLength(8);
    expect(new Set(ALL_DISTRICTS).size).toBe(64);
  });

  it("finds a district's division", () => {
    expect(divisionOf("Natore")).toBe("Rajshahi");
    expect(divisionOf("Atlantis")).toBeUndefined();
  });

  it("suggests nearby districts in the same division", () => {
    const near = neighbouringDistricts("Rajshahi");
    expect(near).toHaveLength(2);
    expect(near.every((d) => divisionOf(d) === "Rajshahi")).toBe(true);
  });
});
