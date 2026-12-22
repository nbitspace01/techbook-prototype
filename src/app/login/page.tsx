"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, GraduationCap, Presentation } from "lucide-react";
import { Logo } from "@/components/site";
import { Button, Portrait, inputCls } from "@/components/ui";
import { MENTORS } from "@/lib/data";

// Demo login: one click to enter as a teacher (Legend) or a learner (Fellow).
// The real flow (mobile number + 6-digit code) is kept below, folded away.
export default function Login() {
  const router = useRouter();
  const [showPhone, setShowPhone] = useState(false);
  const [step, setStep] = useState<"id" | "code">("id");
  const [as, setAs] = useState<"fellow" | "legend">("legend");

  const choices = [
    {
      who: "legend" as const,
      icon: Presentation,
      title: "I teach",
      tag: "Legend view",
      text: "Manage your programmes, students, live sessions and payments.",
      href: "/studio",
    },
    {
      who: "fellow" as const,
      icon: GraduationCap,
      title: "I learn",
      tag: "Fellow view",
      text: "See your programmes, lessons, live sessions and community.",
      href: "/journey",
    },
  ];

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="relative hidden md:block">
        <div className="grid h-full grid-cols-3">
          {MENTORS.map((m) => <Portrait key={m.handle} name={m.name} tone={m.tone} className="h-full border-r border-black" />)}
        </div>
        <div className="fade-bottom absolute inset-0" />
        <div className="absolute bottom-14 left-12 right-12">
          <h2 className="font-display text-[56px] leading-none text-white">Become <span className="text-accent">Legendary</span></h2>
          <p className="mt-3 text-soft">Months with a Legend. Every session live.</p>
        </div>
      </div>

      <div className="flex flex-col px-8 py-10 md:px-16">
        <Logo />
        <div className="my-auto w-full max-w-md py-10">
          <h1 className="font-display text-[44px] uppercase leading-none text-white">Log <span className="text-accent">In</span></h1>
          <p className="mt-3 text-soft">This is a demo. Choose one to enter. No password needed.</p>

          <div className="mt-8 space-y-4">
            {choices.map((c) => (
              <button
                key={c.who}
                onClick={() => router.push(c.href)}
                className="group flex w-full items-center gap-5 rounded-[18px] border border-line-strong bg-card p-6 text-left transition-colors hover:border-accent hover:bg-accent-soft"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                  <c.icon size={26} />
                </span>
                <span className="flex-1">
                  <span className="flex items-center gap-2">
                    <span className="text-xl font-bold text-white">{c.title}</span>
                    <span className="rounded-md bg-card-2 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-soft">{c.tag}</span>
                  </span>
                  <span className="mt-1 block text-sm text-soft">{c.text}</span>
                </span>
                <ArrowRight className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </button>
            ))}
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <button onClick={() => setShowPhone(!showPhone)} className="text-sm font-semibold text-muted hover:text-white">
              {showPhone ? "− Hide" : "+ Or log in with mobile number"}
            </button>
            {showPhone && (
              <div className="mt-4 space-y-4">
                <div className="inline-flex rounded-[10px] bg-card-2 p-1 text-sm">
                  {(["legend", "fellow"] as const).map((r) => (
                    <button key={r} onClick={() => setAs(r)} className={`rounded-lg px-4 py-1.5 font-medium ${as === r ? "bg-black text-white" : "text-muted"}`}>
                      {r === "legend" ? "I teach" : "I learn"}
                    </button>
                  ))}
                </div>
                {step === "id" ? (
                  <>
                    <div className="flex gap-2">
                      <select className={`${inputCls} w-24`}><option>+91</option><option>+971</option></select>
                      <input className={inputCls} placeholder="Any number works" />
                    </div>
                    <Button className="w-full" onClick={() => setStep("code")}>Send Code</Button>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-soft">Type any 6 digits (or leave empty).</p>
                    <div className="flex gap-2">{[...Array(6)].map((_, i) => <input key={i} maxLength={1} className={`${inputCls} h-12 w-12 text-center text-lg`} />)}</div>
                    <Button className="w-full" onClick={() => router.push(as === "legend" ? "/studio" : "/journey")}>Continue</Button>
                  </>
                )}
              </div>
            )}
          </div>

          <p className="mt-8 text-sm text-soft">New here? <Link href="/register" className="font-semibold text-white underline decoration-accent underline-offset-4">Create an account</Link></p>
        </div>
      </div>
    </div>
  );
}
