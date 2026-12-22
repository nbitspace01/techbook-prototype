"use client";

import { useState } from "react";
import { Pencil, RotateCcw } from "lucide-react";
import { Button, Card, Field, PageHeader, Table, Tabs, Toggle, inputCls } from "@/components/ui";
import { MAIL_TEMPLATES } from "@/lib/data";

export default function ConciergeMail() {
  const [tab, setTab] = useState("t");
  return (
    <div className="max-w-[1180px]">
      <PageHeader eyebrow="Concierge Mail" title="Email Automation" sub="The emails your fellows receive, sent for you at the right moment." />
      <Tabs tabs={[{ id: "t", label: "Templates" }, { id: "s", label: "Email Settings" }]} value={tab} onChange={setTab} />
      <div className="mt-6">
        {tab === "t" ? (
          <Table
            head={["Template", "Enabled", "Updated on", ""]}
            rows={MAIL_TEMPLATES.map((t) => [
              t.type,
              <Toggle key="e" on={t.enabled} />,
              t.updated,
              <span key="a" className="flex gap-1"><Button size="sm" variant="ghost"><Pencil size={14} /> Edit</Button><Button size="sm" variant="ghost"><RotateCcw size={14} /> Reset</Button></span>,
            ])}
          />
        ) : (
          <Card className="max-w-xl space-y-4 p-6">
            <Field label="From name"><input className={inputCls} defaultValue="Dr. Arjun Menon · Legends of Medicine" /></Field>
            <Field label="Reply-to email address"><input className={inputCls} defaultValue="arjun@legendsofmedicine.com" /></Field>
            <Button>Save</Button>
          </Card>
        )}
      </div>
    </div>
  );
}
