"use client";
import Image from "next/image";
import { ArrowUp, MessageCircle } from "lucide-react";
import { useLang } from "./Lang";
import { site, wa } from "@/data/site";
export default function Footer() {
  const { t } = useLang();
  return (
    <>
      <footer className="bg-graphite pb-10 pt-20 text-white/70">
        <div className="wrap grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div><div className="flex items-center gap-3 text-white"><span className="grid size-11 place-items-center rounded-full bg-white"><Image src="/images/logo.png" alt="" width={30} height={32} /></span><span className="font-display text-2xl">{site.name}</span></div><p className="mt-4 max-w-sm">{t.foot.desc}</p></div>
          <ul className="space-y-2">{(["projects", "about", "process", "contact"] as const).map((k) => <li key={k}><a className="hover:text-white" href={`#${k}`}>{t.nav[k]}</a></li>)}</ul>
          <ul className="space-y-2"><li><a className="hover:text-white" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li><li>{site.address}</li><li><a className="hover:text-white" href={site.facebook} target="_blank" rel="noopener">Facebook</a></li></ul>
        </div>
        <div className="wrap mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm">
          <p>© {new Date().getFullYear()} {site.name}. {t.foot.rights}</p>
          <a href="#home" className="inline-flex items-center gap-2 hover:text-white"><ArrowUp size={16} />{t.foot.top}</a>
        </div>
      </footer>
      <a href={wa(t.wa)} target="_blank" rel="noopener" aria-label={t.nav.cta} className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:scale-105"><MessageCircle /></a>
    </>
  );
}
