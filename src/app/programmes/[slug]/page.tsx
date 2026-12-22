"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, Clock, Users, CalendarDays } from "lucide-react";
import { SiteShell } from "@/components/site";
import { KIND_ICON } from "@/components/spec-icons";
import { Button, Eyebrow, Portrait } from "@/components/ui";
import { inr, mentorOf, programme } from "@/lib/data";

export default function ProgrammeDetail() {
  const { slug } = useParams<{ slug: string }>();
  const p = programme(slug);
  if (!p) return <SiteShell><p className="py-32 text-center text-soft">Programme not found.</p></SiteShell>;
  const m = mentorOf(p.mentor);
  return (
    <SiteShell>
      <section className="hero-glow">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-16 md:grid-cols-[1fr_420px]">
          <div>
            <Eyebrow>{p.specialty} · Legacy Transfer Programme</Eyebrow>
            <h1 className="mt-4 font-serif text-[52px] leading-[1.05] text-white">{p.title[0]} {p.title[1]}</h1>
            <p className="mt-3 text-lg text-soft">with <Link href={`/legends/${m.handle}`} className="text-white underline decoration-accent underline-offset-4">{m.name}</Link></p>
            <p className="mt-6 max-w-xl text-soft">{p.summary}</p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-soft">
              <span className="flex items-center gap-2"><CalendarDays size={16} className="text-accent" /> {p.months} months</span>
              <span className="flex items-center gap-2"><Users size={16} className="text-accent" /> Cohort of {p.cohort}</span>
              <span className="flex items-center gap-2"><Clock size={16} className="text-accent" /> {p.seatsLeft} seats left</span>
            </div>
            <div className="mt-9 flex gap-3">
              <Button href={`/enrol/${p.slug}`} size="lg">Apply Now</Button>
              <Button href={`/legends/${m.handle}`} variant="dark" size="lg">Book a Dialogue</Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-[18px] border border-line-strong">
            <Portrait name={m.name} tone={m.tone} className="aspect-[4/5]" big />
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-12 md:grid-cols-[1fr_340px]">
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-extrabold text-white">What you will develop</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.outcomes.map((o) => (
                <div key={o} className="flex gap-3 rounded-xl border border-line bg-card p-4 text-sm text-soft">
                  <Check size={18} className="shrink-0 text-accent" /> {o}
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-extrabold text-white">The Journey</h2>
            <div className="mt-6 divide-y divide-line rounded-xl border border-line bg-card">
              {p.curriculum.map((s, i) => (
                <div key={s.section} className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-hover">Module {i + 1}</p>
                  <p className="mt-1 font-semibold text-white">{s.section}</p>
                  <ul className="mt-3 space-y-2">
                    {s.lessons.map((l) => {
                      const I = KIND_ICON[l.kind];
                      return (
                        <li key={l.title} className="flex items-center justify-between text-sm text-soft">
                          <span className="flex items-center gap-2.5"><I size={15} className="text-muted" /> {l.title}</span>
                          <span className="text-[12px] text-muted">{l.kind} · {l.mins} min</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-extrabold text-white">Who this is for</h2>
            <ul className="mt-5 space-y-2">
              {p.requirements.map((r) => (
                <li key={r} className="flex gap-3 text-soft"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /> {r}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-xl border border-line bg-card p-7">
            <p className="font-serif text-xl italic text-white">“The Dialogue made it clear in twenty minutes what I needed to change. Six months later, my referrals have doubled.”</p>
            <p className="mt-4 text-sm text-muted">Dr. Rohan Pillai · Cohort 5</p>
          </section>
        </div>
        <aside>
          <div className="sticky top-24 rounded-xl border border-line-strong bg-card p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Programme Fee</p>
            <p className="mt-2 font-display text-[40px] leading-none text-white">{inr(p.price)}</p>
            {p.was && <p className="mt-1 text-sm text-muted line-through">was {inr(p.was)}</p>}
            <p className="mt-2 text-sm text-soft">or monthly instalments available</p>
            <Button href={`/enrol/${p.slug}`} className="mt-6 w-full" size="lg">Apply Now</Button>
            <Button href="/login" variant="outline" className="mt-3 w-full">Speak To Concierge</Button>
            <p className="mt-5 text-center text-[12px] text-muted">Only {p.seatsLeft} of {p.cohort} seats left in this cohort</p>
          </div>
        </aside>
      </div>
    </SiteShell>
  );
}
