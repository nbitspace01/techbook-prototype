import { Badge, PageHeader, Table } from "@/components/ui";
import { TRANSACTIONS, inr } from "@/lib/data";

export default function Transactions() {
  return (
    <div className="max-w-[1180px]">
      <PageHeader eyebrow="Practice" title="Transactions" sub="Payments received from your fellows." />
      <Table
        head={["Fellow", "Offering", "Amount", "Status", "Date"]}
        rows={TRANSACTIONS.filter((t) => t.amount > 0).map((t) => [
          t.customer,
          t.offering,
          inr(t.amount),
          <Badge key="s" tone={t.status === "Success" ? "ok" : t.status === "Failed" ? "danger" : "warn"}>{t.status === "Success" ? "Paid" : t.status}</Badge>,
          t.date,
        ])}
      />
    </div>
  );
}
