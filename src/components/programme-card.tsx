import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { mentorOf, type Programme } from "@/lib/data";
import { Portrait } from "./ui";

export function ProgrammeCard({ p }: { p: Programme }) {
  const m = mentorOf(p.mentor);
  return (
    <Link href={`/programmes/${p.slug}`} className="group relative block overflow-hidden rounded-[18px] border border-line bg-card-2">
      <Portrait name={m.name} tone={m.tone} className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-[1.03]" big high />
      {p.isNew && <span className="absolute left-4 top-4 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black">New</span>}
      <div className="fade-bottom absolute inset-x-0 bottom-0 h-3/4" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-center">
        <h3 className="font-serif text-[26px] leading-[1.1] text-white">
          {p.title[0]}
          <br />
          {p.title[1]}
        </h3>
        <div className="mx-auto my-3 h-px w-8 bg-white/40" />
        <p className="text-sm text-soft">with {m.name}</p>
        <p className="mt-1 text-[12px] text-muted">{p.months} months · cohort of {p.cohort}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-hover">
          View programme <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
