"use client";

import { useState } from "react";
import { Video, Phone, Copy, MoreHorizontal, Plus } from "lucide-react";
import { Button, Card, Drawer, Field, PageHeader, inputCls, demoAction } from "@/components/ui";
import { DIALOGUES, inr } from "@/lib/data";

export default function Dialogues() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState("");
  return (
    <div className="max-w-[1080px]">
      <PageHeader eyebrow="Offerings" title="Dialogues" sub="Your one-to-one conversations with doctors: fit calls, practice diagnostics and case reviews." actions={<Button onClick={() => setOpen(true)}><Plus size={16} /> New Dialogue</Button>} />
      <div className="grid gap-4 md:grid-cols-2">
        {DIALOGUES.map((d) => (
          <Card key={d.id} className="p-6">
            <div className="flex items-start justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent-hover">{d.kind === "Video call" ? <Video size={18} /> : <Phone size={18} />}</span>
              <button title="More options" onClick={(e) => demoAction(e.currentTarget)} className="text-muted hover:text-white"><MoreHorizontal size={18} /></button>
            </div>
            <p className="mt-4 text-lg font-semibold text-white">{d.title}</p>
            <p className="mt-1 text-sm text-soft">{d.kind} · {d.mins} min</p>
            <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
              <p className="font-display text-2xl text-white">{d.price ? inr(d.price) : "Free"}</p>
              <Button size="sm" variant="dark" onClick={() => setCopied(d.id)}><Copy size={14} /> {copied === d.id ? "Copied" : "Copy booking link"}</Button>
            </div>
          </Card>
        ))}
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title="New Dialogue">
        <div className="space-y-4">
          <Field label="Title"><input className={inputCls} placeholder="Practice Diagnostic Dialogue" /></Field>
          <Field label="Type"><select className={inputCls}><option>Video call</option><option>Phone call</option></select></Field>
          <Field label="Duration (minutes)"><input className={inputCls} defaultValue={45} /></Field>
          <Field label="Price" hint="Leave at 0 for a free Dialogue."><input className={inputCls} defaultValue="15000" /></Field>
          <Button className="w-full" onClick={() => setOpen(false)}>Create Dialogue</Button>
        </div>
      </Drawer>
    </div>
  );
}
