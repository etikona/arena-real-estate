"use client";
import { useState } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useLang } from "./Lang";
import { site, wa } from "@/data/site";
export default function Contact() {
  const { t } = useLang(); const [st, setSt] = useState<"idle" | "err" | "ok">("idle");
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const d = new FormData(e.currentTarget);
    if (d.get("company")) return; // honeypot
    const name = String(d.get("name") ?? "").trim(), phone = String(d.get("phone") ?? "").trim();
    if (name.length < 2 || !/^[+\d\s()-]{6,}$/.test(phone)) return setSt("err");
    window.open(wa(`${t.wa}\n${t.c.name}: ${name}\n${t.c.phone}: ${phone}\n${t.c.interest}: ${d.get("interest")}\n${d.get("msg") ?? ""}`), "_blank", "noopener"); setSt("ok");
  };
  const inp = "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-ink";
  return (
    <section id="contact" className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.05]">{t.c.title}</h2>
        <p className="mt-4 text-muted">{t.c.sub}</p>
        <ul className="mt-10 space-y-5 text-lg">
          <li><a className="flex gap-3 hover:text-brand" href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone className="text-brand" />{site.phone}</a></li>
          <li><a className="flex gap-3 hover:text-brand" href={wa(t.wa)} target="_blank" rel="noopener"><MessageCircle className="text-brand" />WhatsApp</a></li>
          <li className="flex gap-3"><MapPin className="shrink-0 text-brand" />{site.address}</li>
          {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
        </ul>
        <iframe title={t.c.visit} src={site.map} loading="lazy" className="mt-10 h-64 w-full rounded-3xl border-0 grayscale" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <form onSubmit={submit} noValidate className="h-fit rounded-[28px] bg-stone p-7 md:p-10">
        <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium">{t.c.name}<input name="name" required autoComplete="name" className={inp} /></label>
          <label className="text-sm font-medium">{t.c.phone}<input name="phone" type="tel" required autoComplete="tel" className={inp} /></label>
        </div>
        <label className="mt-5 block text-sm font-medium">{t.c.interest}<select name="interest" className={inp}>{(["apartment", "commercial", "rent", "sale"] as const).map((k) => <option key={k}>{t.f[k]}</option>)}</select></label>
        <label className="mt-5 block text-sm font-medium">{t.c.msg}<textarea name="msg" rows={4} className={inp} /></label>
        <button className="btn mt-6 w-full justify-center py-4">{t.c.send}</button>
        <p role="status" className={`mt-4 text-sm ${st === "err" ? "text-brand-dark" : "text-muted"}`}>{st === "err" ? t.c.err : st === "ok" ? t.c.ok : t.c.note}</p>
      </form>
    </section>
  );
}
