import { Avatar, PageHeader, Search, Table } from "@/components/ui";
import { FELLOWS } from "@/lib/data";

export default function Fellows() {
  return (
    <div className="max-w-[1180px]">
      <PageHeader eyebrow="Practice" title="Fellows" sub="Every doctor learning with you." actions={<Search placeholder="Search fellows" />} />
      <Table
        head={["Name", "Email", "Programmes"]}
        rows={FELLOWS.map((f) => [
          <span key="n" className="flex items-center gap-3"><Avatar name={f.name} size={32} />{f.name}</span>,
          f.email,
          f.programmes.join(", "),
        ])}
      />
    </div>
  );
}
