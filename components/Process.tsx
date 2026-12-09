"use client";
import Image from "next/image";
import { useLang } from "./Lang";
export default function Process() {
  const { t } = useLang();
  return (
    <section id="process" className="relative overflow-hidden bg-graphite py-24 text-white md:py-32">
      <Image src="/images/street.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20" />
      <div className="wrap relative">
        <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)]">{t.steps.title}</h2>
        <ol className="mt-14 grid gap-6 md:grid-cols-4">
          {t.steps.items.map(([h, d], i) => <li key={h} className="glass rounded-3xl p-7"><span className="font-display text-5xl text-brand">{i + 1}</span><h3 className="mt-6 text-lg font-semibold">{h}</h3><p className="mt-2 text-white/70">{d}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
