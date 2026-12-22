import { Check } from "lucide-react";
import { Button, PageHeader } from "@/components/ui";
import { cx } from "@/lib/cx";
import { PLANS, inr } from "@/lib/data";

export default function Plans() {
  return (
    <div className="max-w-[1180px]">
      <PageHeader eyebrow="Membership" title="Plans" sub="Choose the plan that fits your practice. Prices exclude GST." />
      <div className="grid gap-5 md:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.name} className={cx("flex flex-col rounded-[18px] border p-7", p.current ? "hero-glow border-accent bg-card" : "border-line-strong bg-card")}>
            <p className="font-serif text-2xl text-white">{p.name}</p>
            <p className="mt-4 font-display text-[44px] leading-none text-white">{p.price ? inr(p.price) : "Free"}</p>
            <p className="mt-1 text-sm text-muted">{p.note}</p>
            <p className="mt-4 w-fit rounded-md bg-accent-soft px-2.5 py-1 text-[12px] font-semibold text-accent-hover">{p.charge}</p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {p.includes.map((i) => <li key={i} className="flex gap-2.5 text-sm text-soft"><Check size={16} className="shrink-0 text-accent" />{i}</li>)}
            </ul>
            <div className="mt-8">{p.current ? <Button variant="outline" className="w-full">Your current plan</Button> : <Button variant={p.price > 9999 ? "accent" : "dark"} className="w-full">{p.price === 0 ? "Downgrade" : "Upgrade"}</Button>}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
