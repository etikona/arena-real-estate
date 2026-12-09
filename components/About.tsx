"use client";
import Image from "next/image";
import { Check } from "lucide-react";
import { useLang } from "./Lang";
export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="bg-stone py-24 md:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:items-center">
        <div className="relative h-[460px] md:h-[600px]">
          <div className="absolute left-0 top-0 h-[78%] w-[68%] overflow-hidden rounded-[28px]"><Image src="/images/building-1.jpg" alt="Residential building on a tree-lined pedestrian street in Pristina" fill sizes="(min-width:1024px) 34vw, 70vw" className="object-cover" /></div>
          <div className="absolute bottom-0 right-0 h-[58%] w-[52%] overflow-hidden rounded-[28px] border-8 border-stone"><Image src="/images/building-2.jpg" alt="Apartment blocks in Pristina" fill sizes="(min-width:1024px) 26vw, 55vw" className="object-cover" /></div>
        </div>
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.08]">{t.about.title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.about.body}</p>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">{t.about.points.map((x) => <li key={x} className="flex gap-3 border-t border-line pt-4"><Check className="mt-0.5 shrink-0 text-brand" size={18} />{x}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
