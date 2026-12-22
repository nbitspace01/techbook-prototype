"use client";

import { useState } from "react";
import { Copy, Trash2, Plus } from "lucide-react";
import { Button, Drawer, Field, PageHeader, Search, Table, inputCls } from "@/components/ui";
import { PRIVILEGES } from "@/lib/data";

export default function Privileges() {
  const [open, setOpen] = useState(false);
  return (
    <div className="max-w-[1180px]">
      <PageHeader eyebrow="Practice" title="Privileges" sub="Codes fellows type at enrolment to get money off any of your paid agreements." actions={<Button onClick={() => setOpen(true)}><Plus size={16} /> New privilege</Button>} />
      <div className="mb-4"><Search placeholder="Search by code" /></div>
      <Table
        head={["Code", "Discount", "Works on", "When", "Used", ""]}
        rows={PRIVILEGES.map((p) => [
          <span key="c" className="rounded-md bg-accent-soft px-2 py-1 font-mono text-[13px] text-accent-hover">{p.code}</span>,
          p.discount,
          p.worksOn,
          p.when,
          p.used,
          <span key="a" className="flex gap-1"><Button size="sm" variant="ghost"><Copy size={14} /></Button><Button size="sm" variant="ghost"><Trash2 size={14} /></Button></span>,
        ])}
      />
      <Drawer open={open} onClose={() => setOpen(false)} title="New privilege">
        <div className="space-y-4">
          <Field label="Code"><input className={inputCls} placeholder="SAVE30" /></Field>
          <Field label="Kind of discount"><select className={inputCls}><option>Percentage (%)</option><option>Amount (₹)</option></select></Field>
          <Field label="Value"><input className={inputCls} placeholder="30" /></Field>
          <Field label="Works on"><input className={inputCls} placeholder="Search agreements" /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="From"><input type="datetime-local" className={inputCls} /></Field>
            <Field label="Until"><input type="datetime-local" className={inputCls} /></Field>
          </div>
          <Button className="w-full" onClick={() => setOpen(false)}>Create privilege</Button>
        </div>
      </Drawer>
    </div>
  );
}
