"use client";

import { useState } from "react";
import { User, Landmark, Users, MessageCircle, Palette } from "lucide-react";
import { Avatar, Badge, Button, Card, Field, PageHeader, cx, inputCls } from "@/components/ui";
import { ME } from "@/lib/data";

const MENU = [
  { id: "account", label: "Account", icon: User },
  { id: "payment", label: "Payment details", icon: Landmark },
  { id: "team", label: "Team", icon: Users },
  { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
  { id: "white", label: "White label", icon: Palette },
];

export default function Settings() {
  const [s, setS] = useState("account");
  return (
    <div className="max-w-[1080px]">
      <PageHeader title="Settings" />
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <nav className="space-y-0.5">
          {MENU.map((m) => (
            <button key={m.id} onClick={() => setS(m.id)} className={cx("flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm", s === m.id ? "bg-accent-soft text-white" : "text-soft hover:bg-white/5")}>
              <m.icon size={16} /> {m.label}
            </button>
          ))}
        </nav>
        <div className="space-y-5">
          {s === "account" && (
            <>
              <Card className="p-6">
                <p className="mb-5 font-semibold text-white">Profile</p>
                <div className="flex items-center gap-4"><Avatar name={ME.name} tone={ME.tone} size={64} /><Button size="sm" variant="dark">Change photo</Button></div>
                <div className="mt-5 max-w-md"><Field label="Name"><input className={inputCls} defaultValue={ME.name} /></Field></div>
              </Card>
              <Card className="space-y-4 p-6">
                <p className="font-semibold text-white">Sign-in details</p>
                <Field label="Email"><div className="flex items-center gap-3"><input className={inputCls} defaultValue="arjun@legendsofmedicine.com" /><Badge tone="ok">Verified</Badge></div></Field>
                <Field label="Phone number" hint="Changing it needs a one-time code."><div className="flex items-center gap-3"><input className={inputCls} defaultValue="+91 98470 12345" /><Badge tone="ok">Verified</Badge></div></Field>
              </Card>
              <Card className="border-red-500/30 p-6">
                <p className="font-semibold text-red-400">Delete account</p>
                <p className="mt-1 text-sm text-soft">This removes your Studio, programmes and fellows&apos; access.</p>
                <Button size="sm" variant="outline" className="mt-4">Delete account</Button>
              </Card>
            </>
          )}
          {s === "payment" && (
            <Card className="space-y-4 p-6">
              <p className="font-semibold text-white">Payment details</p>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="PAN"><input className={inputCls} placeholder="ABCDE1234F" /></Field>
                <Field label="GSTIN"><input className={inputCls} placeholder="Optional" /></Field>
                <Field label="Account holder"><input className={inputCls} /></Field>
                <Field label="IFSC"><input className={inputCls} /></Field>
                <div className="md:col-span-2"><Field label="Address"><textarea rows={2} className={inputCls} /></Field></div>
              </div>
              <Button>Save</Button>
            </Card>
          )}
          {s === "team" && (
            <Card className="p-6">
              <div className="flex items-center justify-between"><p className="font-semibold text-white">Team</p><Button size="sm">Invite</Button></div>
              {["Priya S. · Programme Manager", "Karthik R. · Concierge"].map((t) => <div key={t} className="mt-4 flex items-center gap-3 text-sm text-soft"><Avatar name={t} size={32} />{t}</div>)}
            </Card>
          )}
          {s === "whatsapp" && <Card className="p-6"><p className="font-semibold text-white">WhatsApp</p><p className="mt-2 text-sm text-soft">Connect your WhatsApp Business number to send reminders and templates.</p><Button className="mt-4" size="sm">Connect</Button></Card>}
          {s === "white" && (
            <Card className="space-y-4 p-6">
              <p className="font-semibold text-white">White label</p>
              <Field label="Brand colour"><div className="flex items-center gap-3"><span className="h-9 w-9 rounded-lg bg-accent" /><input className={inputCls} defaultValue="#B75A44" /></div></Field>
              <Field label="Custom domain"><input className={inputCls} defaultValue="learn.drarjunmenon.in" /></Field>
              <Field label="Sending email"><input className={inputCls} defaultValue="hello@drarjunmenon.in" /></Field>
              <Button>Save</Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
