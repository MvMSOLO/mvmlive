export type LangCode = "uz" | "en" | "ru";
export type Localized = Record<LangCode, string>;

export type CountryCode = "UZ" | "KZ" | "KG" | "TJ" | "TM" | "OTHER";
export const COUNTRIES: readonly CountryCode[] = ["UZ", "KZ", "KG", "TJ", "TM", "OTHER"];

export type EducationStage =
  | "grade8OrBelow"
  | "grade9"
  | "grade10"
  | "grade11"
  | "lyceum1"
  | "lyceum2"
  | "graduated";
export const STAGES: readonly EducationStage[] = [
  "grade8OrBelow",
  "grade9",
  "grade10",
  "grade11",
  "lyceum1",
  "lyceum2",
  "graduated",
];

export type Participation = "individual" | "team";
export const LANGS: readonly LangCode[] = ["uz", "en", "ru"];

/** Minimal, session-only profile. Every field is optional: unanswered => Needs review. */
export interface Profile {
  age?: number;
  country?: CountryCode;
  stage?: EducationStage;
  participation?: Participation;
  languages: LangCode[];
}

export type CriterionField = "country" | "age" | "stage" | "participation" | "language";
export type EvidenceField = CriterionField | "deadline" | "cost" | "cycle";
export type SourceType = "official" | "secondary" | "unverified";

export interface Evidence {
  id: string;
  field: EvidenceField;
  /** Verbatim excerpt from the source, in its original language. */
  excerpt: string;
  sourceTitle: string;
  sourceUrl: string;
  sourceType: SourceType;
  /** ISO date (YYYY-MM-DD) when a person last read this source. */
  checkedAt: string;
  note?: Localized;
}

export type Rule =
  | { field: "country"; allowed: "any" | CountryCode[] }
  | { field: "age"; minAge?: number; maxAgeExclusive?: number; dateBased: boolean }
  | { field: "stage"; allowed: EducationStage[] }
  | { field: "participation"; allowed: Participation[] }
  | { field: "language"; anyOf: LangCode[] };

export interface Criterion {
  field: CriterionField;
  /** null = the source states no rule for this field. */
  rule: Rule | null;
  evidenceId?: string;
  /** Set when the source wording is ambiguous; forces Needs review unless it clearly fails. */
  ambiguity?: Localized;
}

export type OpportunityType = "exchange" | "competition" | "olympiad" | "summerProgram";
export type CycleStatus = "open" | "closed" | "upcomingUnconfirmed";
export type CostStatus = "free" | "fee" | "mixed" | "unknown";

export interface ChecklistItem {
  id: string;
  label: Localized;
}

export interface Opportunity {
  id: string;
  title: string;
  organizer: string;
  type: OpportunityType;
  officialUrl: string;
  applicationUrl?: string;
  sourceTitle: string;
  /** Source verification is separate from any eligibility outcome. */
  verification: "verified" | "researchLead";
  checkedAt: string;
  cycle: {
    label: Localized;
    /** ISO 8601 with offset, or a plain date when the source gives no time zone. */
    deadline?: string;
    deadlineTimezoneStated: boolean;
    status: CycleStatus;
    evidenceIds: string[];
  };
  cost: { status: CostStatus; evidenceIds: string[]; note: Localized };
  countrySummary: Localized;
  ageGradeSummary: Localized;
  criteria: Criterion[];
  evidence: Evidence[];
  sourceConflict?: { note: Localized; evidenceIds: string[] };
  notes: Localized;
  checklist: ChecklistItem[];
}