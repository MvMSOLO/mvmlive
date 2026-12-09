import {
  COUNTRIES,
  LANGS,
  STAGES,
  type CountryCode,
  type EducationStage,
  type Participation,
  type Profile,
} from "@/data/types";
import { useI18n } from "@/i18n/context";
import { fmt } from "@/i18n/strings";
import { answeredCount } from "./format";
import { ShieldCheck } from "lucide-react";

const AGES = Array.from({ length: 11 }, (_, i) => i + 11); // 11–21
const selectCls =
  "mt-1.5 block w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function ProfileForm({
  profile,
  onChange,
}: {
  profile: Profile;
  onChange: (p: Profile) => void;
}) {
  const { t } = useI18n();
  const set = (patch: Partial<Profile>) => onChange({ ...profile, ...patch });
  const without = <K extends keyof Profile>(k: K): Profile => {
    const next = { ...profile };
    delete next[k];
    return next;
  };

  return (
    <form
      id="profile"
      aria-labelledby="profile-title"
      className="space-y-5"
      onSubmit={(e) => e.preventDefault()}
    >
      <div>
        <h2 id="profile-title" className="font-display text-2xl text-foreground">
          {t.profileTitle}
        </h2>
        <p className="mt-2 flex gap-2 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
          {t.profilePrivacy}
        </p>
      </div>

      <label className="block text-sm font-medium">
        {t.age}
        <select
          className={selectCls}
          value={profile.age ?? ""}
          onChange={(e) =>
            e.target.value ? set({ age: Number(e.target.value) }) : onChange(without("age"))
          }
        >
          <option value="">{t.notSaid}</option>
          {AGES.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium">
        {t.country}
        <select
          className={selectCls}
          value={profile.country ?? ""}
          onChange={(e) =>
            e.target.value
              ? set({ country: e.target.value as CountryCode })
              : onChange(without("country"))
          }
        >
          <option value="">{t.notSaid}</option>
          {COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {t.countries[c]}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium">
        {t.stage}
        <select
          className={selectCls}
          value={profile.stage ?? ""}
          onChange={(e) =>
            e.target.value
              ? set({ stage: e.target.value as EducationStage })
              : onChange(without("stage"))
          }
        >
          <option value="">{t.notSaid}</option>
          {STAGES.map((s) => (
            <option key={s} value={s}>
              {t.stages[s]}
            </option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className="text-sm font-medium">{t.participation}</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(["individual", "team"] as Participation[]).map((p) => (
            <label
              key={p}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-input bg-card px-3 py-2.5 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/8"
            >
              <input
                type="radio"
                name="participation"
                value={p}
                checked={profile.participation === p}
                onChange={() => set({ participation: p })}
                className="accent-primary"
              />
              {t.participations[p]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium">{t.languages}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {LANGS.map((l) => {
            const on = profile.languages.includes(l);
            return (
              <label
                key={l}
                className="flex cursor-pointer items-center gap-2 rounded-md border border-input bg-card px-3 py-2 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/8"
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() =>
                    set({
                      languages: on
                        ? profile.languages.filter((x) => x !== l)
                        : [...profile.languages, l],
                    })
                  }
                  className="accent-primary"
                />
                {t.langNames[l]}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-xs">
        <span className="font-mono text-muted-foreground" aria-live="polite">
          {fmt(t.answered, { n: answeredCount(profile) })}
        </span>
        <button
          type="button"
          onClick={() => onChange({ languages: [] })}
          className="rounded-md px-2 py-1 font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          {t.clearAnswers}
        </button>
      </div>
    </form>
  );
}
