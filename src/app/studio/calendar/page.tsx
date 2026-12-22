"use client";

import { useState } from "react";
import { Avatar, Badge, Card, Drawer, PageHeader, Button, cx } from "@/components/ui";
import { BOOKINGS } from "@/lib/data";

const DAYS = [
  { d: "Mon", n: 21 }, { d: "Tue", n: 22, today: true }, { d: "Wed", n: 23 }, { d: "Thu", n: 24 }, { d: "Fri", n: 25 }, { d: "Sat", n: 26 }, { d: "Sun", n: 27 },
];

const tone = (s: string) => (s === "Happening now" ? "ok" : s === "Cancelled" ? "danger" : s === "Rescheduled" ? "warn" : s === "Ended" ? "muted" : "cyan") as "ok";

export default function Calendar() {
  const [day, setDay] = useState(22);
  const [sel, setSel] = useState<(typeof BOOKINGS)[number] | null>(null);
  const list = BOOKINGS.filter((b) => (day === 22 ? b.day === "Today" : day === 23 ? b.day === "Tomorrow" : false));
  return (
    <div className="max-w-[1080px]">
      <PageHeader eyebrow="Offerings" title="Calendar" sub="Every Dialogue booked with you, day by day." />
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {DAYS.map((x) => (
          <button key={x.n} onClick={() => setDay(x.n)} className={cx("min-w-[86px] rounded-xl border px-4 py-3 text-center", day === x.n ? "border-accent bg-accent-soft" : "border-line bg-card")}>
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{x.d}</p>
            <p className="font-display text-2xl text-white">{x.n}</p>
            {x.today && <p className="text-[10px] font-semibold uppercase text-accent-hover">Today</p>}
          </button>
        ))}
      </div>
      <Card className="mt-6 flex items-center justify-between p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-hover">Next call</p>
          <p className="mt-1 font-semibold text-white">Dr. Imran Qureshi · Second-Opinion Case Review</p>
          <p className="text-sm text-soft">Today, 6:00 PM</p>
        </div>
        <Button size="sm">Join call</Button>
      </Card>
      <div className="mt-6 space-y-3">
        {list.length === 0 && <p className="rounded-xl border border-dashed border-line-strong p-10 text-center text-soft">No calls that day</p>}
        {list.map((b) => (
          <button key={b.id} onClick={() => setSel(b)} className="flex w-full items-center gap-4 rounded-xl border border-line bg-card p-4 text-left hover:border-line-strong">
            <Avatar name={b.guest} />
            <div className="flex-1">
              <p className="font-semibold text-white">{b.guest}</p>
              <p className="text-sm text-soft">{b.dialogue}</p>
            </div>
            <p className="text-sm text-soft">{b.time}</p>
            <Badge tone={tone(b.state)}>{b.state}</Badge>
          </button>
        ))}
      </div>
      <Drawer open={!!sel} onClose={() => setSel(null)} title="Booking">
        {sel && (
          <div className="space-y-5">
            <div className="flex items-center gap-3"><Avatar name={sel.guest} size={48} /><div><p className="font-semibold text-white">{sel.guest}</p><p className="text-sm text-muted">{sel.dialogue}</p></div></div>
            <div className="rounded-xl border border-line p-4 text-sm text-soft">{sel.day} · {sel.time}</div>
            <div className="space-y-1 text-sm"><p className="text-muted">What they want to discuss</p><p className="text-soft">Building a referral network in a tier-2 city, and whether to start a second operating theatre.</p></div>
            <div className="flex gap-2"><Button className="flex-1">Join</Button><Button variant="dark" className="flex-1">Reschedule</Button></div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
