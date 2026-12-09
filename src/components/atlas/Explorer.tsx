import { useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import type { Opportunity, OpportunityType } from "@/data/types";
import { deadlineStatus, type DeadlineStatus, type EligibilityResult } from "@/lib/eligibility";
import { useI18n } from "@/i18n/context";
import { fmt } from "@/i18n/strings";
import { OutcomeBadge } from "./OutcomeBadge";

interface Props {
  items: Opportunity[];
  results: Record<string, EligibilityResult>;
  hasProfile: boolean;
  now: Date;
  onOpen: (id: string) => void;
}

const fieldCls =
  "rounded-md border border-input bg-card px-3 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function Explorer({ items, results, hasProfile, now, onOpen }: Props) {
  const { t, lang } = useI18n();
  const [q, setQ] = useState("");
  const [type, setType] = useState<OpportunityType | "">("");
  const [ds, setDs] = useState<DeadlineStatus | "">("");

  const types = useMemo(() => [...new Set(items.map((o) => o.type))], [items]);
  const filtered = items.filter((o) => {
    const needle = q.trim().toLowerCase();
    if (needle && !`${o.title} ${o.organizer}`.toLowerCase().includes(needle)) return false;
    if (type && o.type !== type) return false;
    if (ds && deadlineStatus(o, now) !== ds) return false;
    return true;
  });
  const noneOpen = items.every((o) => deadlineStatus(o, now) !== "open");

  return (
    <section id="explorer" aria-labelledby="explorer-title" className="space-y-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="explorer-title" className="font-display text-2xl">
          {t.explorerTitle}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          {fmt(t.count, { n: filtered.length })}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <label className="relative block">
          <span className="sr-only">{t.search}</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.search}
            className={`${fieldCls} w-full pl-9`}
          />
        </label>
        <label className="text-xs font-medium text-muted-foreground">
          <span className="sr-only sm:not-sr-only sm:mb-1 sm:block">{t.filterType}</span>
          <select
            aria-label={t.filterType}
            value={type}
            onChange={(e) => setType(e.target.value as OpportunityType | "")}
            className={`${fieldCls} w-full text-foreground`}
          >
            <option value="">
              {t.filterType}: {t.all}
            </option>
            {types.map((ty) => (
              <option key={ty} value={ty}>
                {t.types[ty]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-muted-foreground">
          <span className="sr-only sm:not-sr-only sm:mb-1 sm:block">{t.filterDeadline}</span>
          <select
            aria-label={t.filterDeadline}
            value={ds}
            onChange={(e) => setDs(e.target.value as DeadlineStatus | "")}
            className={`${fieldCls} w-full text-foreground`}
          >
            <option value="">
              {t.filterDeadline}: {t.all}
            </option>
            {(["open", "closed", "upcomingUnconfirmed"] as DeadlineStatus[]).map((s) => (
              <option key={s} value={s}>
                {t.deadlineStatus[s]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {noneOpen && (
        <p className="rounded-md border border-recheck/25 bg-recheck/8 px-4 py-3 text-sm text-foreground">
          {t.noneOpen}
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border px-6 py-12 text-center">
          <p className="font-display text-xl">{t.emptyTitle}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t.emptyBody}</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setType("");
              setDs("");
            }}
            className="mt-4 rounded-md border border-input px-4 py-2 text-sm font-medium hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
          >
            {t.clearFilters}
          </button>
        </div>
      ) : (
        <ul className="grid gap-4">
          {filtered.map((o) => {
            const r = results[o.id];
            const status = deadlineStatus(o, now);
            return (
              <li key={o.id}>
                <article className="group rounded-lg border border-border bg-card p-5 transition-shadow hover:shadow-card sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono tracking-wide text-muted-foreground uppercase">
                      {t.types[o.type]}
                    </span>
                    <span aria-hidden="true" className="text-border">
                      /
                    </span>
                    <span
                      className={
                        status === "open" ? "font-semibold text-ok" : "text-muted-foreground"
                      }
                    >
                      {t.deadlineStatus[status]}
                    </span>
                    <span aria-hidden="true" className="text-border">
                      /
                    </span>
                    <span className="text-muted-foreground">{t.cost[o.cost.status]}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl leading-snug">{o.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{o.organizer}</p>
                  <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-muted-foreground">{t.countryElig}</dt>
                      <dd>{o.countrySummary[lang]}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">{t.ageGrade}</dt>
                      <dd>{o.ageGradeSummary[lang]}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border pt-4">
                    <div className="min-w-0">
                      {hasProfile && r ? (
                        <OutcomeBadge outcome={r.outcome} label={t.outcome[r.outcome]} />
                      ) : (
                        <span className="text-xs text-muted-foreground">{t.fillProfile}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpen(o.id)}
                      aria-label={`${t.viewDetails}: ${o.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-ink px-3.5 py-2 text-sm font-medium text-ink-foreground hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {t.viewDetails}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
