"use client";

import { useState } from "react";
import { Radio, MoreHorizontal, Plus, Users } from "lucide-react";
import { Badge, Button, Drawer, Field, PageHeader, inputCls, demoAction } from "@/components/ui";
import { LIVE_SESSIONS } from "@/lib/data";

export default function LiveSessions() {
  const [open, setOpen] = useState(false);
  return (
    <div className="max-w-[1080px]">
      <PageHeader eyebrow="Offerings" title="Live Sessions" sub="Group sessions with your cohort, live on video." actions={<Button onClick={() => setOpen(true)}><Plus size={16} /> New Live Session</Button>} />
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Your sessions</p>
      <div className="divide-y divide-line rounded-xl border border-line-strong bg-card">
        {LIVE_SESSIONS.map((s) => (
          <div key={s.id} className="flex items-center gap-4 p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent-hover"><Radio size={18} /></span>
            <div className="flex-1">
              <p className="font-semibold text-white">{s.title}</p>
              <p className="mt-0.5 flex items-center gap-3 text-sm text-soft">
                <span>{s.next}</span>
                <span className="flex items-center gap-1 text-muted"><Users size={13} /> {s.fellows}</span>
                <span className="text-muted">{s.duration} min</span>
              </p>
            </div>
            {s.state === "today" && <Badge tone="ok">Today</Badge>}
            {s.state === "tomorrow" && <Badge tone="cyan">Tomorrow</Badge>}
            {s.state === "none" && <Badge>Nothing scheduled</Badge>}
            <button title="More options" onClick={(e) => demoAction(e.currentTarget)} className="text-muted hover:text-white"><MoreHorizontal size={18} /></button>
          </div>
        ))}
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title="New Live Session">
        <div className="space-y-4">
          <Field label="Session name"><input className={inputCls} placeholder="Monthly Case Conference" /></Field>
          <Field label="Programme"><select className={inputCls}><option>Building a Modern Cataract Practice</option></select></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date"><input type="date" className={inputCls} /></Field>
            <Field label="Time"><input type="time" className={inputCls} /></Field>
          </div>
          <Field label="Repeats"><select className={inputCls}><option>Every week</option><option>Every month</option><option>Does not repeat</option></select></Field>
          <Button className="w-full" onClick={() => setOpen(false)}>Schedule</Button>
        </div>
      </Drawer>
    </div>
  );
}
