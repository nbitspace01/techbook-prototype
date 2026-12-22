"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Minus, Info, MapPin } from "lucide-react";
import { SiteShell } from "@/components/site";
import { SPEC_ICON } from "@/components/spec-icons";
import { ProgrammeCard } from "@/components/programme-card";
import { Avatar, Button, Chip, Eyebrow, LineArt, Portrait, cx, inputCls } from "@/components/ui";
import { FAQS, MENTORS, PROGRAMMES, SPECIALTIES, inr, mentorOf } from "@/lib/data";

const LINES = ["To earn your place in the top 1%", "To become the doctor other doctors refer to", "To build the practice others benchmark"];

export default function Home() {
  // Arriving from another page with a section in the address (e.g. /#the-way-in): jump to it
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    return () => clearTimeout(t);
  }, []);
  return (
    <SiteShell>
      <Hero />
      <Pillars />
      <Programmes />
      <Outlook />
      <ReadyCta />
      <WayIn />
      <Featured />
      <Possible />
      <Faq />
    </SiteShell>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % LINES.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative overflow-hidden">
      <HeroIris />
      <div className="relative flex min-h-[620px] flex-col items-center justify-center px-6 pb-14 pt-24 text-center">
        <h1 className="font-display text-[64px] leading-none text-white md:text-[84px]">
          Become <span className="text-accent">Legendary</span>
        </h1>
        <p className="mt-2 font-display text-[30px] uppercase tracking-wide text-white md:text-[40px]">Learn from the Legends</p>
        <p key={i} className="mt-4 h-6 text-[17px] text-soft">{LINES[i]}</p>
        <Button href="#programmes" size="lg" className="mt-8">Begin Your Journey</Button>
        <div className="mt-14 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {MENTORS.map((m) => (
            <span key={m.handle} className="flex items-center gap-2 text-[13px] text-soft">
              <Avatar name={m.name} tone={m.tone} size={28} />
              {m.name} <span className="text-muted">· {m.specialty}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const r2 = (n: number) => Math.round(n * 100) / 100;
const HERO_LINES = [...Array(120)].map((_, i) => {
  const a = (i / 120) * Math.PI * 2;
  const long = i % 6 === 0;
  return { x1: r2(500 + Math.cos(a) * 150), y1: r2(500 + Math.sin(a) * 150), x2: r2(500 + Math.cos(a) * (long ? 430 : 360)), y2: r2(500 + Math.sin(a) * (long ? 430 : 360)), hot: i % 15 === 0 };
});

/** Large, slowly turning iris drawn in fine lines behind the headline */
function HeroIris() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div className="absolute h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px]" />
      <svg viewBox="0 0 1000 1000" className="h-[900px] w-[900px] max-w-none animate-[spin_160s_linear_infinite] opacity-70" aria-hidden>
        <circle cx="500" cy="500" r="470" fill="none" stroke="#ffffff" strokeOpacity="0.05" />
        <circle cx="500" cy="500" r="430" fill="none" stroke="#ffffff" strokeOpacity="0.08" />
        {HERO_LINES.map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke={l.hot ? "#b75a44" : "#ffffff"} strokeOpacity={l.hot ? 0.8 : 0.1} strokeWidth="1" />
        ))}
        <circle cx="500" cy="500" r="150" fill="none" stroke="#b75a44" strokeOpacity="0.6" strokeWidth="1.2" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-black" />
    </div>
  );
}

const PILLARS = [
  { t: "Exclusive Access,", a: "To the Legends.", b: "The first institution created to give practising doctors direct access to the Legends who shaped their field." },
  { t: "Not Minutes,", a: "Months with a Legend.", b: "The Legend comes to know your practice. Each encounter builds on the last, returning to the decisions you face in your clinic." },
  { t: "Every Session,", a: "Live.", b: "Every session is with the Legend, live. Bring your questions, discuss cases and hear their thinking in the moment." },
  { t: "Stay,", a: "in Practice.", b: "The journey runs alongside your clinic. You keep caring for patients and building your practice as you learn." },
  { t: "Your Clinic, Your Patients,", a: "The Legendary Way.", b: "What you develop with a Legend returns to the cases you see and the patients in your care." },
];

function Pillars() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 py-16">
      <p className="mb-10 text-center font-serif text-[28px] text-white">Making of a Legend</p>
      <div className="grid gap-4 md:grid-cols-6">
        {PILLARS.map((p, k) => (
          <div key={k} className={cx("rounded-xl border border-line bg-card p-7", k < 3 ? "md:col-span-2" : "md:col-span-3")}>
            <div className="mb-6 h-28">
              <LineArt variant={k % 4} />
            </div>
            <div className="mb-5 h-px bg-line" />
            <h3 className="text-[17px] font-semibold text-white">{p.t}</h3>
            <p className="text-[17px] font-semibold text-accent-hover">{p.a}</p>
            <p className="mt-8 text-[14px] leading-relaxed text-soft">{p.b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Programmes() {
  const [f, setF] = useState("All");
  const ref = useRef<HTMLDivElement>(null);
  const list = PROGRAMMES.filter((p) => p.status === "Published" && (f === "All" || p.specialty === f));
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  return (
    <section id="programmes" className="scroll-mt-24 py-16">
      <div className="mx-auto max-w-[1100px] px-6 text-center">
        <h2 className="text-[34px] font-extrabold tracking-tight text-white">Legacy Transfer Programmes</h2>
        <p className="mx-auto mt-5 max-w-3xl text-[17px] leading-relaxed text-soft">
          Each programme is a methodical, months-long hybrid journey with a Legend, built around the high-stakes realities of the specialty and your practice. Every engagement returns to practice; every return deepens the next.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {["All", ...SPECIALTIES].map((s) => (
            <Chip key={s} active={f === s} onClick={() => setF(s)} icon={SPEC_ICON[s]}>{s}</Chip>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-6 flex max-w-[1280px] justify-end gap-2 px-6">
        <button onClick={() => scroll(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-card-2 text-white"><ChevronLeft size={18} /></button>
        <button onClick={() => scroll(1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black"><ChevronRight size={18} /></button>
      </div>
      <div ref={ref} className="no-scrollbar mx-auto mt-5 flex max-w-[1280px] snap-x gap-5 overflow-x-auto px-6">
        {list.map((p) => (
          <div key={p.slug} className="w-[300px] shrink-0 snap-start">
            <ProgrammeCard p={p} />
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center gap-3">
        <Button href="/programmes">Explore Programmes</Button>
        <Button href="/legends" variant="dark">Explore Legends</Button>
      </div>
    </section>
  );
}

function Outlook() {
  const [spec, setSpec] = useState("");
  const [loc, setLoc] = useState("");
  const [radius, setRadius] = useState(7);
  const [opd, setOpd] = useState(3000);
  const [fee, setFee] = useState(800);
  const [proc, setProc] = useState(250);
  const [pfee, setPfee] = useState(45000);
  const [done, setDone] = useState(false);
  const ready = spec && loc;
  const revenue = opd * fee + proc * pfee;
  const reach = Math.round(Math.PI * radius * radius * 2900);
  const Stepper = ({ v, set, step, prefix }: { v: number; set: (n: number) => void; step: number; prefix?: string }) => (
    <div className="flex items-center gap-2">
      <button onClick={() => set(Math.max(0, v - step))} className="flex h-8 w-8 items-center justify-center rounded-md bg-card-3 text-white"><Minus size={14} /></button>
      <span className="min-w-[90px] rounded-md bg-black px-3 py-1.5 text-center text-sm text-white">{prefix}{v.toLocaleString("en-IN")}</span>
      <button onClick={() => set(v + step)} className="flex h-8 w-8 items-center justify-center rounded-md bg-card-3 text-white"><Plus size={14} /></button>
    </div>
  );
  return (
    <section id="outlook" className="mx-auto max-w-[1100px] scroll-mt-24 px-6 py-16">
      <h2 className="text-[34px] font-extrabold tracking-tight text-white">Visualise your future practice</h2>
      <p className="mt-2 text-soft">Enter your sub-specialty ambition. See it take shape across your practice, patients and region.</p>
      <div className="mt-8 grid overflow-hidden rounded-[18px] border border-line bg-card md:grid-cols-[380px_1fr]">
        <div className="space-y-5 border-r border-line bg-card-2/50 p-6">
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-white">Specialisation <Info size={13} className="text-muted" /></span>
            <select value={spec} onChange={(e) => setSpec(e.target.value)} className={inputCls}>
              <option value="">Select a specialisation</option>
              {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-white">Practice Location <Info size={13} className="text-muted" /></span>
            <div className="relative">
              <input value={loc} onChange={(e) => setLoc(e.target.value)} placeholder="e.g. 682016 or Kochi" className={inputCls} />
              <MapPin size={15} className="absolute right-3 top-3 text-muted" />
            </div>
          </label>
          <div>
            <div className="mb-2 flex items-center justify-between text-[13px] font-semibold text-white">
              Service Radius <span className="rounded-md bg-black px-2 py-1 text-xs">{radius} Km</span>
            </div>
            <input type="range" min={2} max={40} value={radius} onChange={(e) => setRadius(+e.target.value)} className="w-full accent-[#00c0e8]" />
            <p className="mt-1 text-[12px] text-muted">Covers about {Math.round(Math.PI * radius * radius)} square kilometres</p>
          </div>
          {[
            { l: "Annual Outpatients", v: opd, s: setOpd, st: 250 },
            { l: "Average Consultation Fee", v: fee, s: setFee, st: 100, p: "₹" },
            { l: "Annual Procedures", v: proc, s: setProc, st: 25 },
            { l: "Average Procedure Fee", v: pfee, s: setPfee, st: 5000, p: "₹" },
          ].map((r) => (
            <div key={r.l} className="flex items-center justify-between gap-3">
              <span className="text-[13px] font-semibold text-white">{r.l}</span>
              <Stepper v={r.v} set={r.s} step={r.st} prefix={r.p} />
            </div>
          ))}
          <Button className="w-full" onClick={() => ready && setDone(true)}>Generate Your Outlook</Button>
          {!ready && <p className="text-center text-[12px] text-muted">Set a specialisation and a location to begin.</p>}
        </div>
        <div className="relative flex min-h-[460px] flex-col items-center justify-center p-10 text-center">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
          <div className="orb relative h-28 w-28 rounded-full" />
          {done ? (
            <div className="relative mt-10 grid w-full max-w-lg grid-cols-3 gap-3">
              {[
                ["Population reach", reach.toLocaleString("en-IN")],
                ["Annual revenue", inr(revenue)],
                ["Patients in care", (opd + proc).toLocaleString("en-IN")],
              ].map(([l, v]) => (
                <div key={l} className="rounded-xl border border-line bg-black/60 p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">{l}</p>
                  <p className="mt-2 font-display text-xl text-white">{v}</p>
                </div>
              ))}
              <p className="col-span-3 mt-3 text-sm text-soft">{spec} practice in {loc}, serving a {radius} km radius.</p>
            </div>
          ) : (
            <>
              <h3 className="relative mt-10 text-2xl font-bold text-white">Your Future Takes Shape Here</h3>
              <p className="relative mt-2 max-w-sm text-sm text-soft">Choose your specialisation, set your practice location and numbers to map your patient reach and clinical impact.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function ReadyCta() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 py-10">
      <div className="hero-glow rounded-[18px] border border-line bg-card px-8 py-14 text-center">
        <h2 className="text-[30px] font-extrabold text-white">Ready to redefine your clinical future?</h2>
        <p className="mx-auto mt-3 max-w-xl text-soft">Take the next step with a Programme designed to elevate your expertise, expand your impact and shape the future of your practice.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/login">Speak To Concierge</Button>
          <Button href="/programmes" variant="dark">Explore Programmes</Button>
        </div>
      </div>
    </section>
  );
}

function WayIn() {
  const steps = [
    { k: "Apply", t: "The Pursuit Starts Here.", b: "Share your clinical background and what draws you to the programme. Schedule your Dialogue with the Legend." },
    { k: "Dialogue", t: "Where the Fit Becomes Clear.", b: "Discuss your goals directly with the Legend, understand the expectations and see whether it is right for you." },
    { k: "Journey", t: "The Making Begins.", b: "From here, the programme's structured journey unfolds, guided throughout by the Legend." },
  ];
  return (
    <section id="the-way-in" className="mx-auto max-w-[1100px] scroll-mt-24 px-6 py-16 text-center">
      <Eyebrow>The Way In</Eyebrow>
      <h2 className="mt-3 text-[34px] font-extrabold text-white">Your Path into Legends of Medicine</h2>
      <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.k} className="relative overflow-hidden rounded-xl border border-line-strong" style={{ background: `linear-gradient(170deg, ${MENTORS[i + 1].tone} 0%, #0b0b0b 70%)` }}>
            <div className="flex items-center justify-between p-5">
              <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-white">{s.k}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">{i + 1}</span>
            </div>
            <div className="px-6 pb-8 pt-10 text-center">
              <h3 className="text-[22px] font-bold leading-tight text-white">{s.t}</h3>
              <p className="mt-3 text-[14px] text-soft">{s.b}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  const p = PROGRAMMES[0];
  const m = mentorOf(p.mentor);
  return (
    <section className="mx-auto max-w-[1100px] px-6 py-16">
      <h2 className="mb-8 text-center text-[30px] font-extrabold text-white">Now, the Legends are closer than they appear</h2>
      <div className="relative grid overflow-hidden rounded-[18px] border border-line md:grid-cols-2">
        <Portrait name={m.name} tone={m.tone} className="min-h-[340px]" big />
        <div className="flex flex-col justify-center bg-card p-10">
          <span className="w-fit rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black">Featured Programme</span>
          <h3 className="mt-5 font-serif text-[36px] leading-tight text-white">{p.title.join(" ")}</h3>
          <p className="mt-2 text-soft">with {m.name}</p>
          <p className="mt-5 text-sm text-soft">{p.summary}</p>
          <div className="mt-7 flex gap-3">
            <Button href={`/programmes/${p.slug}`}>View Programme</Button>
            <Button href={`/enrol/${p.slug}`} variant="outline">Apply</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Possible() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 py-16">
      <h2 className="mb-10 text-center text-[30px] font-extrabold text-white">What Becomes Possible</h2>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <Eyebrow>The Recognition</Eyebrow>
          <h3 className="mt-3 font-serif text-[40px] text-white">Among the Few</h3>
          <p className="mt-4 text-soft">Take your place among a select group of doctors from around the world and carry the depth of judgement and clinical standards of a Legend into your own practice.</p>
          <div className="mt-7 flex gap-3">
            <Button href="/programmes">Explore Programmes</Button>
            <Button href="/login" variant="dark">Log in to See Your Name</Button>
          </div>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-[#2a2117] via-[#16120d] to-[#0b0b0b] p-1.5 shadow-2xl">
          <div className="rounded-lg border border-[#b8915a]/40 p-10 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a46b]">Legends of Medicine</p>
            <p className="mt-8 font-script text-[54px] leading-none text-white">Dr. Your Name</p>
            <div className="mx-auto mt-4 h-px w-40 bg-[#c9a46b]/50" />
            <p className="mt-4 font-serif text-lg text-white">Specialty Development Programme</p>
            <p className="mt-10 text-[11px] uppercase tracking-[0.3em] text-[#c9a46b]">Cohort 2027</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const cats = ["All", ...Array.from(new Set(FAQS.map((f) => f.cat)))];
  const [c, setC] = useState("All");
  const [open, setOpen] = useState<number | null>(0);
  const list = FAQS.filter((f) => c === "All" || f.cat === c);
  return (
    <section className="mx-auto max-w-[1100px] px-6 py-16">
      <h2 className="text-center text-[30px] font-extrabold text-white">Frequently asked questions</h2>
      <p className="mt-2 text-center text-soft">Pick a question to see its answer.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {cats.map((k) => (
          <Chip key={k} active={c === k} onClick={() => { setC(k); setOpen(0); }}>{k}</Chip>
        ))}
      </div>
      <div className="mx-auto mt-8 max-w-3xl divide-y divide-line rounded-xl border border-line bg-card">
        {list.map((f, i) => (
          <button key={f.q} onClick={() => setOpen(open === i ? null : i)} className="block w-full p-6 text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-hover">{f.cat}</p>
            <div className="mt-2 flex items-start justify-between gap-6">
              <p className="font-semibold text-white">{f.q}</p>
              {open === i ? <Minus size={18} className="shrink-0 text-muted" /> : <Plus size={18} className="shrink-0 text-muted" />}
            </div>
            {open === i && <p className="mt-3 text-sm leading-relaxed text-soft">{f.a}</p>}
          </button>
        ))}
      </div>
      <div className="mt-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Support</p>
        <p className="mt-2 text-white">Still have questions?</p>
        <Button href="/login" variant="outline" className="mt-4">Speak To Concierge</Button>
      </div>
    </section>
  );
}
