"use client";

import { Copy, ExternalLink, Eye, Video, Radio, MonitorPlay, BookOpen } from "lucide-react";
import { Button, Card, Field, PageHeader, Toggle, inputCls } from "@/components/ui";
import { ME } from "@/lib/data";

export default function ShowcaseSettings() {
  const link = `legendsofmedicine.com/${ME.handle}`;
  return (
    <div className="max-w-[1080px]">
      <PageHeader eyebrow="Offerings" title="Your Showcase" sub="Everything you offer, in one link." />
      <Card className="hero-glow flex flex-wrap items-center gap-4 p-6">
        <div className="flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Your link</p>
          <p className="mt-1 font-serif text-xl text-white">{link}</p>
        </div>
        <Button variant="dark" size="sm"><Copy size={14} /> Copy link</Button>
        <Button variant="dark" size="sm" href={`/legends/${ME.handle}`}><ExternalLink size={14} /> Open your page</Button>
        <Button size="sm" href={`/legends/${ME.handle}`}><Eye size={14} /> Preview</Button>
      </Card>

      <h2 className="mt-10 text-lg font-extrabold text-white">What appears on your Showcase</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {[
          { i: Video, t: "Dialogues", d: "Book a Dialogue", on: true },
          { i: MonitorPlay, t: "Masterclasses", d: "Register for the Masterclass", on: true },
          { i: Radio, t: "Live Sessions", d: "Join the session", on: false },
          { i: BookOpen, t: "Programmes", d: "Apply to the programme", on: true },
        ].map((x) => (
          <Card key={x.t} className="p-5">
            <div className="flex items-center gap-3">
              <x.i size={18} className="text-accent" />
              <p className="flex-1 font-semibold text-white">{x.t}</p>
              <Toggle on={x.on} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Field label="Card text"><input className={inputCls} defaultValue={x.t} /></Field>
              <Field label="Join button takes people to"><select className={inputCls}><option>{x.d}</option><option>Showcase page</option></select></Field>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="mt-10 text-lg font-extrabold text-white">Your profile</h2>
      <Card className="mt-4 grid gap-4 p-6 md:grid-cols-2">
        <Field label="Name"><input className={inputCls} defaultValue={ME.name} /></Field>
        <Field label="Who you are"><input className={inputCls} defaultValue={ME.title} /></Field>
        <Field label="Your link"><input className={inputCls} defaultValue={ME.handle} /></Field>
        <Field label="City"><input className={inputCls} defaultValue={ME.city} /></Field>
        <div className="md:col-span-2"><Field label="About you"><textarea rows={3} className={inputCls} defaultValue={ME.bio} /></Field></div>
        <div className="md:col-span-2"><Field label="Your social proof" hint="What past fellows say about you."><textarea rows={2} className={inputCls} defaultValue="“He doesn't teach you techniques. He teaches you how to decide.” Dr. Ananya Bose" /></Field></div>
        <div><Button>Save</Button></div>
      </Card>
    </div>
  );
}
