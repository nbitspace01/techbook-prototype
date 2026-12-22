import { Radio, CalendarDays } from "lucide-react";
import { Badge, Button, PageHeader } from "@/components/ui";
import { LIVE_SESSIONS, ME } from "@/lib/data";

export default function MyLiveSessions() {
  const [next, ...rest] = LIVE_SESSIONS.filter((s) => s.state !== "none");
  return (
    <div>
      <PageHeader eyebrow="My Journey" title="Live Sessions" />
      <div className="hero-glow rounded-[18px] border border-accent/40 bg-card p-8">
        <Badge tone="ok"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ok" /> Live now</Badge>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Your next session</p>
        <h2 className="mt-2 font-serif text-[36px] text-white">{next.title}</h2>
        <p className="mt-1 text-soft">with {ME.name} · {next.next} · {next.duration} min</p>
        <Button size="lg" className="mt-6"><Radio size={18} /> Join now</Button>
      </div>
      <p className="mb-3 mt-10 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Upcoming sessions</p>
      <div className="divide-y divide-line rounded-xl border border-line-strong bg-card">
        {rest.map((s) => (
          <div key={s.id} className="flex items-center gap-4 p-5">
            <CalendarDays size={18} className="text-accent" />
            <div className="flex-1"><p className="font-semibold text-white">{s.title}</p><p className="text-sm text-soft">{s.next}</p></div>
            <Button size="sm" variant="dark">Add to calendar</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
