import { describe, expect, it } from "vitest";
import { REPORT_CATALOGUE, RESEARCH_CATALOGUE, UNVERIFIED_LEADS } from "@/data/research-catalogue";
describe("research catalogue integrity", () => {
  it("preserves the 107 report section entries", () => expect(REPORT_CATALOGUE).toHaveLength(107));
  it("keeps all 35 Part VI unverified leads", () => expect(UNVERIFIED_LEADS).toHaveLength(35));
  it("uses unique row IDs", () =>
    expect(new Set(RESEARCH_CATALOGUE.map((r) => r.id)).size).toBe(RESEARCH_CATALOGUE.length));
  it("never supplies official source URLs for unverified leads", () =>
    expect(UNVERIFIED_LEADS.every((r) => r.officialSources.length === 0)).toBe(true));
});
