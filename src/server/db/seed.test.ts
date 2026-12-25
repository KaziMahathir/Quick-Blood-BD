import { expect, it } from "vitest";
import { buildSeed } from "./seed";

it("starts without demo users or their activity", () => expect(buildSeed()).toMatchObject({ donors: [], donorPhones: {}, requests: [], donations: [] }));