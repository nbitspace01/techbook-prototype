"use client";

import { useState } from "react";
import { Eye, Share2, Trash2, Settings, Plus } from "lucide-react";
import { Badge, Button, Empty, PageHeader, Tabs } from "@/components/ui";
import { MASTERCLASSES } from "@/lib/data";

export default function Masterclasses() {
  const [tab, setTab] = useState("Upcoming");
  const list = MASTERCLASSES.filter((m) => m.tab === tab);
  return (
    <div className="max-w-[1080px]">
      <PageHeader eyebrow="Offerings" title="Masterclasses" sub="Plan, publish and run your Masterclasses." actions={<><Button variant="dark"><Settings size={16} /></Button><Button><Plus size={16} /> New Masterclass</Button></>} />
      <Tabs tabs={["Upcoming", "Past", "Drafts"].map((t) => ({ id: t, label: t, count: MASTERCLASSES.filter((m) => m.tab === t).length }))} value={tab} onChange={setTab} />
      <div className="mt-6 space-y-3">
        {list.length === 0 && <Empty title="No Masterclasses yet" sub="Create your first Masterclass to start collecting registrations." />}
        {list.map((m) => (
          <div key={m.id} className="flex items-center gap-5 rounded-xl border border-line-strong bg-card p-4">
            <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl bg-accent-soft">
              <span className="font-display text-2xl leading-none text-white">{m.date.d}</span>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-accent-hover">{m.date.m}</span>
            </div>
            <div className="flex-1">
              <p className="text-lg font-semibold text-white">{m.title}</p>
              <div className="mt-1 flex items-center gap-3 text-sm text-soft">
                <span>{m.time}</span>
                {m.status === "Draft" ? <Badge tone="warn">Draft</Badge> : <Badge tone="ok">{m.pages}</Badge>}
                {m.registrations > 0 && <span className="text-muted">{m.registrations} registered</span>}
              </div>
            </div>
            <div className="flex gap-1">
              {[Eye, Share2, Trash2].map((I, i) => (
                <button key={i} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-white/5 hover:text-white"><I size={16} /></button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
