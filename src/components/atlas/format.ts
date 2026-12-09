import type { Profile, Rule, CriterionField } from "@/data/types";
import { fmt, type Strings } from "@/i18n/strings";

export function requirementText(rule: Rule | null, t: Strings): string {
  if (!rule) return t.req.noRule;
  switch (rule.field) {
    case "country":
      return rule.allowed === "any"
        ? t.req.anyCountry
        : fmt(t.req.citizensOf, { list: rule.allowed.map((c) => t.countries[c]).join(", ") });
    case "age": {
      const { minAge, maxAgeExclusive } = rule;
      let s: string;
      if (minAge !== undefined && maxAgeExclusive !== undefined)
        s = fmt(t.req.ageRange, { min: minAge, max: maxAgeExclusive - 1 });
      else if (minAge !== undefined) s = fmt(t.req.ageMin, { min: minAge });
      else if (maxAgeExclusive !== undefined) s = fmt(t.req.ageMax, { max: maxAgeExclusive });
      else s = t.req.noRule;
      return rule.dateBased ? `${s} ${t.req.dateBased}` : s;
    }
    case "stage":
      return fmt(t.req.anyOf, { list: rule.allowed.map((s) => t.stages[s]).join(", ") });
    case "participation":
      return fmt(t.req.anyOf, { list: rule.allowed.map((p) => t.participations[p]).join(", ") });
    case "language":
      return fmt(t.req.anyOf, { list: rule.anyOf.map((l) => t.langNames[l]).join(", ") });
  }
}

export function answerText(field: CriterionField, p: Profile, t: Strings): string {
  switch (field) {
    case "country":
      return p.country ? t.countries[p.country] : t.notSaid;
    case "age":
      return p.age !== undefined ? String(p.age) : t.notSaid;
    case "stage":
      return p.stage ? t.stages[p.stage] : t.notSaid;
    case "participation":
      return p.participation ? t.participations[p.participation] : t.notSaid;
    case "language":
      return p.languages.length ? p.languages.map((l) => t.langNames[l]).join(", ") : t.notSaid;
  }
}

export function answeredCount(p: Profile): number {
  return [
    p.age !== undefined,
    !!p.country,
    !!p.stage,
    !!p.participation,
    p.languages.length > 0,
  ].filter(Boolean).length;
}

export function formatDate(iso: string, lang: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const locale = lang === "uz" ? "uz-Latn-UZ" : lang === "ru" ? "ru-RU" : "en-GB";
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(iso);
  return d.toLocaleString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
    ...(dateOnly ? {} : { hour: "2-digit", minute: "2-digit", timeZoneName: "short" }),
  });
}
