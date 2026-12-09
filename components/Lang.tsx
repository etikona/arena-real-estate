"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { dict, type Lang } from "@/data/site";
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "sq", setLang: () => {} });
export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("sq");
  useEffect(() => { const s = localStorage.getItem("lang"); if (s === "en" || s === "sq") setLang(s); }, []);
  useEffect(() => { document.documentElement.lang = lang; localStorage.setItem("lang", lang); }, [lang]);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}
export const useLang = () => { const { lang, setLang } = useContext(Ctx); return { lang, setLang, t: dict[lang] }; };
