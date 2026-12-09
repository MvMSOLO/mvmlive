import type { ChecklistItem } from "@/data/types";
import { useI18n } from "@/i18n/context";
import { fmt } from "@/i18n/strings";

export function Checklist({
  items,
  done,
  onToggle,
}: {
  items: ChecklistItem[];
  done: string[];
  onToggle: (id: string) => void;
}) {
  const { t, lang } = useI18n();
  const count = items.filter((i) => done.includes(i.id)).length;
  const pct = items.length ? Math.round((count / items.length) * 100) : 0;
  return (
    <section
      aria-labelledby="checklist-title"
      className="rounded-lg border border-border bg-card p-5 sm:p-6"
    >
      <h3 id="checklist-title" className="font-display text-xl">
        {t.checklistTitle}
      </h3>
      <p className="mt-1 text-xs text-muted-foreground">{t.checklistHint}</p>
      <div className="mt-4" aria-live="polite">
        <div className="h-1.5 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
          <div
            className="h-full bg-accent transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          {fmt(t.progress, { done: count, total: items.length })}
        </p>
      </div>
      <ul className="mt-4 space-y-1">
        {items.map((i) => (
          <li key={i.id}>
            <label className="flex cursor-pointer items-start gap-3 rounded-md px-2 py-2 text-sm hover:bg-secondary">
              <input
                type="checkbox"
                checked={done.includes(i.id)}
                onChange={() => onToggle(i.id)}
                className="mt-0.5 size-4 shrink-0 accent-accent"
              />
              <span className={done.includes(i.id) ? "text-muted-foreground line-through" : ""}>
                {i.label[lang]}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
