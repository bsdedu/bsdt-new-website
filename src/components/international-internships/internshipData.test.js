import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("./internshipData.ts", import.meta.url), "utf8");
const block = source.slice(source.indexOf("export const learningExperiences"));
const count = (label) => (block.match(new RegExp(`category: "${label}"`, "g")) ?? []).length;

describe("Learning Beyond the Studio", () => {
  test("lists six site visits, three guest talks and the interview footage", () => {
    expect(count("Site Visit")).toBe(6);
    expect(count("Guest Talk")).toBe(3);
    expect(count("Special Feature")).toBe(1);
  });

  test("carries no invented photographs or descriptions", () => {
    expect(block).not.toContain("photo:");
    expect(block).not.toContain("description:");
  });
});
