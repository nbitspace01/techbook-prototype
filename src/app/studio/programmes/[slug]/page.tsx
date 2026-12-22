"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, GripVertical, Plus, Check, Upload, CheckCircle2 } from "lucide-react";
import { KIND_ICON } from "@/components/spec-icons";
import { Avatar, Badge, Button, Card, Field, Search, Table, cx, inputCls, demoAction } from "@/components/ui";
import { FELLOWS, inr, programme } from "@/lib/data";

const STEPS = ["Curriculum", "Landing page", "Pricing", "Fellows"] as const;

export default function Editor() {
  const { slug } = useParams<{ slug: string }>();
  const p = programme(slug) ?? programme("modern-cataract-practice")!;
  const [step, setStep] = useState<(typeof STEPS)[number]>("Curriculum");
  const [published, setPublished] = useState(p.status === "Published");
  const [live, setLive] = useState(false);
  const [paid, setPaid] = useState(true);

  if (live)
    return (
      <div className="hero-glow mx-auto max-w-xl py-24 text-center">
        <CheckCircle2 size={54} className="mx-auto text-accent" />
        <h1 className="mt-6 font-display text-[48px] uppercase leading-none text-white">Your programme is <span className="text-accent">live</span></h1>
        <p className="mt-4 text-soft">{p.title.join(" ")} is now on your Showcase.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button variant="dark">Copy link</Button>
          <Button href={`/programmes/${p.slug}`}>View landing page</Button>
        </div>
        <button onClick={() => setLive(false)} className="mt-6 text-sm text-muted hover:text-white">Back to editor</button>
      </div>
    );

  return (
    <div className="max-w-[1180px]">
      <div className="mb-8 flex flex-wrap items-center gap-4 border-b border-line pb-5">
        <Link href="/studio/programmes" className="flex items-center gap-2 text-sm text-muted hover:text-white"><ArrowLeft size={16} /> All programmes</Link>
        <div className="mx-auto flex gap-1 rounded-[10px] bg-card p-1">
          {STEPS.map((s, i) => (
            <button key={s} onClick={() => setStep(s)} className={cx("rounded-lg px-4 py-2 text-[13px] font-semibold", step === s ? "bg-card-3 text-white" : "text-muted hover:text-white")}>
              {i < 3 && <span className="mr-1.5 text-accent-hover">{i + 1}</span>}{s}
            </button>
          ))}
        </div>
        <span className="flex items-center gap-1.5 text-[12px] text-muted"><Check size={14} className="text-ok" /> Saved</span>
        {published ? <Button variant="outline" size="sm" onClick={() => setPublished(false)}>Unpublish</Button> : <Button size="sm" onClick={() => { setPublished(true); setLive(true); }}>Publish programme</Button>}
      </div>
      <h1 className="font-serif text-[36px] text-white">{p.title.join(" ")}</h1>

      {step === "Curriculum" && (
        <div className="mt-6 space-y-4">
          {p.curriculum.length === 0 && <p className="rounded-xl border border-dashed border-line-strong p-10 text-center text-soft">No modules yet</p>}
          {p.curriculum.map((s, i) => (
            <Card key={s.section} className="p-5">
              <div className="flex items-center gap-3">
                <GripVertical size={16} className="text-muted" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-hover">Module {i + 1}</p>
                <p className="flex-1 font-semibold text-white">{s.section}</p>
              </div>
              <div className="mt-4 space-y-2 pl-7">
                {s.lessons.map((l) => {
                  const I = KIND_ICON[l.kind];
                  return (
                    <div key={l.title} className="flex items-center gap-3 rounded-[10px] border border-line bg-card-2 px-4 py-3 text-sm">
                      <GripVertical size={14} className="text-muted" />
                      <I size={15} className="text-accent" />
                      <span className="flex-1 text-white">{l.title}</span>
                      <span className="text-[12px] text-muted">{l.kind} · {l.mins} min</span>
                    </div>
                  );
                })}
                <button onClick={(e) => demoAction(e.currentTarget)} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-accent-hover"><Plus size={15} /> Add lesson</button>
              </div>
            </Card>
          ))}
          <Button variant="dark"><Plus size={16} /> Add module</Button>
        </div>
      )}

      {step === "Landing page" && (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Card className="flex aspect-video flex-col items-center justify-center gap-2 border-dashed p-6 text-soft md:col-span-2">
            <Upload size={22} className="text-accent" /> Cover image or video
          </Card>
          <div className="md:col-span-2"><Field label="Programme description" hint={`${p.summary.length} characters · Long enough to publish`}><textarea rows={4} className={inputCls} defaultValue={p.summary} /></Field></div>
          <Field label="What fellows will develop"><textarea rows={5} className={inputCls} defaultValue={p.outcomes.join("\n")} /></Field>
          <Field label="Who this is for"><textarea rows={5} className={inputCls} defaultValue={p.requirements.join("\n")} /></Field>
          <div className="md:col-span-2"><Field label="What fellows say"><textarea rows={2} className={inputCls} defaultValue="“The Dialogue made it clear in twenty minutes what I needed to change.” Dr. Rohan Pillai" /></Field></div>
        </div>
      )}

      {step === "Pricing" && (
        <div className="mt-6 max-w-2xl space-y-4">
          {[
            { k: false, t: "Free", d: "They apply with their details" },
            { k: true, t: "Paid", d: "One payment, then it's theirs" },
          ].map((o) => (
            <button key={o.t} onClick={() => setPaid(o.k)} className={cx("flex w-full items-center gap-4 rounded-xl border p-5 text-left", paid === o.k ? "border-accent bg-accent-soft" : "border-line bg-card")}>
              <span className={cx("h-5 w-5 rounded-full border-2", paid === o.k ? "border-accent bg-accent" : "border-line-strong")} />
              <div><p className="font-semibold text-white">{o.t}</p><p className="text-sm text-soft">{o.d}</p></div>
            </button>
          ))}
          {paid && (
            <div className="grid grid-cols-2 gap-4 pt-2">
              <Field label="Price (₹)"><input className={inputCls} defaultValue={p.price} /></Field>
              <Field label="Was (₹)" hint={p.was ? `Shows “was ${inr(p.was)}”` : "Optional strike-through price"}><input className={inputCls} defaultValue={p.was ?? ""} /></Field>
            </div>
          )}
        </div>
      )}

      {step === "Fellows" && (
        <div className="mt-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Search placeholder="Search fellows" />
            {["All", "Paid", "Free", "Refunded"].map((f, i) => <Badge key={f} tone={i === 0 ? "accent" : "muted"}>{f}</Badge>)}
          </div>
          <Table
            head={["Fellow", "Joined", "Paid", "Progress"]}
            rows={FELLOWS.map((f) => [
              <span key="n" className="flex items-center gap-3"><Avatar name={f.name} size={30} />{f.name}</span>,
              f.joined,
              f.paid ? inr(f.paid) : "Free",
              <span key="p" className="flex items-center gap-3"><span className="h-1.5 w-28 overflow-hidden rounded-full bg-card-3"><span className="block h-full bg-accent" style={{ width: `${f.progress}%` }} /></span>{f.progress}%</span>,
            ])}
          />
        </div>
      )}
    </div>
  );
}
