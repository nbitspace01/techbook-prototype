"use client";

import { useState } from "react";
import { Eye, Share2, Trash2, Settings, Plus } from "lucide-react";
import { Badge, Button, Drawer, Empty, Field, PageHeader, Tabs, demoAction, inputCls, notify } from "@/components/ui";
import { MASTERCLASSES } from "@/lib/data";

type Masterclass = (typeof MASTERCLASSES)[number];
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

export default function Masterclasses() {
  const [tab, setTab] = useState("Upcoming");
  const [items, setItems] = useState<Masterclass[]>(MASTERCLASSES);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", date: "", time: "19:00", price: "free" });
  const [error, setError] = useState("");
  const list = items.filter((m) => m.tab === tab);

  // Like the real app: a new Masterclass starts as a draft, with its pages (registration, thank-you, replay) still to do
  const create = () => {
    if (!form.title.trim()) return setError("Give your Masterclass a title");
    if (!form.date) return setError("Pick a date");
    const d = new Date(form.date);
    const [h, min] = form.time.split(":").map(Number);
    const time = `${((h + 11) % 12) + 1}:${String(min).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
    setItems([{ id: `new${Date.now()}`, title: form.title.trim(), date: { d: String(d.getDate()).padStart(2, "0"), m: MONTHS[d.getMonth()] }, time, status: "Draft", pages: "0 of 3 pages done", registrations: 0, tab: "Drafts" }, ...items]);
    setOpen(false);
    setForm({ title: "", date: "", time: "19:00", price: "free" });
    setError("");
    setTab("Drafts");
    notify("Masterclass created");
  };

  const remove = (id: string) => {
    setItems(items.filter((m) => m.id !== id));
    notify("Masterclass deleted");
  };

  return (
    <div className="max-w-[1080px]">
      <PageHeader
        eyebrow="Offerings"
        title="Masterclasses"
        sub="Plan, publish and run your Masterclasses."
        actions={<><Button variant="dark" onClick={() => notify("Masterclass settings opened")}><Settings size={16} /></Button><Button onClick={() => setOpen(true)}><Plus size={16} /> New Masterclass</Button></>}
      />
      <Tabs tabs={["Upcoming", "Past", "Drafts"].map((t) => ({ id: t, label: t, count: items.filter((m) => m.tab === t).length }))} value={tab} onChange={setTab} />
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
                {m.status === "Draft" && <span className="text-muted">{m.pages}</span>}
                {m.registrations > 0 && <span className="text-muted">{m.registrations} registered</span>}
              </div>
            </div>
            <div className="flex gap-1">
              <button title="View" onClick={(e) => demoAction(e.currentTarget)} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-white/5 hover:text-white"><Eye size={16} /></button>
              <button title="Share" onClick={(e) => demoAction(e.currentTarget)} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-white/5 hover:text-white"><Share2 size={16} /></button>
              <button title="Delete" onClick={() => remove(m.id)} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-white/5 hover:text-white"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>

      <Drawer open={open} onClose={() => setOpen(false)} title="New Masterclass">
        <div className="space-y-4">
          <Field label="Title"><input className={inputCls} placeholder="e.g. When Not to Operate" value={form.title} onChange={(e) => { setForm({ ...form, title: e.target.value }); setError(""); }} autoFocus /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date"><input type="date" className={inputCls} value={form.date} onChange={(e) => { setForm({ ...form, date: e.target.value }); setError(""); }} /></Field>
            <Field label="Time"><input type="time" className={inputCls} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></Field>
          </div>
          <Field label="Price">
            <div className="flex gap-2">
              {[["free", "Free"], ["paid", "Paid"]].map(([v, l]) => (
                <button key={v} type="button" onClick={() => setForm({ ...form, price: v })} className={`flex-1 rounded-[10px] border py-2.5 text-sm font-semibold ${form.price === v ? "border-accent bg-accent-soft text-white" : "border-line-strong text-soft hover:text-white"}`}>{l}</button>
              ))}
            </div>
          </Field>
          {form.price === "paid" && <Field label="Amount (₹)"><input className={inputCls} inputMode="numeric" placeholder="2,000" /></Field>}
          {error && <p role="alert" className="text-[13px] text-red-400">{error}</p>}
          <Button className="w-full" onClick={create}>Create Masterclass</Button>
        </div>
      </Drawer>
    </div>
  );
}
