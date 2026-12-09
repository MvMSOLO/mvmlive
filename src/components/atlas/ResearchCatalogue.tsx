import { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import {
  REPORT_CATALOGUE,
  UNVERIFIED_LEADS,
  RESEARCH_CATALOGUE,
  type ResearchEvidenceLevel,
  type ResearchStatus,
} from "@/data/research-catalogue";
import { useI18n } from "@/i18n/context";
const strings = {
  uz: {
    title: "Tadqiqot katalogi",
    intro:
      "TinyFish hisobotidagi 107 ta asosiy yozuv va qo'shimcha 35 ta tekshirilmagan lead. Bu kashfiyot katalogi, muvofiqlik tasdig'i emas.",
    main: "Asosiy yozuvlar",
    leads: "Tekshirilmagan leadlar",
    cross: "Hisobotdagi takrorlar",
    search: "Dastur yoki davlat bo'yicha qidirish",
    evidence: "Ishonchlilik",
    status: "Hisobotdagi holat",
    all: "Barchasi",
    linked: "Hisobotda manbasi bor",
    unverified: "Tekshirilmagan",
    allStatus: "Barcha holatlar",
    open: "Hisobotda ochiq",
    closed: "Yopilgan",
    upcoming: "Kutilmoqda",
    unannounced: "Yangi sikl e'lon qilinmagan",
    unknown: "Noma'lum",
    age: "Yosh / sinf",
    country: "Davlat mosligi",
    fees: "To'lov",
    deadline: "Muddat / sana",
    source: "Manba",
    snapshot:
      "Snapshot: 8-dekabr 2026. Hisobotning freshness ma'lumotida kelajak sanasi bor; holatlar jonli tasdiq emas.",
    linkedNote: "Hisobotda rasmiy manba havolasi bor, lekin joriy sikl qayta tekshirilmagan.",
    unverifiedNote:
      "Rasmiy birlamchi manba bilan tasdiqlanmagan; muvofiqlik hisobida ishlatilmaydi.",
    none: "Mos yozuv topilmadi.",
    report: "To'liq TinyFish hisoboti",
  },
  en: {
    title: "Research catalogue",
    intro:
      "107 main entries from the TinyFish report plus 35 additional unverified leads. This is a discovery catalogue, not an eligibility approval list.",
    main: "Main report entries",
    leads: "Unverified leads",
    cross: "Report duplicate titles",
    search: "Search programme or country",
    evidence: "Evidence class",
    status: "Reported status",
    all: "All",
    linked: "Source-linked in report",
    unverified: "Unverified",
    allStatus: "All statuses",
    open: "Open in report",
    closed: "Closed",
    upcoming: "Upcoming",
    unannounced: "Next cycle unannounced",
    unknown: "Unknown",
    age: "Age / grade",
    country: "Country eligibility",
    fees: "Fees",
    deadline: "Deadline / dates",
    source: "Source",
    snapshot:
      "Snapshot: 8 Dec 2026. The report freshness metadata contains a future-dated publication; statuses are not live confirmations.",
    linkedNote:
      "An official-source URL is listed in the report, but the current cycle has not been rechecked.",
    unverifiedNote:
      "Not verified against an official primary source; excluded from eligibility evaluation.",
    none: "No matching records.",
    report: "Full TinyFish report",
  },
  ru: {
    title: "Каталог исследований",
    intro:
      "107 основных записей отчёта TinyFish и ещё 35 непроверенных записей. Это каталог для поиска, а не подтверждение соответствия.",
    main: "Основные записи",
    leads: "Непроверенные записи",
    cross: "Повторяющиеся названия",
    search: "Поиск по программе или стране",
    evidence: "Класс доказательств",
    status: "Статус в отчёте",
    all: "Все",
    linked: "Есть ссылка в отчёте",
    unverified: "Не проверено",
    allStatus: "Все статусы",
    open: "Открыто в отчёте",
    closed: "Закрыто",
    upcoming: "Ожидается",
    unannounced: "Следующий цикл не объявлен",
    unknown: "Неизвестно",
    age: "Возраст / класс",
    country: "Допуск по стране",
    fees: "Стоимость",
    deadline: "Срок / даты",
    source: "Источник",
    snapshot:
      "Снимок: 8 декабря 2026 года. В метаданных свежести есть будущая дата; статусы не являются актуальным подтверждением.",
    linkedNote:
      "В отчёте приведена ссылка на официальный источник, но текущий цикл не перепроверен.",
    unverifiedNote:
      "Не подтверждено официальным первичным источником; исключено из оценки соответствия.",
    none: "Совпадений не найдено.",
    report: "Полный отчёт TinyFish",
  },
} as const;
const statusText = (s: ResearchStatus, l: "uz" | "en" | "ru") => {
  const t = strings[l];
  return s === "open"
    ? t.open
    : s === "closed"
      ? t.closed
      : s === "upcoming"
        ? t.upcoming
        : s === "unannounced"
          ? t.unannounced
          : t.unknown;
};
export function ResearchCatalogue() {
  const { lang } = useI18n();
  const l = (lang in strings ? lang : "en") as "uz" | "en" | "ru";
  const t = strings[l];
  const [q, setQ] = useState("");
  const [ev, setEv] = useState<ResearchEvidenceLevel | "all">("all");
  const [st, setSt] = useState<ResearchStatus | "all">("all");
  const duplicateTitles = new Set(
    REPORT_CATALOGUE.map((r) => r.title).filter((v, i, a) => a.indexOf(v) !== i),
  );
  const filtered = useMemo(
    () =>
      RESEARCH_CATALOGUE.filter((r) => {
        const query = q.trim().toLowerCase();
        if (
          query &&
          ![r.title, r.category, r.countryEligibility, r.ageEligibility]
            .join(" ")
            .toLowerCase()
            .includes(query)
        )
          return false;
        if (ev !== "all" && r.evidenceLevel !== ev) return false;
        if (st !== "all" && r.reportedStatus !== st) return false;
        return true;
      }),
    [q, ev, st],
  );
  return (
    <section
      id="research-catalogue"
      aria-labelledby="research-catalogue-title"
      className="mt-14 space-y-5 border-t border-border pt-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-primary uppercase">
            TinyFish / 2026-12-08
          </p>
          <h2 id="research-catalogue-title" className="mt-2 font-display text-2xl">
            {t.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t.intro}</p>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {filtered.length} / {RESEARCH_CATALOGUE.length}
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { n: REPORT_CATALOGUE.length, l: t.main },
          { n: UNVERIFIED_LEADS.length, l: t.leads },
          { n: duplicateTitles.size, l: t.cross },
        ].map((x, i) => (
          <div key={i} className="rounded-lg border border-border bg-card p-4">
            <p className="font-mono text-2xl">{x.n}</p>
            <p className="text-sm text-muted-foreground">{x.l}</p>
          </div>
        ))}
      </div>
      <p className="rounded-md border border-recheck/25 bg-recheck/8 px-4 py-3 text-sm text-foreground">
        {t.snapshot}
      </p>
      <a
        className="text-sm text-primary underline underline-offset-4"
        href="https://agent.tinyfish.ai/research/01a25674-3211-7ba5-acf5-8ed12c49ce7d"
        target="_blank"
        rel="noopener noreferrer"
      >
        {t.report} <ExternalLink className="inline size-3" />
      </a>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <label className="relative block">
          <span className="sr-only">{t.search}</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.search}
            className="w-full rounded-md border border-input bg-card py-2.5 pr-3 pl-9 text-sm"
          />
        </label>
        <select
          aria-label={t.evidence}
          value={ev}
          onChange={(e) => setEv(e.target.value as ResearchEvidenceLevel | "all")}
          className="rounded-md border border-input bg-card px-3 py-2.5 text-sm"
        >
          <option value="all">{t.all}</option>
          <option value="report-source-linked">{t.linked}</option>
          <option value="unverified-lead">{t.unverified}</option>
        </select>
        <select
          aria-label={t.status}
          value={st}
          onChange={(e) => setSt(e.target.value as ResearchStatus | "all")}
          className="rounded-md border border-input bg-card px-3 py-2.5 text-sm"
        >
          <option value="all">{t.allStatus}</option>
          {(["open", "closed", "upcoming", "unannounced", "unknown"] as ResearchStatus[]).map(
            (s) => (
              <option key={s} value={s}>
                {statusText(s, l)}
              </option>
            ),
          )}
        </select>
      </div>
      {filtered.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          {t.none}
        </p>
      ) : (
        <ul className="grid gap-3">
          {filtered.map((r) => (
            <li key={r.id}>
              <article className="rounded-lg border border-border bg-card p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-muted-foreground">{r.id}</span>
                  <span className="rounded-full border border-border px-2 py-1">
                    {r.evidenceLevel === "report-source-linked" ? t.linked : t.unverified}
                  </span>
                  <span className="text-muted-foreground">{statusText(r.reportedStatus, l)}</span>
                </div>
                <h3 className="mt-3 font-display text-lg leading-snug">{r.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{r.category}</p>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">{t.age}</dt>
                    <dd>{r.ageEligibility}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">{t.country}</dt>
                    <dd>{r.countryEligibility}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">{t.fees}</dt>
                    <dd>{r.fees}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">{t.deadline}</dt>
                    <dd>{r.deadline}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs text-muted-foreground">
                  {r.evidenceLevel === "report-source-linked" ? t.linkedNote : t.unverifiedNote}
                </p>
                {r.officialSources.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {r.officialSources.map((url, i) => (
                      <a
                        key={url}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 break-all text-primary underline underline-offset-4"
                      >
                        {t.source} {i + 1}
                        <ExternalLink className="size-3" />
                      </a>
                    ))}
                  </div>
                )}
                {r.applicationUrl && (
                  <p className="mt-2 text-sm">
                    <a
                      href={r.applicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline underline-offset-4"
                    >
                      Application page <ExternalLink className="inline size-3" />
                    </a>
                  </p>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
