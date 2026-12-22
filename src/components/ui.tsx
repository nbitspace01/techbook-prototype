"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { initials } from "@/lib/data";

import { cx } from "@/lib/cx";
export { cx };

type BtnProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "accent" | "ghost" | "dark" | "outline" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function Button({ children, href, variant = "accent", size = "md", className, onClick, type = "button" }: BtnProps) {
  const cls = cx(
    "inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition-colors whitespace-nowrap",
    size === "sm" && "px-3.5 py-2 text-[13px]",
    size === "md" && "px-5 py-2.5 text-sm",
    size === "lg" && "px-7 py-3.5 text-base",
    variant === "accent" && "bg-accent text-white hover:bg-accent-hover",
    variant === "dark" && "bg-card-2 text-white hover:bg-card-3",
    variant === "ghost" && "text-soft hover:text-white hover:bg-white/5",
    variant === "outline" && "border border-line-strong text-white hover:bg-white/5",
    variant === "light" && "bg-white text-black hover:bg-white/85",
    className,
  );
  if (href) return <Link href={href} onClick={(e) => scrollToHash(e, href)} className={cls}>{children}</Link>;
  // A button with no action of its own still answers, as it would in the real app (nothing is saved: there is no backend)
  const act = onClick ?? (type === "submit" ? undefined : (e: React.MouseEvent<HTMLButtonElement>) => demoAction(e.currentTarget));
  return <button type={type} onClick={act} className={cls}>{children}</button>;
}

/** What a button without its own action does: copy links, and say what happened in a short message */
export function demoAction(el: HTMLElement) {
  const label = (el.textContent || el.getAttribute("aria-label") || el.title || "").trim().toLowerCase();
  if (label.includes("copy") || label.includes("share")) {
    navigator.clipboard?.writeText(window.location.origin + "/legends/arjun-menon").catch(() => {});
    return notify("Link copied");
  }
  const said: [string, string][] = [
    ["save", "Saved"], ["play", "Playing the lesson"], ["new room", "Room created"], ["more options", "Edit · Duplicate · Delete"],
    ["add lesson", "Lesson added"], ["notifications", "No new notifications"], ["add image", "Choose an image"], ["attach", "Choose a file"],
    ["emoji", "Emoji picker opened"], ["share", "Link copied"], ["view", "Opening preview"], ["download", "Download started"], ["invoice", "Invoice downloaded"], ["refund", "Refund started"],
    ["invite", "Invite sent"], ["upload", "Upload started"], ["change photo", "Photo updated"], ["delete", "Deleted"],
    ["post", "Posted"], ["send for approval", "Sent to the Legend for approval"], ["join", "Joining the session…"],
    ["add to calendar", "Added to your calendar"], ["reschedule", "Reschedule request sent"], ["add module", "Module added"],
    ["connect", "Connected"], ["edit", "Opened for editing"], ["choose", "Plan selected"], ["upgrade", "Plan selected"],
    ["current plan", "This is your current plan"], ["preview", "Opening preview"], ["open", "Opened"],
  ];
  notify(said.find(([k]) => label.includes(k))?.[1] ?? "Done");
}

// A small message at the bottom of the screen ("Saved", "Link copied"…), from anywhere
const listeners = new Set<(m: string) => void>();
export function notify(message: string) {
  listeners.forEach((l) => l(message));
}
export function Toaster() {
  const [msg, setMsg] = useState<{ text: string; n: number } | null>(null);
  useEffect(() => {
    const on = (text: string) => setMsg((m) => ({ text, n: (m?.n ?? 0) + 1 }));
    listeners.add(on);
    return () => void listeners.delete(on);
  }, []);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2400);
    return () => clearTimeout(t);
  }, [msg]);
  if (!msg) return null;
  return (
    <div key={msg.n} role="status" className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-[10px] border border-line-strong bg-card-2 px-4 py-3 text-sm font-semibold text-white shadow-2xl">
      <span className="grid h-5 w-5 place-items-center rounded-full bg-accent"><Check size={12} /></span>
      {msg.text}
    </div>
  );
}

/**
 * For links to a section ("#id" or "/#id"): when that section is on the current page,
 * scroll to it ourselves. Next.js link handling and smooth scrolling otherwise stop short.
 */
export function scrollToHash(e: React.MouseEvent, href: string) {
  const i = href.indexOf("#");
  if (i < 0) return;
  const path = href.slice(0, i) || window.location.pathname;
  if (path !== window.location.pathname) return;
  const el = document.getElementById(href.slice(i + 1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", href.slice(i));
}

export function Chip({ active, children, onClick, icon }: { active?: boolean; children: React.ReactNode; onClick?: () => void; icon?: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        "inline-flex items-center gap-2 rounded-[10px] border px-4 py-2.5 text-[14px] font-medium transition-colors",
        active ? "border-cyan text-cyan" : "border-transparent bg-card-2 text-soft hover:text-white",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

export function Tabs({ tabs, value, onChange }: { tabs: { id: string; label: string; count?: number }[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="flex gap-1 border-b border-line">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={cx(
            "-mb-px border-b-2 px-4 py-3 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors",
            value === t.id ? "border-accent text-white" : "border-transparent text-muted hover:text-white",
          )}
        >
          {t.label}
          {t.count !== undefined && <span className="ml-2 rounded-full bg-card-2 px-2 py-0.5 text-[11px] text-soft">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("rounded-xl border border-line-strong bg-card", className)}>{children}</div>;
}

export function Badge({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "accent" | "ok" | "warn" | "cyan" | "danger" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
        tone === "muted" && "bg-card-2 text-soft",
        tone === "accent" && "bg-accent-soft text-accent-hover",
        tone === "ok" && "bg-ok/15 text-ok",
        tone === "warn" && "bg-warn/15 text-warn",
        tone === "cyan" && "bg-cyan/10 text-cyan",
        tone === "danger" && "bg-red-500/15 text-red-400",
      )}
    >
      {children}
    </span>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cx("text-[12px] font-semibold uppercase tracking-[0.28em] text-accent", className)}>{children}</p>;
}

/** Big condensed heading: first part white, accent part copper */
export function DisplayTitle({ white, accent, className }: { white: string; accent?: string; className?: string }) {
  return (
    <h1 className={cx("font-display uppercase leading-[0.95] tracking-[-0.01em] text-white", className)}>
      {white} {accent && <span className="text-accent">{accent}</span>}
    </h1>
  );
}

const r2 = (n: number) => Math.round(n * 100) / 100;
// Fine radial lines of the iris, worked out once (rounded so server and browser agree)
const IRIS = [...Array(48)].map((_, i) => {
  const a = (i / 48) * Math.PI * 2;
  return { x1: r2(100 + Math.cos(a) * 30), y1: r2(105 + Math.sin(a) * 30), x2: r2(100 + Math.cos(a) * (i % 4 === 0 ? 66 : 56)), y2: r2(105 + Math.sin(a) * (i % 4 === 0 ? 66 : 56)), hot: i % 8 === 0 };
});

/**
 * Stand-in for a Legend's photo: no figure, just their monogram at the centre of a fine iris
 * (copper ring, radial lines) on a soft wash of their tone. Swap for real photos later.
 */
export function Portrait({ name, tone, className, big, high }: { name: string; tone: string; className?: string; big?: boolean; high?: boolean }) {
  return (
    <div className={cx("relative overflow-hidden", className)} style={{ background: `radial-gradient(90% 70% at 50% 38%, ${tone} 0%, #121212 62%, #0a0a0a 100%)` }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <g transform={high ? "translate(0,-28)" : undefined}>
        <circle cx="100" cy="105" r="80" fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="0.6" />
        <circle cx="100" cy="105" r="66" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="0.6" />
        {IRIS.map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke={l.hot ? "#b75a44" : "#ffffff"} strokeOpacity={l.hot ? 0.9 : 0.18} strokeWidth="0.6" />
        ))}
        <circle cx="100" cy="105" r="30" fill="#0a0a0a" fillOpacity="0.55" stroke="#b75a44" strokeWidth="0.9" />
        <text x="100" y="105" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fillOpacity="0.92" fontSize={big ? 22 : 20} style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
          {initials(name)}
        </text>
        </g>
      </svg>
    </div>
  );
}

export function Avatar({ name, size = 36, tone = "#3a2c22" }: { name: string; size?: number; tone?: string }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-serif text-white/90"
      style={{ width: size, height: size, fontSize: size * 0.38, background: `linear-gradient(160deg, ${tone}, #151515)` }}
    >
      {initials(name)}
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-white">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[12px] text-muted">{hint}</span>}
    </label>
  );
}

export const inputCls =
  "w-full rounded-[10px] border border-line-strong bg-card-2 px-3.5 py-2.5 text-sm text-white placeholder:text-muted outline-none focus:border-accent";

export function Toggle({ on: initial = false }: { on?: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <button
      onClick={() => setOn(!on)}
      className={cx("relative h-6 w-11 rounded-full transition-colors", on ? "bg-accent" : "bg-card-3")}
      aria-pressed={on}
    >
      <span className={cx("absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all", on ? "left-[22px]" : "left-0.5")} />
    </button>
  );
}

export function PageHeader({ title, sub, actions, eyebrow }: { title: string; sub?: string; actions?: React.ReactNode; eyebrow?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <Eyebrow className="mb-2">{eyebrow}</Eyebrow>}
        <h1 className="font-display text-[40px] uppercase leading-none tracking-tight text-white">{title}</h1>
        {sub && <p className="mt-3 max-w-2xl text-[15px] text-soft">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <Card className="p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{label}</p>
      <p className="mt-3 font-display text-[34px] leading-none text-white">{value}</p>
      {note && <p className="mt-2 text-[12px] text-soft">{note}</p>}
    </Card>
  );
}

export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line-strong bg-card">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-line">
            {head.map((h) => (
              <th key={h} className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-0 hover:bg-white/[0.02]">
              {r.map((c, j) => (
                <td key={j} className="px-5 py-4 text-soft first:text-white">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Empty({ title, sub, action }: { title: string; sub: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-line-strong p-12 text-center">
      <p className="font-serif text-2xl text-white">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-soft">{sub}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function Search({ placeholder }: { placeholder: string }) {
  return <input placeholder={placeholder} className="w-64 max-w-full rounded-[10px] border border-line-strong bg-card-2 px-3.5 py-2.5 text-sm text-white placeholder:text-muted outline-none focus:border-accent" />;
}

export function Select({ options }: { options: string[] }) {
  return (
    <select className="w-auto rounded-[10px] border border-line-strong bg-card-2 px-3.5 py-2.5 pr-8 text-sm text-white outline-none focus:border-accent">
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}

/** Simple slide-over panel */
export function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative h-full w-full max-w-md overflow-y-auto border-l border-line-strong bg-panel p-7">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl uppercase text-white">{title}</h2>
          <button onClick={onClose} className="text-muted hover:text-white">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Thin line-art used on feature cards */
export function LineArt({ variant = 0 }: { variant?: number }) {
  const accent = "#b75a44";
  if (variant === 1)
    return (
      <svg viewBox="0 0 240 120" className="h-full w-full">
        {[...Array(12)].map((_, i) => (
          <line key={i} x1={20 + i * 18} y1="25" x2={20 + i * 18} y2="95" stroke="white" strokeOpacity="0.25" strokeWidth="0.6" />
        ))}
        <line x1="20" y1="60" x2="220" y2="60" stroke={accent} strokeWidth="1" />
        <circle cx="128" cy="60" r="3.5" fill="white" />
      </svg>
    );
  if (variant === 2)
    return (
      <svg viewBox="0 0 240 120" className="h-full w-full">
        {[...Array(28)].map((_, i) => {
          const a = (i / 28) * Math.PI;
          const r2 = (n: number) => Math.round(n * 100) / 100;
          return <line key={i} x1={r2(120 + Math.cos(a) * 30)} y1={r2(110 - Math.sin(a) * 30)} x2={r2(120 + Math.cos(a) * 85)} y2={r2(110 - Math.sin(a) * 85)} stroke={i % 5 === 0 ? accent : "white"} strokeOpacity={i % 5 === 0 ? 1 : 0.3} strokeWidth="0.7" />;
        })}
      </svg>
    );
  if (variant === 3)
    return (
      <svg viewBox="0 0 240 120" className="h-full w-full">
        {[...Array(7)].map((_, r) =>
          [...Array(13)].map((_, c) => <circle key={`${r}-${c}`} cx={12 + c * 18} cy={10 + r * 17} r={r === 3 && c === 6 ? 3.5 : 1.1} fill={r === 3 && c === 6 ? "white" : (r + c) % 7 === 0 ? accent : "white"} fillOpacity={r === 3 && c === 6 ? 1 : 0.45} />),
        )}
        <line x1="120" y1="61" x2="66" y2="27" stroke={accent} strokeWidth="0.7" />
        <line x1="120" y1="61" x2="192" y2="95" stroke={accent} strokeWidth="0.7" />
      </svg>
    );
  return (
    <svg viewBox="0 0 240 120" className="h-full w-full">
      <line x1="10" y1="60" x2="230" y2="60" stroke="white" strokeOpacity="0.3" strokeWidth="0.6" />
      <line x1="10" y1="72" x2="230" y2="72" stroke="white" strokeOpacity="0.15" strokeWidth="0.6" strokeDasharray="3 5" />
      {[40, 80, 160, 200].map((x) => (
        <circle key={x} cx={x} cy="60" r="1.8" fill="white" fillOpacity="0.5" />
      ))}
      <circle cx="120" cy="60" r="4" fill={accent} />
    </svg>
  );
}
