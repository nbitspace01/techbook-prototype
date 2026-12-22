import { Download } from "lucide-react";
import { Button, PageHeader, Select, Table } from "@/components/ui";

const MONTHS = ["December", "November", "October", "September", "August", "July"];

export default function TaxStatements() {
  return (
    <div className="max-w-[900px]">
      <PageHeader eyebrow="Membership" title="Tax Statements" actions={<Select options={["2026", "2025"]} />} />
      <Table head={["Month", ""]} rows={MONTHS.map((m) => [`${m} 2026`, <Button key="d" size="sm" variant="dark"><Download size={14} /> Download</Button>])} />
    </div>
  );
}
