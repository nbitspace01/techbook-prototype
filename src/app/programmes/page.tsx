"use client";

import { useState } from "react";
import { SiteShell } from "@/components/site";
import { ProgrammeCard } from "@/components/programme-card";
import { SPEC_ICON } from "@/components/spec-icons";
import { Chip } from "@/components/ui";
import { MENTORS, PROGRAMMES, SPECIALTIES } from "@/lib/data";

export default function ProgrammesPage() {
  const [spec, setSpec] = useState("All");
  const [dur, setDur] = useState("Any duration");
  const list = PROGRAMMES.filter(
    (p) =>
      p.status === "Published" &&
      (spec === "All" || p.specialty === spec) &&
      (dur === "Any duration" || (dur === "Up to 8 months" ? p.months <= 8 : p.months > 8)),
  );
  return (
    <SiteShell>
      <section className="hero-glow px-6 pb-10 pt-20 text-center">
        <h1 className="font-display text-[64px] uppercase leading-none text-white md:text-[84px]">
          All <span className="text-accent">Programmes</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] text-soft">
          Cohort-based mentorship for practising doctors. Months-long journeys built on real cases, with one Master at the front of the room.
        </p>
        <div className="mx-auto mt-10 flex max-w-xl justify-center gap-16">
          {[
            [String(PROGRAMMES.filter((p) => p.status === "Published").length), "Programmes"],
            [String(MENTORS.length), "Masters"],
            ["Cohort", "Format"],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="font-display text-[40px] leading-none text-white">{v}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-wrap justify-center gap-3">
          {["Any duration", "Up to 8 months", "9 – 12 months"].map((d) => (
            <Chip key={d} active={dur === d} onClick={() => setDur(d)}>{d}</Chip>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {["All", ...SPECIALTIES].map((s) => (
            <Chip key={s} active={spec === s} onClick={() => setSpec(s)} icon={SPEC_ICON[s]}>{s}</Chip>
          ))}
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <ProgrammeCard key={p.slug} p={p} />
          ))}
        </div>
        {list.length === 0 && <p className="py-20 text-center text-soft">No programmes match these filters yet.</p>}
      </div>
    </SiteShell>
  );
}
