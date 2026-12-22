"use client";

// Enrolment (was checkout): offering details on the left, applicant form on the right.
import { useState } from "react";
import { useParams } from "next/navigation";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site";
import { Button, Field, Portrait, inputCls } from "@/components/ui";
import { inr, mentorOf, programme } from "@/lib/data";

export default function Enrol() {
  const { slug } = useParams<{ slug: string }>();
  const p = programme(slug) ?? programme("modern-cataract-practice")!;
  const m = mentorOf(p.mentor);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [done, setDone] = useState(false);
  const discount = applied ? Math.round(p.price * 0.1) : 0;
  const gst = Math.round((p.price - discount) * 0.18);

  if (done)
    return (
      <SiteShell bare>
        <div className="hero-glow mx-auto max-w-xl px-6 py-28 text-center">
          <CheckCircle2 size={56} className="mx-auto text-accent" />
          <h1 className="mt-6 font-display text-[48px] uppercase leading-none text-white">Welcome to the <span className="text-accent">Cohort</span></h1>
          <p className="mt-5 text-soft">Your place in {p.title.join(" ")} is confirmed. {m.name} will see you at your first Dialogue. Details are on their way to your email.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button href="/journey">Go to My Journey</Button>
            <Button href="/" variant="dark">Back to Home</Button>
          </div>
        </div>
      </SiteShell>
    );

  return (
    <SiteShell bare>
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-12 md:grid-cols-[1fr_460px]">
        <section>
          <div className="overflow-hidden rounded-[18px] border border-line-strong">
            <Portrait name={m.name} tone={m.tone} className="aspect-[16/9]" big />
          </div>
          <p className="mt-7 text-[12px] font-semibold uppercase tracking-[0.25em] text-accent">{p.specialty}</p>
          <h1 className="mt-2 font-serif text-[40px] leading-tight text-white">{p.title.join(" ")}</h1>
          <p className="mt-1 text-soft">with {m.name}</p>
          <p className="mt-5 max-w-xl text-soft">{p.summary}</p>
          <ul className="mt-6 space-y-2">
            {p.outcomes.map((o) => <li key={o} className="flex gap-3 text-sm text-soft"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{o}</li>)}
          </ul>
        </section>
        <section className="rounded-[18px] border border-line-strong bg-card p-7">
          <h2 className="font-display text-[28px] uppercase text-white">Apply</h2>
          <p className="mt-1 text-sm text-soft">Share a few details to reserve your seat.</p>
          <div className="mt-6 space-y-4">
            <Field label="Full name"><input className={inputCls} placeholder="Dr. Nisha Varma" /></Field>
            <Field label="Email" hint={emailSent ? "We sent a 6-digit code to your email." : undefined}>
              <div className="flex gap-2">
                <input className={inputCls} placeholder="you@example.com" />
                <Button variant="dark" onClick={() => setEmailSent(true)}>{emailSent ? "Resend" : "Verify"}</Button>
              </div>
            </Field>
            {emailSent && <Field label="Email code"><input className={inputCls} placeholder="••••••" /></Field>}
            <Field label="Mobile number">
              <div className="flex gap-2">
                <select className={`${inputCls} w-24`}><option>+91</option><option>+971</option><option>+44</option></select>
                <input className={inputCls} placeholder="98765 43210" />
              </div>
            </Field>
            <Field label="Your current practice"><input className={inputCls} placeholder="e.g. Consultant ophthalmologist, 6 years, Thrissur" /></Field>
            <Field label="What draws you to this programme?"><textarea rows={3} className={inputCls} /></Field>
            <Field label="Privilege code">
              <div className="flex gap-2">
                <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} className={inputCls} placeholder="FOUNDER10" />
                <Button variant="dark" onClick={() => setApplied(code.length > 2)}>Apply</Button>
              </div>
            </Field>
            {applied && <p className="text-sm text-ok">Privilege {code} applied: 10% off</p>}
          </div>
          <div className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
            <div className="flex justify-between text-soft"><span>Programme fee</span><span>{inr(p.price)}</span></div>
            {applied && <div className="flex justify-between text-ok"><span>Privilege</span><span>−{inr(discount)}</span></div>}
            <div className="flex justify-between text-soft"><span>GST (18%)</span><span>{inr(gst)}</span></div>
            <div className="flex justify-between pt-2 text-base font-semibold text-white"><span>Total</span><span>{inr(p.price - discount + gst)}</span></div>
          </div>
          <Button className="mt-6 w-full" size="lg" onClick={() => setDone(true)}>Reserve My Seat</Button>
          <p className="mt-4 flex items-center justify-center gap-2 text-[12px] text-muted"><ShieldCheck size={14} /> Secure payment · UPI · Cards · Net banking</p>
        </section>
      </div>
    </SiteShell>
  );
}
