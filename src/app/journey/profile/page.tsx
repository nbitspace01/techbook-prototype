import { Avatar, Card, PageHeader } from "@/components/ui";
import { FELLOW } from "@/lib/data";

export default function Profile() {
  return (
    <div className="max-w-3xl">
      <PageHeader eyebrow="My Journey" title="Profile" />
      <Card className="p-7">
        <div className="flex items-center gap-5">
          <Avatar name={FELLOW.name} tone="#2f3d4a" size={72} />
          <div><p className="font-serif text-2xl text-white">{FELLOW.name}</p><p className="text-sm text-soft">{FELLOW.role} · {FELLOW.city}</p></div>
        </div>
        <p className="mb-4 mt-8 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Account information</p>
        <dl className="divide-y divide-line">
          {[["Name", FELLOW.name], ["Email", FELLOW.email], ["Phone", FELLOW.phone], ["Role", FELLOW.role]].map(([k, v]) => (
            <div key={k} className="flex justify-between py-3 text-sm"><dt className="text-muted">{k}</dt><dd className="text-white">{v}</dd></div>
          ))}
        </dl>
      </Card>
    </div>
  );
}
