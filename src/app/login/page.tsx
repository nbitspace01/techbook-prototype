"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/site";
import { Button, Portrait, inputCls } from "@/components/ui";
import { MENTORS } from "@/lib/data";

export default function Login() {
  const router = useRouter();
  const [step, setStep] = useState<"id" | "code">("id");
  const [useEmail, setUseEmail] = useState(false);
  const [as, setAs] = useState<"fellow" | "master">("fellow");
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
      <div className="flex flex-col px-8 py-10 md:px-20">
        <Logo />
        <div className="my-auto w-full max-w-sm py-12">
          <h1 className="font-display text-[44px] uppercase leading-none text-white">Log <span className="text-accent">In</span></h1>
          <div className="mt-6 inline-flex rounded-[10px] bg-card-2 p-1 text-sm">
            {(["fellow", "master"] as const).map((r) => (
              <button key={r} onClick={() => setAs(r)} className={`rounded-lg px-4 py-1.5 font-medium ${as === r ? "bg-black text-white" : "text-muted"}`}>
                {r === "fellow" ? "I'm a Fellow" : "I'm a Legend"}
              </button>
            ))}
          </div>
          {step === "id" ? (
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-semibold text-white">{useEmail ? "Email" : "Mobile number"}</span>
                {useEmail ? (
                  <input className={inputCls} placeholder="you@example.com" />
                ) : (
                  <div className="flex gap-2">
                    <select className={`${inputCls} w-24`}><option>+91</option><option>+971</option></select>
                    <input className={inputCls} placeholder="98765 43210" />
                  </div>
                )}
              </label>
              <button onClick={() => setUseEmail(!useEmail)} className="text-sm font-semibold text-accent-hover">{useEmail ? "Use mobile number instead" : "Use email instead"}</button>
              <Button className="w-full" size="lg" onClick={() => setStep("code")}>Send Code</Button>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <p className="text-sm text-soft">Enter the 6-digit code we sent you.</p>
              <div className="flex gap-2">
                {[...Array(6)].map((_, i) => <input key={i} maxLength={1} className={`${inputCls} h-12 w-12 text-center text-lg`} />)}
              </div>
              <Button className="w-full" size="lg" onClick={() => router.push(as === "master" ? "/studio" : "/journey")}>Continue</Button>
              <button onClick={() => setStep("id")} className="text-sm text-muted hover:text-white">← Change number</button>
            </div>
          )}
          <p className="mt-10 text-sm text-soft">New here? <Link href="/register" className="font-semibold text-white underline decoration-accent underline-offset-4">Create an account</Link></p>
          <p className="mt-2 text-sm text-soft">Not sure yet? <Link href="/legends/arjun-menon" className="font-semibold text-white underline decoration-accent underline-offset-4">Book a free Dialogue</Link></p>
        </div>
      </div>
    </div>
  );
}
