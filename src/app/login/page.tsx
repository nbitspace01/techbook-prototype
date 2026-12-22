"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, GraduationCap, Presentation } from "lucide-react";
import { Logo } from "@/components/site";
import { Button, inputCls } from "@/components/ui";

// Demo login, styled like the reference: one centred card on black.
// Two one-click choices to enter, or the mobile number + code flow underneath.
export default function Login() {
  const router = useRouter();
  const [step, setStep] = useState<"id" | "code">("id");

  const choices = [
    { icon: Presentation, title: "Continue as a Legend", sub: "I teach · manage programmes, fellows and payments", href: "/studio" },
    { icon: GraduationCap, title: "Continue as a Fellow", sub: "I learn · programmes, live sessions and community", href: "/journey" },
  ];

  return (
    <div className="hero-glow flex min-h-screen flex-col items-center px-5 py-8">
      <div className="flex justify-center">
        <Logo />
      </div>

      <div className="my-auto w-full max-w-[460px] py-10">
        <div className="rounded-[18px] border border-line bg-[#0b0b0b] p-8 shadow-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-accent">Account</p>
          <h1 className="mt-2 font-display text-[40px] uppercase leading-none text-white">Log in or sign up</h1>
          <p className="mt-3 text-sm text-soft">This is a demo. Choose how you want to enter. No password needed.</p>

          <div className="mt-7 space-y-3">
            {choices.map((c) => (
              <button
                key={c.href}
                onClick={() => router.push(c.href)}
                className="group flex w-full items-center gap-4 rounded-[12px] border border-line-strong bg-card-2 px-4 py-3.5 text-left transition-colors hover:border-accent"
              >
                <c.icon size={20} className="shrink-0 text-accent-hover" />
                <span className="flex-1">
                  <span className="block text-[15px] font-semibold text-white">{c.title}</span>
                  <span className="block text-[12px] text-muted">{c.sub}</span>
                </span>
                <ChevronRight size={18} className="text-muted group-hover:text-white" />
              </button>
            ))}
          </div>

          <div className="my-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">
            <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
          </div>

          {step === "id" ? (
            <div className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-semibold text-white">Mobile number <span className="text-accent">*</span></span>
                <div className="flex gap-2">
                  <div className="w-24 shrink-0"><select className={inputCls}><option>+91</option><option>+971</option></select></div>
                  <input className={inputCls} placeholder="98765 43210" />
                </div>
              </label>
              <Button className="w-full" size="lg" onClick={() => setStep("code")}>Continue</Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-soft">Enter the 6-digit code we sent you. (Demo: any digits work.)</p>
              <div className="flex justify-between gap-2">{[...Array(6)].map((_, i) => <input key={i} maxLength={1} className={`${inputCls} h-12 text-center text-lg`} />)}</div>
              <Button className="w-full" size="lg" onClick={() => router.push("/journey")}>Continue</Button>
              <button onClick={() => setStep("id")} className="text-sm text-muted hover:text-white">← Change number</button>
            </div>
          )}

          <p className="mt-6 text-center text-[12px] leading-relaxed text-muted">
            Applying to a programme? Just hit <Link href="/programmes" className="text-white underline decoration-accent underline-offset-4">Apply Now</Link> on it and we&apos;ll set up your account as you go.
          </p>
        </div>
      </div>
    </div>
  );
}
