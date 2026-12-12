"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "./Lang";
import { site, wa } from "@/data/site";
export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(scrollY > 40);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  const links: [string, string][] = [
    ["#projects", t.nav.projects],
    ["#about", t.nav.about],
    ["#process", t.nav.process],
    ["#contact", t.nav.contact],
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid || open ? "glass-nav py-3" : "py-6"}`}
    >
      <nav
        className="wrap flex items-center justify-between gap-4"
        aria-label="Main"
      >
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2 text-white sm:gap-3"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white sm:size-11">
            <Image
              src="/images/logo.png"
              alt=""
              width={30}
              height={32}
              priority
              className="w-6 sm:w-[30px]"
            />
          </span>
          <span className="truncate whitespace-nowrap font-display text-[17px] leading-none sm:text-xl">
            {site.name}
          </span>
        </a>
        <ul className="hidden items-center gap-8 text-[15px] text-white/80 lg:flex">
          {links.map(([h, l]) => (
            <li key={h}>
              <a className="u-link hover:text-white" href={h}>
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            onClick={() => setLang(lang === "sq" ? "en" : "sq")}
            className="rounded-full border border-white/30 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10"
            aria-label={lang === "sq" ? "Switch to English" : "Kalo në shqip"}
          >
            {lang === "sq" ? "EN" : "SQ"}
          </button>
          <a
            href={wa(t.wa)}
            target="_blank"
            rel="noopener"
            className="btn hidden sm:inline-flex"
          >
            {t.nav.cta}
          </a>
          <button
            className="p-2 text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mnav"
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul
          id="mnav"
          className="wrap flex flex-col gap-5 pb-6 pt-8 font-display text-3xl text-white lg:hidden"
        >
          {links.map(([h, l]) => (
            <li key={h}>
              <a href={h} onClick={() => setOpen(false)}>
                {l}
              </a>
            </li>
          ))}
          <li>
            <a href={wa(t.wa)} className="btn mt-2 font-sans text-base">
              {t.nav.cta}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
