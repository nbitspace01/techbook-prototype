import { Check, PlayCircle, BookOpen, Radio, Sparkles, LayoutTemplate } from "lucide-react";
import { Button, Card, Eyebrow } from "@/components/ui";

const STEPS = [
  { t: "Create account", d: "Done", state: "done" },
  { t: "Set up your bank account", d: "So enrolment fees reach you", state: "current" },
  { t: "Create & link your first programme", d: "Publish it to your Showcase", state: "todo" },
];

export default function Onboarding() {
  return (
    <div className="max-w-[1080px]">
      <Eyebrow>Step 2 of 3</Eyebrow>
      <h1 className="mt-3 font-display text-[52px] uppercase leading-none text-white">Let&apos;s get started, <span className="text-accent">Arjun</span></h1>
      <div className="mt-10 grid gap-5 xl:grid-cols-[1fr_380px]">
        <Card className="p-6">
          {STEPS.map((s, i) => (
            <div key={s.t} className="flex items-center gap-4 border-b border-line py-4 last:border-0">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${s.state === "done" ? "bg-accent text-white" : s.state === "current" ? "border border-accent text-accent" : "border border-line-strong text-muted"}`}>
                {s.state === "done" ? <Check size={16} /> : i + 1}
              </span>
              <div className="flex-1">
                <p className={`font-semibold ${s.state === "todo" ? "text-soft" : "text-white"}`}>{s.t}</p>
                <p className="text-[13px] text-muted">{s.d}</p>
              </div>
              {s.state === "current" && <Button size="sm" href="/studio/settings">Set up</Button>}
            </div>
          ))}
        </Card>
        <Card className="hero-glow flex flex-col items-center justify-center p-8 text-center">
          <PlayCircle size={46} className="text-accent" />
          <p className="mt-4 font-serif text-xl text-white">A two-minute walkthrough</p>
          <p className="mt-1 text-sm text-muted">Coming soon</p>
          <Button className="mt-6" href="/studio/programmes">Start building</Button>
        </Card>
      </div>

      <h2 className="mt-14 text-xl font-extrabold text-white">Create your offerings</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[
          { i: BookOpen, t: "Build a Programme", d: "A months-long journey with modules, cases and live sessions.", h: "/studio/programmes" },
          { i: Radio, t: "Create a Live Session", d: "Recurring group sessions for your cohort, live on video.", h: "/studio/live-sessions" },
          { i: Sparkles, t: "Case Room", d: "Interactive cases your fellows can practise on.", h: "", soon: true },
        ].map((c) => (
          <Card key={c.t} className="p-6">
            <c.i size={22} className="text-accent" />
            <p className="mt-4 font-semibold text-white">{c.t}</p>
            <p className="mt-1 text-sm text-soft">{c.d}</p>
            <div className="mt-5">{c.soon ? <span className="text-[12px] font-semibold uppercase tracking-wider text-muted">Coming soon</span> : <Button size="sm" variant="dark" href={c.h}>Create</Button>}</div>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-xl font-extrabold text-white">Create a page</h2>
      <Card className="mt-5 flex items-center gap-5 p-6">
        <LayoutTemplate size={26} className="text-accent" />
        <div className="flex-1">
          <p className="font-semibold text-white">Build a Masterclass page</p>
          <p className="text-sm text-soft">Registration, thank-you and replay pages for your next Masterclass.</p>
        </div>
        <Button size="sm" variant="dark" href="/studio/masterclasses">Build</Button>
      </Card>
    </div>
  );
}
