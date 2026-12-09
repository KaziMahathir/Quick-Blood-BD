import { describe, expect, it } from "vitest";
import { deadlineFor } from "./blood-request.service";

describe("deadlineFor", () => {
  // 3 Dec 2026, 10:00 in Dhaka (04:00 UTC)
  const now = new Date("2026-12-03T04:00:00Z");

  it("within 3 hours", () => {
    expect(deadlineFor("Within 3 hours", now).toISOString()).toBe("2026-12-03T07:00:00.000Z");
  });

  it("today ends at 23:59 Dhaka time", () => {
    expect(deadlineFor("Today", now).toISOString()).toBe("2026-12-03T17:59:00.000Z");
  });

  it("by 8 AM tomorrow is 02:00 UTC next day", () => {
    expect(deadlineFor("By 8 AM tomorrow", now).toISOString()).toBe("2026-12-04T02:00:00.000Z");
  });
});
