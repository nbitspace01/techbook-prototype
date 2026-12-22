"use client";

// Circle: the community. Channels on the left; "All" is the feed across channels.
import { useState } from "react";
import { Heart, MessageSquare, Pin, Image as ImageIcon, Paperclip, Smile, Plus, MoreHorizontal, Hash } from "lucide-react";
import { Avatar, Badge, Button, Drawer, Field, cx, inputCls, demoAction } from "./ui";
import { CHANNELS, POSTS } from "@/lib/data";

export function Circle({ mode }: { mode: "studio" | "journey" }) {
  const [ch, setCh] = useState("all");
  const [liked, setLiked] = useState<string[]>([]);
  const [add, setAdd] = useState(false);
  const posts = POSTS.filter((p) => ch === "all" || p.channel === ch).sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  const hour = 19;
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">Channels</p>
        <button onClick={() => setCh("all")} className={cx("flex w-full items-center gap-2 rounded-[10px] px-3 py-2.5 text-sm", ch === "all" ? "bg-accent-soft text-white" : "text-soft hover:bg-white/5")}>
          <Hash size={15} /> All posts
        </button>
        {CHANNELS.map((c) => (
          <button key={c.id} onClick={() => setCh(c.id)} className={cx("flex w-full items-center gap-2 rounded-[10px] px-3 py-2.5 text-left text-sm", ch === c.id ? "bg-accent-soft text-white" : "text-soft hover:bg-white/5")}>
            <Hash size={15} /> {c.name}
          </button>
        ))}
        {mode === "studio" && <button onClick={() => setAdd(true)} className="mt-2 flex items-center gap-2 px-3 py-2 text-sm font-semibold text-accent-hover"><Plus size={15} /> Add channel</button>}
      </aside>
      <div className="max-w-[760px]">
        <h1 className="font-display text-[40px] uppercase leading-none text-white">{greet}, <span className="text-accent">{mode === "studio" ? "Arjun" : "Nisha"}</span></h1>
        <p className="mt-2 text-soft">{ch === "all" ? "Everything happening in your Circle." : CHANNELS.find((c) => c.id === ch)?.about}</p>
        <div className="mt-6 rounded-xl border border-line-strong bg-card p-4">
          <div className="flex gap-3">
            <Avatar name={mode === "studio" ? "Dr. Arjun Menon" : "Dr. Nisha Varma"} tone={mode === "studio" ? "#5b3a2e" : "#2f3d4a"} />
            <textarea rows={2} placeholder="What's on your mind?" className="flex-1 resize-none bg-transparent pt-2 text-sm text-white placeholder:text-muted outline-none" />
          </div>
          <div className="mt-3 flex items-center gap-1 border-t border-line pt-3">
            {([[ImageIcon, "Add image"], [Paperclip, "Attach file"], [Smile, "Emoji"]] as const).map(([I, t], i) => <button key={i} title={t} onClick={(e) => demoAction(e.currentTarget)} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-white/5 hover:text-white"><I size={16} /></button>)}
            {mode === "studio" && <span className="ml-2 rounded-md bg-card-2 px-2 py-1 text-[12px] text-soft">Audience: All agreements</span>}
            <Button size="sm" className="ml-auto">{mode === "journey" ? "Send for approval" : "Post"}</Button>
          </div>
        </div>
        <div className="mt-6 space-y-4">
          {posts.map((p) => (
            <article key={p.id} className="rounded-xl border border-line bg-card p-6">
              <div className="flex items-center gap-3">
                <Avatar name={p.author} tone={p.role === "Mentor" ? "#5b3a2e" : "#2f3d4a"} />
                <div className="flex-1">
                  <p className="flex items-center gap-2 text-sm font-semibold text-white">{p.author} {p.role === "Mentor" && <Badge tone="accent">Legend</Badge>}</p>
                  <p className="text-[12px] text-muted">{p.time} · #{CHANNELS.find((c) => c.id === p.channel)?.name}</p>
                </div>
                {p.pinned && <Pin size={15} className="text-accent" />}
                <button title="More options" onClick={(e) => demoAction(e.currentTarget)} className="text-muted hover:text-white"><MoreHorizontal size={18} /></button>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-soft">{p.body}</p>
              <div className="mt-5 flex gap-5 border-t border-line pt-4 text-sm text-muted">
                <button onClick={() => setLiked(liked.includes(p.id) ? liked.filter((x) => x !== p.id) : [...liked, p.id])} className={cx("flex items-center gap-1.5 hover:text-white", liked.includes(p.id) && "text-accent-hover")}>
                  <Heart size={16} fill={liked.includes(p.id) ? "currentColor" : "none"} /> {p.likes + (liked.includes(p.id) ? 1 : 0)}
                </button>
                <span className="flex items-center gap-1.5"><MessageSquare size={16} /> {p.comments}</span>
              </div>
            </article>
          ))}
          {posts.length === 0 && <p className="rounded-xl border border-dashed border-line-strong p-10 text-center text-soft">No posts yet</p>}
        </div>
      </div>
      <Drawer open={add} onClose={() => setAdd(false)} title="Add channel">
        <div className="space-y-4">
          <Field label="Channel name"><input className={inputCls} placeholder="Journal Club" /></Field>
          <Field label="What's this channel for?"><textarea rows={3} className={inputCls} /></Field>
          <Button className="w-full" onClick={() => setAdd(false)}>Create channel</Button>
        </div>
      </Drawer>
    </div>
  );
}
