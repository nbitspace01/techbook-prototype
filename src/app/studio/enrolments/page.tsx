"use client";

// Enrolments (was Sales): every sign-up and payment, with filters, invoices and refunds.
import { useState } from "react";
import { Download, FileText, RotateCcw } from "lucide-react";
import { Badge, Button, PageHeader, Search, Select, Stat, Table, Tabs } from "@/components/ui";
import { TRANSACTIONS, inr } from "@/lib/data";

const tone = (s: string) => (s === "Success" ? "ok" : s === "Failed" ? "danger" : s === "Refunded" ? "warn" : "muted") as "ok";

export default function Enrolments() {
  const [tab, setTab] = useState("tx");
  const total = TRANSACTIONS.filter((t) => t.status === "Success").reduce((a, t) => a + t.amount, 0);
  return (
    <div className="max-w-[1180px]">
      <PageHeader eyebrow="Practice" title="Enrolments" sub="Every enrolment and payment across your offerings." />
      <Tabs tabs={[{ id: "tx", label: "Enrolments" }, { id: "wd", label: "Withdraw money" }]} value={tab} onChange={setTab} />
      {tab === "wd" ? (
        <p className="mt-10 rounded-xl border border-dashed border-line-strong p-12 text-center text-soft">Withdrawals are coming soon.</p>
      ) : (
        <>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Stat label="Total enrolment value" value={inr(total)} note="This period" />
            <Stat label="Successful enrolments" value={String(TRANSACTIONS.filter((t) => t.status === "Success").length)} note="This period" />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Select options={["Last 30 days", "This quarter", "This year"]} />
            <Select options={["All offerings", "Programmes", "Dialogues", "Live Sessions", "Masterclasses"]} />
            <Select options={["All statuses", "Success", "Failed", "Refunded"]} />
            <Select options={["INR", "USD"]} />
            <label className="flex items-center gap-2 px-2 text-sm text-soft"><input type="checkbox" className="accent-[#b75a44]" /> Show free sign-ups</label>
            <div className="ml-auto flex gap-2"><Search placeholder="Name, email or phone" /><Button variant="dark"><Download size={15} /> Download</Button></div>
          </div>
          <div className="mt-4">
            <Table
              head={["Date", "Fellow", "Offering", "Status", "Amount", ""]}
              rows={TRANSACTIONS.map((t) => [
                t.date,
                t.customer,
                t.offering,
                <Badge key="s" tone={tone(t.status)}>{t.status}</Badge>,
                t.amount ? inr(t.amount) : "Free",
                <span key="a" className="flex gap-1"><Button size="sm" variant="ghost"><FileText size={14} /> Invoice</Button>{t.status === "Success" && <Button size="sm" variant="ghost"><RotateCcw size={14} /> Refund</Button>}</span>,
              ])}
            />
          </div>
        </>
      )}
    </div>
  );
}
