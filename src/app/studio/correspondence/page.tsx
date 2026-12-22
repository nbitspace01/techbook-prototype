"use client";

import { useState } from "react";
import { Plus, Send, Users, Info } from "lucide-react";
import { Avatar, Badge, Button, cx, demoAction } from "@/components/ui";
import { MESSAGES, ROOMS } from "@/lib/data";

export default function Correspondence() {
  const [room, setRoom] = useState(ROOMS[0].id);
  const [filter, setFilter] = useState<"room" | "chat">("room");
  const [msgs, setMsgs] = useState(MESSAGES);
  const [text, setText] = useState("");
  const r = ROOMS.find((x) => x.id === room)!;
  const send = () => {
    if (!text.trim()) return;
    setMsgs([...msgs, { from: "Dr. Arjun Menon", me: true, text, time: "Now" }]);
    setText("");
  };
  return (
    <div className="grid h-[calc(100vh-148px)] overflow-hidden rounded-xl border border-line-strong bg-card lg:grid-cols-[280px_1fr] xl:grid-cols-[280px_1fr_240px]">
      <aside className="flex flex-col border-r border-line">
        <div className="flex items-center justify-between p-4">
          <h1 className="font-display text-2xl uppercase text-white">Correspondence</h1>
          <button onClick={(e) => demoAction(e.currentTarget)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white" title="New room"><Plus size={16} /></button>
        </div>
        <div className="mx-4 mb-3 flex rounded-[10px] bg-card-2 p-1 text-[13px]">
          {(["room", "chat"] as const).map((k) => (
            <button key={k} onClick={() => setFilter(k)} className={cx("flex-1 rounded-lg py-1.5 font-medium", filter === k ? "bg-black text-white" : "text-muted")}>{k === "room" ? "All rooms" : "All chats"}</button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto">
          {ROOMS.filter((x) => x.kind === filter).map((x) => (
            <button key={x.id} onClick={() => setRoom(x.id)} className={cx("flex w-full items-center gap-3 px-4 py-3 text-left", room === x.id ? "bg-accent-soft" : "hover:bg-white/[0.03]")}>
              {x.kind === "room" ? <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card-3 text-white"><Users size={16} /></span> : <Avatar name={x.name} size={36} />}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">{x.name}</p>
                <p className="truncate text-[12px] text-muted">{x.last}</p>
              </div>
              {x.unread > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">{x.unread}</span>}
            </button>
          ))}
        </div>
      </aside>
      <section className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <p className="font-semibold text-white">{r.name}</p>
          {r.kind === "room" && <Badge>Room</Badge>}
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {msgs.map((m, i) => (
            <div key={i} className={cx("flex gap-3", m.me && "flex-row-reverse")}>
              <Avatar name={m.from} size={32} tone={m.me ? "#5b3a2e" : "#2f3d4a"} />
              <div className={cx("max-w-[70%] rounded-2xl px-4 py-2.5", m.me ? "rounded-tr-sm bg-accent text-white" : "rounded-tl-sm bg-card-2 text-soft")}>
                {!m.me && <p className="mb-0.5 text-[12px] font-semibold text-white">{m.from}</p>}
                <p className="text-sm">{m.text}</p>
                <p className={cx("mt-1 text-[10px]", m.me ? "text-white/70" : "text-muted")}>{m.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-2 border-t border-line p-4">
          <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Write a message" className="flex-1 rounded-[10px] border border-line-strong bg-card-2 px-4 py-2.5 text-sm text-white placeholder:text-muted outline-none focus:border-accent" />
          <Button onClick={send}><Send size={15} /></Button>
        </div>
      </section>
      <aside className="hidden border-l border-line p-5 xl:block">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-card-3 text-white"><Users size={24} /></span>
          <p className="mt-3 font-semibold text-white">{r.name}</p>
          <p className="text-[12px] text-muted">6 fellows · 1 Legend</p>
        </div>
        <div className="mt-6 space-y-3 text-sm">
          <p className="flex items-center gap-2 text-muted"><Info size={14} /> Room info</p>
          <label className="flex items-center justify-between text-soft">Only you can send messages <input type="checkbox" className="accent-[#b75a44]" /></label>
          <label className="flex items-center justify-between text-soft">Fellows can message each other privately <input type="checkbox" defaultChecked className="accent-[#b75a44]" /></label>
        </div>
      </aside>
    </div>
  );
}
