import { Download } from "lucide-react";
import { Badge, Button, Card, PageHeader, Table } from "@/components/ui";
import { INVOICES, inr } from "@/lib/data";

export default function Membership() {
  return (
    <div className="max-w-[1180px]">
      <PageHeader eyebrow="Membership" title="Billing" />
      <Card className="hero-glow flex flex-wrap items-center justify-between gap-4 p-7">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Your membership</p>
          <p className="mt-2 font-serif text-3xl text-white">You are on <span className="text-accent-hover">Atelier</span></p>
          <p className="mt-1 text-sm text-soft">Zero commission on enrolments · renews 1 Jan 2027</p>
        </div>
        <Button href="/studio/plans" variant="outline">Change plan</Button>
      </Card>
      <h2 className="mb-4 mt-10 text-lg font-extrabold text-white">Invoices</h2>
      <Table
        head={["Invoice No.", "Plan", "Billing date", "Amount", "Paid", "Status", ""]}
        rows={INVOICES.map((i) => [i.no, i.plan, i.date, inr(i.amount), inr(i.paid), <Badge key="s" tone="ok">{i.status}</Badge>, <Button key="d" size="sm" variant="ghost"><Download size={14} /></Button>])}
      />
    </div>
  );
}
