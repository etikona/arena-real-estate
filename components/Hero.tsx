"use client";
import Image from "next/image";
import { useState } from "react";
import { Phone, Search } from "lucide-react";
import { useLang } from "./Lang";
import { site } from "@/data/site";
export default function Hero() {
  const { t } = useLang(); const [type, setType] = useState("all"); const [deal, setDeal] = useState("all");
  const go = (e: React.FormEvent) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("filters", { detail: { type, deal } })); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); };
  const sel = "w-full appearance-none rounded-xl bg-white/10 px-4 py-3 text-white outline-none [&>option]:text-ink";
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden bg-graphite pb-16 pt-32 text-white">
      <div className="hero-parallax absolute inset-0"><Image src="/images/city.jpg" alt="Aerial view of central Pristina" fill priority sizes="100vw" className="hero-img object-cover" /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/55 to-graphite/25" />
      <svg className="roof pointer-events-none absolute -right-10 top-24 hidden w-[42vw] max-w-[620px] md:block" viewBox="0 0 600 420" fill="none" aria-hidden><path d="M20 400 L300 120 L420 240 L420 20 M470 20 L470 290 L580 400" stroke="#f0343d" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <div className="wrap relative grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p data-hero className="mb-6 text-base text-white/75">{t.hero.kicker}</p>
          <h1 data-hero className="font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[1.02] tracking-[-0.02em]">{t.hero.title}</h1>
          <p data-hero className="mt-6 max-w-xl text-lg text-white/80">{t.hero.sub}</p>
          <div data-hero className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn">{t.hero.cta1}</a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn-line"><Phone size={16} />{t.hero.cta2} {site.phone}</a>
          </div>
        </div>
        <form data-hero onSubmit={go} className="glass rounded-3xl p-6" aria-label={t.hero.search}>
          <p className="font-display text-2xl">{t.hero.search}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <label className="text-sm text-white/70">{t.f.type}<select className={`${sel} mt-1.5`} value={type} onChange={(e) => setType(e.target.value)}><option value="all">{t.f.all}</option><option value="apartment">{t.f.apartment}</option><option value="commercial">{t.f.commercial}</option></select></label>
            <label className="text-sm text-white/70">{t.f.deal}<select className={`${sel} mt-1.5`} value={deal} onChange={(e) => setDeal(e.target.value)}><option value="all">{t.f.all}</option><option value="rent">{t.f.rent}</option><option value="sale">{t.f.sale}</option></select></label>
          </div>
          <button className="btn mt-4 w-full justify-center"><Search size={16} />{t.hero.go}</button>
        </form>
      </div>
    </section>
  );
}
