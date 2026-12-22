"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Info, Mail, Smartphone } from "lucide-react";
import { Logo } from "@/components/site";
import { Button } from "@/components/ui";

// The same log in as the real app (openslate-web-app (auth)/login): mobile number → Send code → 6-digit code → Log in,
// with "Use email instead". Used twice, as there: the main log in (/login, for Legends → Studio, with "New here?") and a
// Legend's own log in for their Fellows (/legends/<handle>/login → the Fellow side, with no "New here?": Fellows get
// their account when they enrol). Demo: any valid number or email gets "a code", and any 6 digits log in.

type By = "phone" | "email";

const nationalNumber = (text: string) => {
  const d = text.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return d.slice(2);
  if (d.length === 11 && d.startsWith("0")) return d.slice(1);
  return d;
};
const showMobile = (n: string) => `+91 ${n.slice(0, 5)} ${n.slice(5)}`;

const fieldCls = "flex items-center rounded-[10px] border bg-card-2 transition-colors focus-within:border-accent";
const outlineBtn =
  "flex w-full items-center justify-center gap-2 rounded-[10px] border border-line-strong bg-card-2 py-3 text-sm font-semibold text-white transition-colors hover:border-accent";
const linkCls = "text-white underline decoration-accent underline-offset-4";

function Or() {
  return (
    <div className="my-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">
      <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
    </div>
  );
}

export function LoginFlow({ name, home, newHere }: { name: string; home: string; newHere?: boolean }) {
  const router = useRouter();
  const [by, setBy] = useState<By>("phone");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  useEffect(() => {
    document.title = `Log in · ${name}`;
  }, [name]);

  const swap = (next: By = by === "phone" ? "email" : "phone") => {
    setBy(next);
    setError(null);
    setSentTo(null);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (by === "phone") {
      const n = nationalNumber(phone);
      if (!/^[6-9]\d{9}$/.test(n)) return setError("Enter a 10-digit mobile number");
      setSentTo(showMobile(n));
    } else {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Enter an email, like name@example.com");
      setSentTo(email.trim());
    }
    setError(null);
  };

  return (
    <div className="hero-glow flex min-h-screen flex-col items-center px-5 py-8">
      <Logo />

      <main className="my-auto w-full max-w-[440px] py-10">
        <div className="rounded-[18px] border border-line bg-[#0b0b0b] p-8 shadow-2xl">
          {sentTo ? (
            <CodeStep
              where={sentTo}
              onChange={() => setSentTo(null)}
              onDone={() => router.push(home)}
              byPhone={by === "phone"}
              otherWay={() => swap()}
            />
          ) : (
            <>
              <h1 className="font-display text-[38px] uppercase leading-none text-white">Log in to {name}</h1>
              <p className="mt-3 text-sm text-soft">{by === "phone" ? "We’ll text you a 6-digit code." : "We’ll email you a 6-digit code."}</p>

              <form className="mt-7 space-y-3" onSubmit={submit} noValidate>
                {by === "phone" ? (
                  <>
                    <label htmlFor="lg-phone" className="block text-[13px] font-semibold text-white">Mobile number</label>
                    <div className={`${fieldCls} ${error ? "border-red-500/70" : "border-line-strong"}`}>
                      <span className="flex items-center gap-1.5 border-r border-line px-3.5 py-3 text-sm text-soft">
                        <span className="rounded bg-white/10 px-1 text-[10px] font-bold text-white">IN</span> +91
                      </span>
                      <input
                        id="lg-phone"
                        type="tel"
                        inputMode="numeric"
                        placeholder="98765 43210"
                        maxLength={16}
                        autoFocus
                        value={phone}
                        onChange={(e) => { setPhone(e.target.value.replace(/[^\d +]/g, "")); setError(null); }}
                        className="w-full bg-transparent px-3.5 py-3 text-sm text-white outline-none placeholder:text-muted"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <label htmlFor="lg-email" className="block text-[13px] font-semibold text-white">Email</label>
                    <div className={`${fieldCls} ${error ? "border-red-500/70" : "border-line-strong"}`}>
                      <input
                        id="lg-email"
                        type="email"
                        placeholder="name@example.com"
                        autoFocus
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(null); }}
                        className="w-full bg-transparent px-3.5 py-3 text-sm text-white outline-none placeholder:text-muted"
                      />
                    </div>
                  </>
                )}

                {error ? (
                  <p role="alert" className="text-[13px] text-red-400">{error}</p>
                ) : (
                  by === "phone" && (
                    <p className="flex items-center gap-2 text-[13px] text-muted"><Info size={15} /> Indian mobile numbers only, for now.</p>
                  )
                )}

                <Button type="submit" size="lg" className="mt-2 w-full">Send code</Button>
              </form>

              <Or />

              <button type="button" onClick={() => swap()} className={outlineBtn}>
                {by === "phone" ? <Mail size={17} /> : <Smartphone size={17} />}
                {by === "phone" ? "Use email instead" : "Use mobile number instead"}
              </button>

              {newHere && (
                <p className="mt-6 text-center text-[13px] leading-relaxed text-muted">
                  <strong className="text-white">New here?</strong> Every account starts with a free call, where we learn what you need and set it all up.{" "}
                  <a href="#" className={linkCls}>Book a free call</a>
                </p>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

/** Six boxes; logs in as soon as the sixth digit goes in, or with the button. Resend after 30 s. */
function CodeStep({ where, onChange, onDone, byPhone, otherWay }: {
  where: string; onChange: () => void; onDone: () => void; byPhone: boolean; otherWay: () => void;
}) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState<string | null>(null);
  const [left, setLeft] = useState(30);
  const [resent, setResent] = useState(false);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  const set = (i: number, v: string) => {
    const d = v.replace(/\D/g, "");
    const next = [...digits];
    if (d.length > 1) d.slice(0, 6 - i).split("").forEach((c, k) => (next[i + k] = c));
    else next[i] = d;
    setDigits(next);
    setError(null);
    if (next.every(Boolean)) onDone();
    else if (d) boxes.current[Math.min(i + d.length, 5)]?.focus();
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (digits.some((c) => !c)) return setError("Enter the 6-digit code");
    onDone();
  };

  return (
    <>
      <h1 className="font-display text-[38px] uppercase leading-none text-white">Enter the 6-digit code</h1>
      <p className="mt-3 text-sm text-soft">
        Sent to <strong className="text-white">{where}</strong>.{" "}
        <button type="button" onClick={onChange} className={linkCls}>Change</button>
      </p>

      <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
        <div className="flex justify-between gap-2">
          {digits.map((c, i) => (
            <input
              key={i}
              ref={(el) => { boxes.current[i] = el; }}
              value={c}
              autoFocus={i === 0}
              inputMode="numeric"
              aria-label={`Digit ${i + 1}`}
              onChange={(e) => set(i, e.target.value)}
              onKeyDown={(e) => { if (e.key === "Backspace" && !c && i > 0) boxes.current[i - 1]?.focus(); }}
              className={`h-14 w-full min-w-0 rounded-[10px] border bg-card-2 text-center text-xl font-semibold text-white outline-none focus:border-accent ${error ? "border-red-500/70" : "border-line-strong"}`}
            />
          ))}
        </div>
        {error && <p role="alert" className="text-[13px] text-red-400">{error}</p>}
        <Button type="submit" size="lg" className="w-full">Log in</Button>
      </form>

      <p className="mt-5 text-center text-[13px] text-muted" aria-live="polite">
        {left > 0 ? (
          <>{resent ? "New code sent. " : ""}Resend code in 0:{String(left).padStart(2, "0")}</>
        ) : (
          <button type="button" onClick={() => { setLeft(30); setResent(true); }} className={linkCls}>Resend code</button>
        )}
      </p>

      <Or />
      <button type="button" onClick={otherWay} className={outlineBtn}>
        {byPhone ? <Mail size={17} /> : <Smartphone size={17} />}
        {byPhone ? "Use email instead" : "Use mobile number instead"}
      </button>
    </>
  );
}
