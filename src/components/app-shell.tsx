"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell, BookOpen, PanelLeftClose, PanelLeftOpen, CalendarDays, CreditCard, ChevronDown, FileSignature, HardDrive,
  LogOut, MonitorPlay, Radio, Receipt, Search, Settings, Store, TicketPercent, User, Video, Compass,
} from "lucide-react";
import { Logo } from "./site";
import { Avatar, cx } from "./ui";
import { FELLOW, ME } from "@/lib/data";

type Item = { label: string; href: string; icon: React.ElementType; badge?: string };
type Group = { label: string; icon: React.ElementType; items: { label: string; href: string }[] };

const STUDIO_MAIN: Item[] = [
  { label: "Dialogues", href: "/studio/dialogues", icon: Video },
  { label: "Masterclasses", href: "/studio/masterclasses", icon: MonitorPlay },
  { label: "Live Sessions", href: "/studio/live-sessions", icon: Radio },
  { label: "Programmes", href: "/studio/programmes", icon: BookOpen },
  { label: "Showcase", href: "/studio/showcase", icon: Store, badge: "Live" },
];
const STUDIO_BUSINESS: Item[] = [
  { label: "Agreements", href: "/studio/agreements", icon: FileSignature },
  { label: "Privileges", href: "/studio/privileges", icon: TicketPercent },
  { label: "Enrolments", href: "/studio/enrolments", icon: Receipt },
];
// Only what the real app has switched on (NEXT_PUBLIC_FEATURES). Its hidden modules (Get Started, Customers,
// Payments, Billing & Plans, Automation) are left out here too; their pages still exist but no menu points to them.
const STUDIO_GROUPS: Group[] = [];

const STUDIO_TABS = [
  { label: "Circle", href: "/studio/circle" },
  { label: "Correspondence", href: "/studio/correspondence", dot: true },
  { label: "Programmes", href: "/studio/programmes" },
];
const JOURNEY_TABS = [
  { label: "Circle", href: "/journey/circle" },
  { label: "Programmes", href: "/journey/programmes" },
  { label: "Live Sessions", href: "/journey/live-sessions" },
];

function TopBar({ mode }: { mode: "studio" | "journey" }) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const tabs = mode === "studio" ? STUDIO_TABS : JOURNEY_TABS;
  const who = mode === "studio" ? { name: ME.name, email: "arjun@legendsofmedicine.com", tone: ME.tone } : { name: FELLOW.name, email: FELLOW.email, tone: "#2f3d4a" };
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-line bg-black/95 px-5 backdrop-blur">
      <Logo />
      <nav className="hidden items-center gap-9 md:flex">
        {tabs.map((t) => {
          const active = path.startsWith(t.href) || (t.label === "Studio" && path.startsWith("/studio") && !tabs.slice(1).some((x) => path.startsWith(x.href)));
          return (
            <Link key={t.href} href={t.href} className={cx("relative py-6 text-[13px] font-medium uppercase tracking-[0.12em]", active ? "text-white" : "text-muted hover:text-white")}>
              {t.label}
              {"dot" in t && t.dot === true && <span className="absolute -right-2.5 top-5 h-1.5 w-1.5 rounded-full bg-accent" />}
              {active && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center gap-4">
        {mode === "studio" && (
          <button className="relative flex h-9 w-9 items-center justify-center rounded-full bg-card-2 text-white">
            <Bell size={16} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
          </button>
        )}
        <div className="relative">
          <button onClick={() => setMenu(!menu)} className="flex items-center gap-2">
            <Avatar name={who.name} tone={who.tone} size={34} />
            <ChevronDown size={14} className="text-muted" />
          </button>
          {menu && (
            <div className="absolute right-0 top-12 w-64 rounded-xl border border-line-strong bg-panel p-2 shadow-2xl">
              <div className="border-b border-line px-3 pb-3 pt-2">
                <p className="text-sm font-semibold text-white">{who.name}</p>
                <p className="text-[12px] text-muted">{who.email}</p>
              </div>
              {mode === "journey" && (
                <>
                  <Link href="/journey/transactions" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-soft hover:bg-white/5"><CreditCard size={15} /> Transactions</Link>
                  <Link href="/journey/profile" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-soft hover:bg-white/5"><User size={15} /> My Journey</Link>
                </>
              )}
              {mode === "studio" && <Link href="/journey/circle" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-soft hover:bg-white/5"><Compass size={15} /> View as Fellow</Link>}
              {mode === "journey" && <Link href="/studio/dialogues" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-soft hover:bg-white/5"><Compass size={15} /> View as Legend</Link>}
              <Link href="/login" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-soft hover:bg-white/5"><LogOut size={15} /> Sign out</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function NavLink({ item, collapsed }: { item: Item; collapsed: boolean }) {
  const path = usePathname();
  const active = path === item.href || path.startsWith(item.href + "/");
  return (
    <Link
      href={item.href}
      title={item.label}
      className={cx(
        "flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] transition-colors",
        active ? "bg-accent-soft text-white" : "text-soft hover:bg-white/5 hover:text-white",
      )}
    >
      <item.icon size={17} className={active ? "text-accent-hover" : ""} />
      {!collapsed && <span className="flex-1">{item.label}</span>}
      {!collapsed && item.badge && <span className="rounded-md bg-ok/15 px-1.5 py-0.5 text-[10px] font-bold uppercase text-ok">{item.badge}</span>}
    </Link>
  );
}

function GroupLink({ g, collapsed }: { g: Group; collapsed: boolean }) {
  const path = usePathname();
  const active = g.items.some((i) => path.startsWith(i.href));
  const [open, setOpen] = useState(active);
  return (
    <div>
      <button onClick={() => setOpen(!open)} className={cx("flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px]", active ? "text-white" : "text-soft hover:bg-white/5 hover:text-white")}>
        <g.icon size={17} className={active ? "text-accent-hover" : ""} />
        {!collapsed && <span className="flex-1 text-left">{g.label}</span>}
        {!collapsed && <ChevronDown size={14} className={cx("transition-transform", open && "rotate-180")} />}
      </button>
      {open && !collapsed && (
        <div className="ml-[22px] border-l border-line pl-3">
          {g.items.map((i) => (
            <Link key={i.href} href={i.href} className={cx("block rounded-lg px-3 py-2 text-[13px]", path.startsWith(i.href) ? "text-accent-hover" : "text-muted hover:text-white")}>
              {i.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <aside className={cx("sticky top-[68px] hidden h-[calc(100vh-68px)] shrink-0 flex-col border-r border-line bg-panel md:flex", collapsed ? "w-[72px]" : "w-[248px]")}>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        {/* Top row: search, and an icon-only button that hides or shows the menu names */}
        <div className={cx("mb-4 flex items-center gap-2", collapsed && "justify-center")}>
          {!collapsed && (
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-2.5 text-muted" />
              <input placeholder="Search Studio" className="w-full rounded-[10px] border border-line bg-card px-8 py-2 text-[13px] text-white placeholder:text-muted outline-none focus:border-accent" />
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Show menu" : "Hide menu"}
            aria-label={collapsed ? "Show menu" : "Hide menu"}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-line bg-card text-soft transition-colors hover:border-accent hover:text-white"
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
        </div>
        {!collapsed && <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">Offerings</p>}
        <div className="space-y-0.5">{STUDIO_MAIN.map((i) => <NavLink key={i.href} item={i} collapsed={collapsed} />)}</div>
        <div className="my-4 h-px bg-line" />
        {!collapsed && <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">Practice</p>}
        <div className="space-y-0.5">{STUDIO_BUSINESS.map((i) => <NavLink key={i.href} item={i} collapsed={collapsed} />)}</div>
        {STUDIO_GROUPS.length > 0 && (
          <>
            <div className="my-4 h-px bg-line" />
            <div className="space-y-0.5">{STUDIO_GROUPS.map((g) => <GroupLink key={g.label} g={g} collapsed={collapsed} />)}</div>
          </>
        )}
      </div>
      <div className="space-y-0.5 border-t border-line px-3 py-3">
        <NavLink item={{ label: "Calendar", href: "/studio/calendar", icon: CalendarDays }} collapsed={collapsed} />
        <NavLink item={{ label: "Vault", href: "/studio/vault", icon: HardDrive }} collapsed={collapsed} />
        <NavLink item={{ label: "Settings", href: "/studio/settings", icon: Settings }} collapsed={collapsed} />
      </div>
    </aside>
  );
}

/** Thin strip at the very top: which view this is, and a one-click switch */
function ViewStrip({ mode }: { mode: "studio" | "journey" }) {
  const teach = mode === "studio";
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-accent px-4 py-1.5 text-[13px] text-white">
      <span>
        Demo · You are viewing as <b>{teach ? "Teacher (Legend)" : "Learner (Fellow)"}</b>
      </span>
      <Link href={teach ? "/journey/circle" : "/studio/dialogues"} className="rounded-md bg-black/25 px-2.5 py-0.5 font-semibold hover:bg-black/40">
        Switch to {teach ? "Learner" : "Teacher"} view
      </Link>
      <Link href="/" className="underline underline-offset-2 hover:text-white/80">Back to website</Link>
    </div>
  );
}

export function StudioShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <ViewStrip mode="studio" />
      <TopBar mode="studio" />
      <div className="flex">
        <Sidebar />
        <main className="min-w-0 flex-1 px-6 py-10 md:px-12">{children}</main>
      </div>
    </div>
  );
}

export function JourneyShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <ViewStrip mode="journey" />
      <TopBar mode="journey" />
      <main className="mx-auto max-w-[1200px] px-6 py-10">{children}</main>
    </div>
  );
}

