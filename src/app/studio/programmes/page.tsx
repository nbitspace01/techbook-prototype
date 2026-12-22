"use client";

import Link from "next/link";
import { useState } from "react";
import { MoreHorizontal, Plus } from "lucide-react";
import { Badge, Button, Drawer, Field, PageHeader, Portrait, Search, Tabs, inputCls } from "@/components/ui";
import { PROGRAMMES, inr, mentorOf } from "@/lib/data";

export default function StudioProgrammes() {
  const [tab, setTab] = useState("all");
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState("");
  const mine = PROGRAMMES.filter((p) => ["arjun-menon", "kavya-iyer"].includes(p.mentor));
  const list = mine.filter((p) => tab === "all" || (tab === "draft" ? p.status === "Draft" : p.status === "Published"));
  return (
    <div className="max-w-[1180px]">
      <PageHeader eyebrow="Offerings" title="Programmes" sub="Your Legacy Transfer Programmes." actions={<Button onClick={() => setOpen(true)}><Plus size={16} /> Create new programme</Button>} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Tabs tabs={[{ id: "all", label: "All" }, { id: "draft", label: "Drafts" }, { id: "pub", label: "Published" }]} value={tab} onChange={setTab} />
        <Search placeholder="Search programmes" />
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const m = mentorOf(p.mentor);
          return (
            <div key={p.slug} className="relative overflow-hidden rounded-xl border border-line-strong bg-card">
              <Link href={`/studio/programmes/${p.slug}`}>
                <Portrait name={m.name} tone={m.tone} className="aspect-[16/10]" />
              </Link>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/studio/programmes/${p.slug}`} className="font-serif text-xl leading-tight text-white hover:text-accent-hover">{p.title.join(" ")}</Link>
                  <button onClick={() => setMenu(menu === p.slug ? "" : p.slug)} className="text-muted hover:text-white"><MoreHorizontal size={18} /></button>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-display text-xl text-white">{inr(p.price)}</p>
                  <Badge tone={p.status === "Published" ? "ok" : "warn"}>{p.status}</Badge>
                </div>
                <p className="mt-2 text-[12px] text-muted">{p.fellows} fellows · {p.months} months</p>
              </div>
              {menu === p.slug && (
                <div className="absolute right-4 top-[60%] z-10 w-52 rounded-xl border border-line-strong bg-panel p-1.5 shadow-2xl">
                  {["Rename", "Preview landing page", "View landing page", "Copy link", "Delete"].map((a) => (
                    <button key={a} onClick={() => setMenu("")} className={`block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-white/5 ${a === "Delete" ? "text-red-400" : "text-soft"}`}>{a}</button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title="New Programme">
        <Field label="How about a working title?" hint="You can change it any time."><input className={inputCls} placeholder="e.g. Building a Modern Cataract Practice" /></Field>
        <Button className="mt-5 w-full" href="/studio/programmes/modern-cataract-practice">Create</Button>
      </Drawer>
    </div>
  );
}
