import { describe, expect, it } from "vitest";
import { evaluate } from "@/lib/eligibility";
import { OPPORTUNITIES } from "@/data/opportunities";
import type { Opportunity, Profile } from "@/data/types";

const NOW = new Date("2026-12-08T12:00:00Z");
const ev = (id: string, field: Opportunity["evidence"][number]["field"]) => ({
  id,
  field,
  excerpt: "x",
  sourceTitle: "t",
  sourceUrl: "https://example.org",
  sourceType: "official" as const,
  checkedAt: "2026-12-01",
});
const fixture = (over: Partial<Opportunity> = {}): Opportunity => ({
  id: "f",
  title: "F",
  organizer: "O",
  type: "competition",
  officialUrl: "https://example.org",
  sourceTitle: "t",
  verification: "verified",
  checkedAt: "2026-12-01",
  cycle: {
    label: { uz: "", en: "", ru: "" },
    deadline: "2027-03-01T00:00:00Z",
    deadlineTimezoneStated: true,
    status: "open",
    evidenceIds: [],
  },
  cost: { status: "free", evidenceIds: [], note: { uz: "", en: "", ru: "" } },
  countrySummary: { uz: "", en: "", ru: "" },
  ageGradeSummary: { uz: "", en: "", ru: "" },
  criteria: [
    { field: "country", rule: { field: "country", allowed: ["UZ"] }, evidenceId: "c" },
    {
      field: "age",
      rule: { field: "age", minAge: 14, maxAgeExclusive: 19, dateBased: false },
      evidenceId: "a",
    },
    {
      field: "participation",
      rule: { field: "participation", allowed: ["individual"] },
      evidenceId: "p",
    },
  ],
  evidence: [ev("c", "country"), ev("a", "age"), ev("p", "participation")],
  notes: { uz: "", en: "", ru: "" },
  checklist: [],
  ...over,
});
const good: Profile = { country: "UZ", age: 16, participation: "individual", languages: ["en"] };

describe("eligibility", () => {
  it("all criteria satisfied => eligible", () => {
    expect(evaluate(fixture(), good, NOW).outcome).toBe("eligible");
  });
  it("one explicit mismatch => not eligible", () => {
    const r = evaluate(fixture(), { ...good, country: "KZ" }, NOW);
    expect(r.outcome).toBe("notEligible");
    expect(r.criteria.find((c) => c.criterion.field === "country")?.outcome).toBe("notMet");
  });
  it("missing rule => needs review, never guessed", () => {
    const o = fixture();
    o.criteria.push({ field: "language", rule: null });
    expect(evaluate(o, good, NOW).outcome).toBe("needsReview");
  });
  it("missing answer => needs review", () => {
    const { age: _a, ...noAge } = good;
    expect(evaluate(fixture(), noAge, NOW).outcome).toBe("needsReview");
  });
  it("expired deadline => recheck source", () => {
    const r = evaluate(
      fixture({ cycle: { ...fixture().cycle, deadline: "2026-01-01T00:00:00Z" } }),
      good,
      NOW,
    );
    expect(r.outcome).toBe("recheck");
    expect(r.recheckReasons).toContain("closed");
  });
  it("conflicting source => recheck source", () => {
    const r = evaluate(
      fixture({ sourceConflict: { note: { uz: "", en: "", ru: "" }, evidenceIds: [] } }),
      good,
      NOW,
    );
    expect(r.recheckReasons).toContain("conflict");
  });
  it("non-official evidence cannot confirm a rule", () => {
    const o = fixture();
    o.evidence = o.evidence.map((e) =>
      e.id === "c" ? { ...e, sourceType: "secondary" as const } : e,
    );
    expect(evaluate(o, good, NOW).outcome).toBe("needsReview");
  });
  it("real seeded records are not shown as open", () => {
    for (const o of OPPORTUNITIES) expect(evaluate(o, good, NOW).outcome).toBe("recheck");
  });
});
