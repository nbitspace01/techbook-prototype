"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/site";
import { Button, Field, inputCls } from "@/components/ui";

export default function Register() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  return (
    <div className="hero-glow flex min-h-screen flex-col items-center px-6 py-10">
      <div className="w-full max-w-[1200px]"><Logo /></div>
      <div className="my-auto w-full max-w-md py-12">
        <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-accent">Step {step} of 3</p>
        <h1 className="mt-3 font-display text-[44px] uppercase leading-none text-white">Create your <span className="text-accent">account</span></h1>
        <div className="mt-8 rounded-[18px] border border-line-strong bg-card p-7">
          {step === 1 && (
            <div className="space-y-4">
              <Field label="Mobile number" hint="We'll text you a 6-digit code.">
                <div className="flex gap-2">
                  <select className={`${inputCls} w-24`}><option>+91</option></select>
                  <input className={inputCls} placeholder="98765 43210" />
                </div>
              </Field>
              <Button className="w-full" onClick={() => setStep(2)}>Send Code</Button>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-soft">Enter the code sent to +91 98765 43210</p>
              <div className="flex gap-2">{[...Array(6)].map((_, i) => <input key={i} maxLength={1} className={`${inputCls} h-12 w-12 text-center`} />)}</div>
              <Button className="w-full" onClick={() => setStep(3)}>Verify</Button>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <p className="font-semibold text-white">A few more details</p>
              <Field label="Full name"><input className={inputCls} placeholder="Dr. Meera Joshi" /></Field>
              <Field label="Email" hint="We'll confirm this with a code too."><input className={inputCls} placeholder="you@example.com" /></Field>
              <Field label="Specialty"><input className={inputCls} placeholder="e.g. Cataract & Refractive" /></Field>
              <Button className="w-full" onClick={() => router.push("/journey")}>Create Account</Button>
            </div>
          )}
        </div>
        <p className="mt-6 text-center text-sm text-soft">Already have an account? <Link href="/login" className="font-semibold text-white underline decoration-accent underline-offset-4">Log in</Link></p>
      </div>
    </div>
  );
}
