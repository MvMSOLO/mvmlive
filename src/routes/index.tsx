import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { OPPORTUNITIES } from "@/data/opportunities";
import { LANGS, type Profile } from "@/data/types";
import { evaluate, type EligibilityResult } from "@/lib/eligibility";
import { I18nProvider, useI18n } from "@/i18n/context";
import { STRINGS, fmt } from "@/i18n/strings";
import { ProfileForm } from "@/components/atlas/ProfileForm";
import { Explorer } from "@/components/atlas/Explorer";
import { ResearchCatalogue } from "@/components/atlas/ResearchCatalogue";
import { OpportunityDetail } from "@/components/atlas/OpportunityDetail";
import { answeredCount, formatDate } from "@/components/atlas/format";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ATLAS ACCESS — Global opportunities. Clearly verified." },
      {
        name: "description",
        content:
          "Check eligibility for student opportunities against quoted official organizer rules.",
      },
      { property: "og:title", content: "ATLAS ACCESS" },
      {
        property: "og:description",
        content: "Eligibility checks backed by official source excerpts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <I18nProvider>
      <App />
    </I18nProvider>
  ),
});

function App() {
  const { t, lang, setLang } = useI18n();
  const now = useMemo(() => new Date(), []);
  const [profile, setProfile] = useState<Profile>({ languages: [] });
  const [selected, setSelected] = useState<string | null>(null);
  const [checklist, setChecklist] = useState<Record<string, string[]>>({});
  const hasProfile = answeredCount(profile) > 0;
  const results = useMemo(() => {
    const r: Record<string, EligibilityResult> = {};
    for (const o of OPPORTUNITIES) r[o.id] = evaluate(o, profile, now);
    return r;
  }, [profile, now]);
  const opp = OPPORTUNITIES.find((o) => o.id === selected);
  const result = opp ? results[opp.id] : undefined;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-sm font-semibold tracking-[0.2em]">ATLAS ACCESS</p>
          </div>
          <div
            role="group"
            aria-label={t.languageLabel}
            className="flex shrink-0 gap-1 rounded-md border border-ink-foreground/20 p-0.5"
          >
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                lang={l}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className="rounded px-2.5 py-1 text-xs font-medium uppercase aria-pressed:bg-ink-foreground aria-pressed:text-ink focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span aria-hidden="true">{l}</span>
                <span className="sr-only">{STRINGS[l].langName}</span>
              </button>
            ))}
          </div>
        </div>
        {!opp && (
          <div className="mx-auto max-w-6xl px-5 pt-10 pb-14 sm:pt-16 sm:pb-20">
            <p className="font-mono text-xs tracking-widest text-accent-soft uppercase">
              {t.tagline}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.08] sm:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-foreground/75">
              {t.heroBody}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#profile"
                className="rounded-md bg-ink-foreground px-5 py-3 text-sm font-semibold text-ink"
              >
                {t.ctaCheck}
              </a>
              <a
                href="#explorer"
                className="rounded-md border border-ink-foreground/30 px-5 py-3 text-sm font-semibold"
              >
                {t.ctaBrowse}
              </a>
            </div>
            <ol className="mt-12 grid gap-4 border-t border-ink-foreground/15 pt-6 text-sm text-ink-foreground/75 sm:grid-cols-3">
              {[t.how1, t.how2, t.how3].map((s, i) => (
                <li key={s}>
                  <span className="font-mono text-accent-soft">0{i + 1}</span> {s}
                </li>
              ))}
            </ol>
          </div>
        )}
      </header>

      <main className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-lg border border-border bg-card p-5">
            <ProfileForm profile={profile} onChange={setProfile} />
          </div>
        </aside>
        <div className="min-w-0">
          {opp && result ? (
            <OpportunityDetail
              opp={opp}
              result={result}
              profile={profile}
              hasProfile={hasProfile}
              now={now}
              checklistDone={checklist[opp.id] ?? []}
              onToggleChecklist={(id) =>
                setChecklist((c) => {
                  const cur = c[opp.id] ?? [];
                  return {
                    ...c,
                    [opp.id]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
                  };
                })
              }
              onBack={() => setSelected(null)}
            />
          ) : (
            <>
              <Explorer
                items={OPPORTUNITIES}
                results={results}
                hasProfile={hasProfile}
                now={now}
                onOpen={(id) => {
                  setSelected(id);
                  window.scrollTo({ top: 0 });
                }}
              />
              <ResearchCatalogue />
            </>
          )}
        </div>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl space-y-2 px-5 py-8 text-xs text-muted-foreground">
          <p>{fmt(t.footer, { date: formatDate("2026-12-08", lang) })}</p>
          <p>{t.competitorsNote}</p>
          <p>{t.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
