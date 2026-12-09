import { ArrowLeft, ExternalLink, AlertTriangle } from "lucide-react";
import type { Evidence, Opportunity, Profile } from "@/data/types";
import { deadlineStatus, type EligibilityResult } from "@/lib/eligibility";
import { useI18n } from "@/i18n/context";
import { OutcomeBadge } from "./OutcomeBadge";
import { answerText, formatDate, requirementText } from "./format";
import { Checklist } from "./Checklist";

interface Props {
  opp: Opportunity;
  result: EligibilityResult;
  profile: Profile;
  hasProfile: boolean;
  now: Date;
  checklistDone: string[];
  onToggleChecklist: (id: string) => void;
  onBack: () => void;
}

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 break-all text-primary underline underline-offset-4 hover:text-primary/80"
    >
      {children}
      <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}

function EvidenceBlock({ ev }: { ev: Evidence }) {
  const { t, lang } = useI18n();
  return (
    <figure className="space-y-2">
      <blockquote
        lang="en"
        className="border-l-2 border-accent pl-3 font-serif text-[0.95rem] leading-relaxed italic"
      >
        “{ev.excerpt}”
      </blockquote>
      <figcaption className="space-y-1 text-xs text-muted-foreground">
        <div>
          <ExtLink href={ev.sourceUrl}>{ev.sourceTitle}</ExtLink>
        </div>
        <div className="font-mono">
          {t.sourceType[ev.sourceType]} · {t.checked} {formatDate(ev.checkedAt, lang)}
        </div>
        {ev.note && <div>{ev.note[lang]}</div>}
      </figcaption>
    </figure>
  );
}

export function OpportunityDetail({
  opp,
  result,
  profile,
  hasProfile,
  now,
  checklistDone,
  onToggleChecklist,
  onBack,
}: Props) {
  const { t, lang } = useI18n();
  const status = deadlineStatus(opp, now);
  const byId = (id: string) => opp.evidence.find((e) => e.id === id);
  const otherIds = [...opp.cycle.evidenceIds, ...opp.cost.evidenceIds];

  return (
    <article aria-labelledby="detail-title" className="space-y-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t.back}
      </button>

      <header className="space-y-3">
        <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
          {t.types[opp.type]} · {t.verification[opp.verification]}
        </p>
        <h2
          id="detail-title"
          tabIndex={-1}
          className="font-display text-3xl leading-tight outline-none sm:text-4xl"
        >
          {opp.title}
        </h2>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <ExtLink href={opp.officialUrl}>{t.officialPage}</ExtLink>
          {opp.applicationUrl && <ExtLink href={opp.applicationUrl}>{t.applicationPage}</ExtLink>}
        </div>
      </header>

      <section
        aria-label={t.outcome[result.outcome]}
        className="rounded-lg border border-border bg-card p-5 sm:p-6"
      >
        {hasProfile ? (
          <>
            <OutcomeBadge
              outcome={result.outcome}
              label={t.outcome[result.outcome]}
              className="px-3 py-1.5 text-sm"
            />
            <p className="mt-3 text-sm leading-relaxed">{t.outcomeExplain[result.outcome]}</p>
            {result.recheckReasons.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {result.recheckReasons.map((r) => (
                  <li key={r}>{t.recheckReasons[r]}</li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{t.fillProfile}</p>
        )}
        <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
          {t.disclaimer}
        </p>
      </section>

      <dl className="grid gap-px overflow-hidden rounded-lg border border-border bg-border text-sm sm:grid-cols-2">
        {[
          [t.organizer, opp.organizer],
          [t.cycle, opp.cycle.label[lang]],
          [
            t.deadline,
            opp.cycle.deadline
              ? `${formatDate(opp.cycle.deadline, lang)}${opp.cycle.deadlineTimezoneStated ? "" : ` (${t.noTz})`} · ${t.deadlineStatus[status]}`
              : t.deadlineStatus[status],
          ],
          [t.costLabel, `${t.cost[opp.cost.status]} — ${opp.cost.note[lang]}`],
        ].map(([k, v]) => (
          <div key={k} className="bg-card px-4 py-3">
            <dt className="text-xs text-muted-foreground">{k}</dt>
            <dd className="mt-0.5">{v}</dd>
          </div>
        ))}
      </dl>

      {opp.cost.status !== "free" && (
        <p className="flex gap-2 rounded-md border border-review/40 bg-review/10 px-4 py-3 text-sm">
          <AlertTriangle
            className="mt-0.5 size-4 shrink-0 text-review-foreground"
            aria-hidden="true"
          />
          {t.feeWarning}
        </p>
      )}

      <section aria-labelledby="evidence-title" className="space-y-4">
        <div>
          <h3 id="evidence-title" className="font-display text-2xl">
            {t.evidenceTitle}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{t.evidenceIntro}</p>
        </div>
        <div className="overflow-x-auto rounded-lg border border-border bg-card">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-secondary text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  {t.colCriterion}
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  {t.colRequirement}
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  {t.colAnswer}
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  {t.colOutcome}
                </th>
                <th scope="col" className="w-[38%] px-4 py-3 font-medium">
                  {t.colEvidence}
                </th>
              </tr>
            </thead>
            <tbody>
              {result.criteria.map((r) => (
                <tr key={r.criterion.field} className="border-t border-border align-top">
                  <th scope="row" className="px-4 py-4 font-semibold">
                    {t.fields[r.criterion.field]}
                  </th>
                  <td className="px-4 py-4">{requirementText(r.criterion.rule, t)}</td>
                  <td className="px-4 py-4">{answerText(r.criterion.field, profile, t)}</td>
                  <td className="space-y-2 px-4 py-4">
                    <OutcomeBadge outcome={r.outcome} label={t.criterionOutcome[r.outcome]} />
                    <p className="text-xs text-muted-foreground">{t.reasons[r.reason]}</p>
                  </td>
                  <td className="space-y-3 px-4 py-4">
                    {r.evidence ? (
                      <EvidenceBlock ev={r.evidence} />
                    ) : (
                      <p className="text-xs text-muted-foreground">{t.noExcerpt}</p>
                    )}
                    {r.criterion.ambiguity && (
                      <p className="rounded bg-review/10 px-2 py-1.5 text-xs">
                        <span className="font-semibold">{t.uncertainty}: </span>
                        {r.criterion.ambiguity[lang]}
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {opp.sourceConflict && (
        <section
          aria-labelledby="conflict-title"
          className="space-y-3 rounded-lg border border-recheck/30 bg-recheck/6 p-5"
        >
          <h3 id="conflict-title" className="font-display text-xl">
            {t.conflictTitle}
          </h3>
          <p className="text-sm">{opp.sourceConflict.note[lang]}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {opp.sourceConflict.evidenceIds.map((id) => {
              const ev = byId(id);
              return ev ? <EvidenceBlock key={id} ev={ev} /> : null;
            })}
          </div>
        </section>
      )}

      <section aria-labelledby="other-ev-title" className="space-y-3">
        <h3 id="other-ev-title" className="font-display text-xl">
          {t.otherEvidence}
        </h3>
        <div className="grid gap-5 rounded-lg border border-border bg-card p-5 sm:grid-cols-2">
          {otherIds.map((id) => {
            const ev = byId(id);
            return ev ? <EvidenceBlock key={id} ev={ev} /> : null;
          })}
        </div>
      </section>

      <section aria-labelledby="notes-title" className="rounded-lg border border-border p-5">
        <h3 id="notes-title" className="text-sm font-semibold">
          {t.notesTitle}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{opp.notes[lang]}</p>
      </section>

      <Checklist items={opp.checklist} done={checklistDone} onToggle={onToggleChecklist} />
    </article>
  );
}
