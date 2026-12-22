"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Circle as Dot, Download, Play } from "lucide-react";
import { KIND_ICON } from "@/components/spec-icons";
import { Avatar, Button, cx, demoAction } from "@/components/ui";
import { mentorOf, programme } from "@/lib/data";

export default function Player() {
  const { slug } = useParams<{ slug: string }>();
  const p = programme(slug) ?? programme("modern-cataract-practice")!;
  const m = mentorOf(p.mentor);
  const all = p.curriculum.flatMap((s) => s.lessons.map((l) => ({ ...l, section: s.section })));
  const [cur, setCur] = useState(0);
  const [done, setDone] = useState<number[]>([0, 1]);
  const l = all[cur];
  const pct = Math.round((done.length / Math.max(all.length, 1)) * 100);
  if (!l) return <p className="py-20 text-center text-soft">Lessons coming soon.</p>;
  const I = KIND_ICON[l.kind];
  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="rounded-xl border border-line-strong bg-card lg:sticky lg:top-24 lg:self-start">
        <div className="border-b border-line p-5">
          <Link href="/journey/programmes" className="flex items-center gap-2 text-sm text-muted hover:text-white"><ArrowLeft size={15} /> My programmes</Link>
          <p className="mt-3 font-serif text-lg leading-tight text-white">{p.title.join(" ")}</p>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Programme progress</p>
          <div className="mt-2 flex items-center gap-3 text-[12px] text-soft"><span className="h-1.5 flex-1 overflow-hidden rounded-full bg-card-3"><span className="block h-full bg-accent" style={{ width: `${pct}%` }} /></span>{pct}%</div>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-3">
          {p.curriculum.map((s) => (
            <div key={s.section} className="mb-3">
              <p className="px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-hover">{s.section}</p>
              {s.lessons.map((ls) => {
                const idx = all.findIndex((a) => a.title === ls.title);
                return (
                  <button key={ls.title} onClick={() => setCur(idx)} className={cx("flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm", cur === idx ? "bg-accent-soft text-white" : "text-soft hover:bg-white/5")}>
                    {done.includes(idx) ? <CheckCircle2 size={16} className="shrink-0 text-accent" /> : <Dot size={16} className="shrink-0 text-muted" />}
                    <span className="flex-1">{ls.title}</span>
                    <span className="text-[11px] text-muted">{ls.mins}m</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>
      <section>
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-line-strong" style={{ background: `radial-gradient(80% 80% at 50% 30%, ${m.tone}, #0a0a0a)` }}>
          {l.kind === "Video" || l.kind === "Live" || l.kind === "Case" ? (
            <button title="Play" onClick={(e) => demoAction(e.currentTarget)} className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_40px_rgba(183,90,68,0.6)]"><Play size={30} fill="white" /></button>
          ) : (
            <div className="text-center"><I size={40} className="mx-auto text-accent" /><Button size="sm" variant="dark" className="mt-4"><Download size={14} /> Download</Button></div>
          )}
          <span className="absolute left-4 top-4 rounded-md bg-black/60 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">{l.kind}</span>
        </div>
        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[12px] text-muted">{l.section}</p>
            <h1 className="mt-1 font-serif text-[30px] text-white">{l.title}</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="dark" onClick={() => setCur(Math.max(0, cur - 1))}>Previous</Button>
            <Button onClick={() => { setDone(Array.from(new Set([...done, cur]))); setCur(Math.min(all.length - 1, cur + 1)); }}>Mark done & next</Button>
          </div>
        </div>
        <div className="mt-8 rounded-xl border border-line bg-card p-5">
          <p className="mb-4 font-semibold text-white">Discussion</p>
          <div className="flex gap-3"><Avatar name="Dr. Nisha Varma" tone="#2f3d4a" size={32} /><input placeholder="Ask a question about this lesson" className="flex-1 rounded-[10px] border border-line-strong bg-card-2 px-4 py-2 text-sm text-white placeholder:text-muted outline-none" /></div>
          <div className="mt-5 flex gap-3">
            <Avatar name={m.name} tone={m.tone} size={32} />
            <div><p className="text-sm font-semibold text-white">{m.name} <span className="ml-1 text-[11px] text-accent-hover">Legend</span></p><p className="mt-1 text-sm text-soft">Watch minute 14 again before Thursday. That is the decision point we&apos;ll discuss.</p></div>
          </div>
        </div>
      </section>
    </div>
  );
}
