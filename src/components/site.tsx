"use client";

import Link from "next/link";
import { useState } from "react";
import { Compass, LineChart, Sparkles, User, Menu, X } from "lucide-react";
import { BRAND } from "@/lib/data";
import { cx, scrollToHash } from "./ui";

export function Logo({ compact }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${BRAND.name}: home`}>
      <span className="flex h-10 items-center gap-[3px]">
        <span className="h-9 w-[3px] rounded-full bg-white" />
        <span className="h-9 w-[3px] rounded-full bg-white" />
        <span className="h-5 w-[3px] self-end rounded-full bg-accent" />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block font-serif text-[17px] text-white">Legends</span>
          <span className="block font-serif text-[17px] text-white">of Medicine</span>
          <span className="mt-0.5 block border-t border-line-strong pt-0.5 text-[8px] font-semibold uppercase tracking-[0.35em] text-muted">Ophthalmology</span>
        </span>
      )}
    </Link>
  );
}

const NAV = [
  { label: "Legends", href: "/legends" },
  { label: "Programmes", href: "/programmes" },
  { label: "Access", href: "/#the-way-in" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-black/90 backdrop-blur">
      <nav className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-6">
        <Logo />
        <ul className="hidden items-center gap-12 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} onClick={(e) => scrollToHash(e, n.href)} className="text-[15px] font-medium uppercase tracking-[0.08em] text-white/90 hover:text-white">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/#outlook" onClick={(e) => scrollToHash(e, "/#outlook")} title="Practice Outlook: size your future practice" className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan/15 text-cyan shadow-[0_0_18px_rgba(0,192,232,0.45)]">
            <LineChart size={17} />
          </Link>
          <Link href="/programmes" title="Case Room: practise on a live case" className="flex h-10 w-10 items-center justify-center rounded-full bg-card-2 text-white">
            <Compass size={17} />
          </Link>
          <span title="Ask a Legend: coming soon" className="flex h-10 w-10 items-center justify-center rounded-full bg-card-2 text-accent-hover">
            <Sparkles size={17} />
          </span>
          <Link href="/login" className="ml-3 inline-flex items-center gap-2 rounded-[10px] bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover">
            <User size={16} /> Log in
          </Link>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-line px-6 py-4 md:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={(e) => { setOpen(false); scrollToHash(e, n.href); }} className="block py-3 text-sm uppercase tracking-[0.1em] text-white">
              {n.label}
            </Link>
          ))}
          <Link href="/login" className="block py-3 text-sm uppercase tracking-[0.1em] text-accent">Log in</Link>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-5 max-w-sm text-sm text-soft">An institution created to give practising doctors direct, months-long access to the Legends who shaped their field.</p>
        </div>
        <div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Explore</p>
          {["Legends", "Programmes", "Practice Outlook", "Case Room"].map((l) => (
            <p key={l} className="py-1.5 text-sm text-soft hover:text-white">{l}</p>
          ))}
        </div>
        <div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">Company</p>
          {["About", "Speak to Concierge", "Privacy Policy", "Terms"].map((l) => (
            <p key={l} className="py-1.5 text-sm text-soft hover:text-white">{l}</p>
          ))}
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-[12px] text-muted">© 2026 Legends of Medicine · Prototype with sample data</div>
    </footer>
  );
}

export function SiteShell({ children, bare }: { children: React.ReactNode; bare?: boolean }) {
  return (
    <div className={cx("flex min-h-screen flex-col")}>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      {!bare && <SiteFooter />}
    </div>
  );
}
