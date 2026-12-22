import { Badge, Card, PageHeader, Stat, Table } from "@/components/ui";
import { inr } from "@/lib/data";

const ROWS = [
  { id: "pay_Q8x41", what: "Building a Modern Cardiac Practice: Monthly", amount: 56000, status: "Paid", date: "1 Dec 2026" },
  { id: "pay_Q2m19", what: "Building a Modern Cardiac Practice: Monthly", amount: 56000, status: "Paid", date: "1 Nov 2026" },
  { id: "pay_P9k77", what: "Practice Diagnostic Dialogue", amount: 15000, status: "Paid", date: "4 Oct 2026" },
  { id: "pay_P1z02", what: "Cath Lab Grand Round", amount: 12000, status: "Failed", date: "2 Oct 2026" },
];

export default function MyTransactions() {
  return (
    <div>
      <PageHeader eyebrow="My Journey" title="Transactions" />
      <div className="grid gap-4 md:grid-cols-3">
        <Stat label="Total orders" value="4" />
        <Stat label="Total spent" value={inr(127000)} />
        <Stat label="Successful" value="3" />
      </div>
      <h2 className="mb-4 mt-10 text-lg font-extrabold text-white">Subscriptions</h2>
      <Card className="flex items-center justify-between p-5">
        <div><p className="font-semibold text-white">Building a Modern Cardiac Practice: Monthly Plan</p><p className="text-sm text-soft">{inr(56000)} / month · next charge 1 Jan 2027</p></div>
        <Badge tone="ok">Active</Badge>
      </Card>
      <h2 className="mb-4 mt-10 text-lg font-extrabold text-white">Payment history</h2>
      <Table head={["Payment ID", "For", "Amount", "Status", "Date"]} rows={ROWS.map((r) => [r.id, r.what, inr(r.amount), <Badge key="s" tone={r.status === "Paid" ? "ok" : "danger"}>{r.status}</Badge>, r.date])} />
    </div>
  );
}
