"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "./Lang";
import { properties, wa } from "@/data/site";
export default function Projects() {
  const { t, lang } = useLang(); const [type, setType] = useState("all"); const [deal, setDeal] = useState("all");
  useEffect(() => {
    const p = new URLSearchParams(location.search); setType(p.get("type") ?? "all"); setDeal(p.get("deal") ?? "all");
    const h = (e: Event) => { const d = (e as CustomEvent<{ type: string; deal: string }>).detail; setType(d.type); setDeal(d.deal); };
    addEventListener("filters", h); return () => removeEventListener("filters", h);
  }, []);
  useEffect(() => { const p = new URLSearchParams(); if (type !== "all") p.set("type", type); if (deal !== "all") p.set("deal", deal); history.replaceState(null, "", `${p.size ? "?" + p : location.pathname}${location.hash}`); }, [type, deal]);
  const list = useMemo(() => properties.filter((p) => (type === "all" || p.type === type) && (deal === "all" || p.deal === deal)), [type, deal]);
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm transition ${on ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`;
  const Group = ({ v, set, opts }: { v: string; set: (s: string) => void; opts: string[] }) => <div className="flex flex-wrap gap-2" role="group">{opts.map((o) => <button key={o} aria-pressed={v === o} className={chip(v === o)} onClick={() => set(o)}>{t.f[o as keyof typeof t.f]}</button>)}</div>;
  return (
    <section id="projects" className="wrap py-24 md:py-32">
      <div className="grid gap-8 md:grid-cols-2 md:items-end">
        <div><h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.05]">{t.pr.title}</h2><p className="mt-4 max-w-md text-muted">{t.pr.sub}</p></div>
        <div className="flex flex-col gap-3 md:items-end"><Group v={type} set={setType} opts={["all", "apartment", "commercial"]} /><Group v={deal} set={setDeal} opts={["all", "rent", "sale"]} /></div>
      </div>
      <div className="mt-10 flex items-center justify-between border-t border-line pt-5 text-sm text-muted" aria-live="polite">
        <span>{list.length} {t.pr.found}</span>
        {(type !== "all" || deal !== "all") && <button className="u-link text-ink" onClick={() => { setType("all"); setDeal("all"); }}>{t.pr.clear}</button>}
      </div>
      {list.length === 0 ? <p className="mt-10 rounded-3xl bg-stone p-10 text-center text-lg">{t.pr.empty}</p> :
      <div className="mt-8 grid gap-6 md:grid-cols-6">
        {list.map((p, i) => (
          <article key={p.id} className={`card group relative overflow-hidden rounded-[28px] bg-graphite text-white ${i === 0 ? "md:col-span-4 md:row-span-2" : i === 1 ? "md:col-span-2 md:row-span-2" : "md:col-span-3"}`}>
            <div className={`relative ${i < 2 ? "aspect-[4/5] md:aspect-auto md:h-full md:min-h-[560px]" : "aspect-[4/3]"}`}>
              <Image src={p.image} alt={p.alt} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover transition duration-[1200ms] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/10 to-transparent" />
              <span className="glass absolute left-5 top-5 rounded-full px-3 py-1.5 text-xs">{t.f[p.type]} / {t.f[p.deal]}</span>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-xs text-white/60">{t.pr.sample}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">{p.title[lang]}</h3>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm text-white/75">Prishtinë · {t.pr.price}</span>
                  <a href={wa(`${t.wa} — ${p.title[lang]}`)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-brand hover:text-white">{t.pr.ask}<ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>}
    </section>
  );
}
