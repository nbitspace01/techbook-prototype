"use client";

import { useState } from "react";
import { Copy, ExternalLink, Plus } from "lucide-react";
import { Badge, Button, Drawer, Field, PageHeader, Table, Tabs, inputCls } from "@/components/ui";
import { AGREEMENTS } from "@/lib/data";

export default function Agreements() {
  const [tab, setTab] = useState("all");
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const list = AGREEMENTS.filter((a) => tab === "all" || (tab === "paid" ? a.paid : !a.paid));
  return (
    <div className="max-w-[1180px]">
      <PageHeader eyebrow="Practice" title="Agreements" sub="What a fellow signs up for: the offering, the price and how they pay." actions={<Button onClick={() => { setStep(1); setOpen(true); }}><Plus size={16} /> New</Button>} />
      <Tabs
        tabs={[
          { id: "all", label: "All", count: AGREEMENTS.length },
          { id: "paid", label: "Paid", count: AGREEMENTS.filter((a) => a.paid).length },
          { id: "free", label: "Free", count: AGREEMENTS.filter((a) => !a.paid).length },
        ]}
        value={tab}
        onChange={setTab}
      />
      <div className="mt-6">
        <Table
          head={["Name", "Price", "Sign-ups", "Start date", ""]}
          rows={list.map((a) => [
            <div key="n"><p className="text-white">{a.name}</p><Badge>{a.type}</Badge></div>,
            a.price,
            a.signups,
            a.start,
            <span key="a" className="flex gap-2"><Button size="sm" variant="dark"><Copy size={13} /> Copy link</Button><Button size="sm" variant="ghost"><ExternalLink size={13} /> View</Button></span>,
          ])}
        />
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title={step === 4 ? "Agreement created" : `New agreement · ${step}/3`}>
        {step === 1 && <div className="space-y-4"><Field label="What is it for?"><select className={inputCls}><option>Programme</option><option>Live Session</option><option>Masterclass</option></select></Field><Field label="Which one?"><select className={inputCls}><option>Building a Modern Cataract Practice</option></select></Field><Button className="w-full" onClick={() => setStep(2)}>Next</Button></div>}
        {step === 2 && <div className="space-y-4"><Field label="Name"><input className={inputCls} placeholder="Cataract Practice: Cohort 7" /></Field><Field label="How they pay"><select className={inputCls}><option>One-time</option><option>Monthly</option><option>Free</option></select></Field><Field label="Price (₹)"><input className={inputCls} placeholder="480000" /></Field><Button className="w-full" onClick={() => setStep(3)}>Next</Button></div>}
        {step === 3 && <div className="space-y-4"><Field label="Start date"><input type="date" className={inputCls} /></Field><Field label="Seats"><input className={inputCls} defaultValue={6} /></Field><Button className="w-full" onClick={() => setStep(4)}>Create agreement</Button></div>}
        {step === 4 && <div className="space-y-4 text-center"><p className="text-soft">Share the link with your fellows to start enrolment.</p><Button className="w-full"><Copy size={14} /> Copy link</Button></div>}
      </Drawer>
    </div>
  );
}
