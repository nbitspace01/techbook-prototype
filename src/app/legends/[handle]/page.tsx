"use client";

// The Legend's Showcase: their public page listing every offering (was the creator storefront).
import { useState } from "react";
import { useParams } from "next/navigation";
import { Video, Phone, Radio, Presentation, GraduationCap, Quote } from "lucide-react";
import { SiteShell } from "@/components/site";
import { Button, Chip, Portrait } from "@/components/ui";
import { DIALOGUES, LIVE_SESSIONS, MASTERCLASSES, PROGRAMMES, inr, mentorOf } from "@/lib/data";

export default function Showcase() {
  const { handle } = useParams<{ handle: string }>();
  const m = mentorOf(handle) ?? mentorOf("arjun-menon");
  const [f, setF] = useState("All");
  const [more, setMore] = useState(false);
  const offerings = [
    ...PROGRAMMES.filter((p) => p.mentor === m.handle && p.status === "Published").map((p) => ({ kind: "Programmes", icon: GraduationCap, title: p.title.join(" "), meta: `${p.months} months · cohort of ${p.cohort}`, price: inr(p.price), was: p.was ? inr(p.was) : undefined, cta: "Apply", href: `/programmes/${p.slug}` })),
    ...DIALOGUES.map((d) => ({ kind: "Dialogues", icon: d.kind === "Video call" ? Video : Phone, title: d.title, meta: `${d.kind} · ${d.mins} min`, price: d.price ? inr(d.price) : "Free", was: undefined, cta: "Pick a time", href: "/enrol/modern-cataract-practice" })),
    ...LIVE_SESSIONS.slice(0, 2).map((l) => ({ kind: "Live Sessions", icon: Radio, title: l.title, meta: `Next: ${l.next}`, price: inr(12000), was: undefined, cta: "Join", href: "/enrol/modern-cataract-practice" })),
    ...MASTERCLASSES.filter((c) => c.tab === "Upcoming").map((c) => ({ kind: "Masterclasses", icon: Presentation, title: c.title, meta: `${c.date.d} ${c.date.m} · ${c.time}`, price: "Free", was: undefined, cta: "Register", href: "/enrol/modern-cataract-practice" })),
  ];
  const kinds = ["All", "Programmes", "Dialogues", "Live Sessions", "Masterclasses"];
  const list = offerings.filter((o) => f === "All" || o.kind === f);
  return (
    <SiteShell>
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-[360px_1fr]">
        <aside className="md:sticky md:top-24 md:self-start">
          <div className="overflow-hidden rounded-[18px] border border-line-strong bg-card">
            <Portrait name={m.name} tone={m.tone} className="aspect-square" big />
            <div className="p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-hover">{m.specialty}</p>
              <h1 className="mt-2 font-serif text-[30px] leading-tight text-white">{m.name}</h1>
              <p className="text-sm text-soft">{m.title} · {m.city}</p>
              <p className={`mt-4 text-sm leading-relaxed text-soft ${more ? "" : "line-clamp-2"}`}>{m.bio} Over {m.years} years in practice and {m.fellows} fellows mentored across India and abroad.</p>
              <button onClick={() => setMore(!more)} className="mt-1 text-sm font-semibold text-accent-hover">{more ? "Show less" : "Read more"}</button>
              <Button href={`/legends/${m.handle}/login`} variant="outline" className="mt-5 w-full">Fellow log in</Button>
            </div>
          </div>
          <div className="mt-4 rounded-[18px] border border-line bg-card p-6">
            <Quote size={20} className="text-accent" />
            <p className="mt-3 font-serif text-lg italic text-white">“He doesn&apos;t teach you techniques. He teaches you how to decide.”</p>
            <p className="mt-3 text-[12px] text-muted">Dr. Ananya Bose · Cohort 6</p>
          </div>
        </aside>
        <section>
          <h2 className="font-display text-[44px] uppercase leading-none text-white">Work with <span className="text-accent">{m.name.replace("Dr. ", "")}</span></h2>
          <div className="mt-7 flex flex-wrap gap-2">
            {kinds.map((k) => <Chip key={k} active={f === k} onClick={() => setF(k)}>{k}</Chip>)}
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {list.map((o) => (
              <div key={o.kind + o.title} className="flex flex-col rounded-xl border border-line-strong bg-card p-6">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                  <o.icon size={14} className="text-accent" /> {o.kind}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{o.title}</h3>
                <p className="mt-1 text-sm text-soft">{o.meta}</p>
                <div className="mt-auto flex items-end justify-between pt-6">
                  <div>
                    <p className="font-display text-2xl text-white">{o.price}</p>
                    {o.was && <p className="text-[12px] text-muted line-through">Was {o.was}</p>}
                  </div>
                  <Button href={o.href} size="sm">{o.cta}</Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
