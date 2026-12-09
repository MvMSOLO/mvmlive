import type { Criterion, Evidence, Opportunity, Profile } from "@/data/types";

export type CriterionOutcome = "met" | "notMet" | "needsReview";
export type CriterionReason =
  | "match"
  | "mismatch"
  | "missingRule"
  | "missingAnswer"
  | "noOfficialEvidence"
  | "ambiguous"
  | "boundaryAge";

export type OverallOutcome =
  "eligible" | "notEligible" | "needsReview" | "recheck" | "notEvaluated";
export type RecheckReason = "closed" | "unconfirmed" | "conflict" | "stale";
export type DeadlineStatus = "open" | "closed" | "upcomingUnconfirmed";

export interface CriterionResult {
  criterion: Criterion;
  outcome: CriterionOutcome;
  reason: CriterionReason;
  evidence?: Evidence;
}

export interface EligibilityResult {
  outcome: OverallOutcome;
  criteria: CriterionResult[];
  recheckReasons: RecheckReason[];
}

/** Sources older than this must be re-read before a decision is trusted. */
export const STALE_AFTER_DAYS = 120;
const DAY_MS = 86_400_000;

export function deadlineStatus(opp: Opportunity, now: Date): DeadlineStatus {
  if (opp.cycle.status === "upcomingUnconfirmed") return "upcomingUnconfirmed";
  if (opp.cycle.deadline) {
    const d = new Date(opp.cycle.deadline);
    if (Number.isNaN(d.getTime())) return "upcomingUnconfirmed";
    // Plain dates without a time zone count as open through the whole day everywhere (UTC-12).
    const end = opp.cycle.deadlineTimezoneStated
      ? d.getTime()
      : d.getTime() + DAY_MS + 12 * 3_600_000;
    if (end < now.getTime()) return "closed";
  }
  return opp.cycle.status;
}

function evaluateCriterion(c: Criterion, profile: Profile, evidence: Evidence[]): CriterionResult {
  const ev = c.evidenceId ? evidence.find((e) => e.id === c.evidenceId) : undefined;
  const base = ev ? { criterion: c, evidence: ev } : { criterion: c };
  if (!c.rule || c.rule.field !== c.field)
    return { ...base, outcome: "needsReview", reason: "missingRule" };
  if (!ev || ev.sourceType !== "official")
    return { ...base, outcome: "needsReview", reason: "noOfficialEvidence" };

  let matched: boolean;
  let boundary = false;
  const rule = c.rule;
  switch (rule.field) {
    case "country":
      if (!profile.country) return { ...base, outcome: "needsReview", reason: "missingAnswer" };
      matched = rule.allowed === "any" || rule.allowed.includes(profile.country);
      break;
    case "age": {
      const age = profile.age;
      if (age === undefined) return { ...base, outcome: "needsReview", reason: "missingAnswer" };
      const aboveMin = rule.minAge === undefined || age >= rule.minAge;
      const belowMax = rule.maxAgeExclusive === undefined || age < rule.maxAgeExclusive;
      matched = aboveMin && belowMax;
      if (rule.dateBased) {
        // Whole-year ages can't settle a birth-date rule within a year of either edge.
        const nearMin = rule.minAge !== undefined && age >= rule.minAge - 1 && age <= rule.minAge;
        const nearMax =
          rule.maxAgeExclusive !== undefined &&
          age >= rule.maxAgeExclusive - 1 &&
          age <= rule.maxAgeExclusive;
        boundary = nearMin || nearMax;
      }
      break;
    }
    case "stage":
      if (!profile.stage) return { ...base, outcome: "needsReview", reason: "missingAnswer" };
      matched = rule.allowed.includes(profile.stage);
      break;
    case "participation":
      if (!profile.participation)
        return { ...base, outcome: "needsReview", reason: "missingAnswer" };
      matched = rule.allowed.includes(profile.participation);
      break;
    case "language":
      if (profile.languages.length === 0)
        return { ...base, outcome: "needsReview", reason: "missingAnswer" };
      matched = rule.anyOf.some((l) => profile.languages.includes(l));
      break;
  }
  if (boundary) return { ...base, outcome: "needsReview", reason: "boundaryAge" };
  if (c.ambiguity) return { ...base, outcome: "needsReview", reason: "ambiguous" };
  return matched
    ? { ...base, outcome: "met", reason: "match" }
    : { ...base, outcome: "notMet", reason: "mismatch" };
}

export function evaluate(opp: Opportunity, profile: Profile, now: Date): EligibilityResult {
  if (opp.verification !== "verified")
    return { outcome: "notEvaluated", criteria: [], recheckReasons: [] };

  const criteria = opp.criteria.map((c) => evaluateCriterion(c, profile, opp.evidence));
  const recheckReasons: RecheckReason[] = [];
  const ds = deadlineStatus(opp, now);
  if (ds === "closed") recheckReasons.push("closed");
  if (ds === "upcomingUnconfirmed") recheckReasons.push("unconfirmed");
  if (opp.sourceConflict) recheckReasons.push("conflict");
  const checked = new Date(opp.checkedAt).getTime();
  if (Number.isNaN(checked) || now.getTime() - checked > STALE_AFTER_DAYS * DAY_MS)
    recheckReasons.push("stale");

  let outcome: OverallOutcome;
  if (recheckReasons.length > 0) outcome = "recheck";
  else if (criteria.length === 0) outcome = "needsReview";
  else if (criteria.some((r) => r.outcome === "notMet")) outcome = "notEligible";
  else if (criteria.some((r) => r.outcome === "needsReview")) outcome = "needsReview";
  else outcome = "eligible";
  return { outcome, criteria, recheckReasons };
}
