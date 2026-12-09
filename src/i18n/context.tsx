import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { LangCode } from "@/data/types";
import { STRINGS, type Strings } from "./strings";

interface I18n {
  lang: LangCode;
  setLang: (l: LangCode) => void;
  t: Strings;
}

const Ctx = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<LangCode>("uz");
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang, t: STRINGS[lang] }}>{children}</Ctx.Provider>;
}

export function useI18n(): I18n {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n must be used inside I18nProvider");
  return v;
}
