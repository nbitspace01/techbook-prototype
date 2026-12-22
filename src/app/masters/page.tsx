import Link from "next/link";
import { SiteShell } from "@/components/site";
import { Portrait } from "@/components/ui";
import { MENTORS } from "@/lib/data";

export default function MastersPage() {
  return (
    <SiteShell>
      <section className="hero-glow px-6 pb-12 pt-20 text-center">
        <h1 className="font-display text-[64px] uppercase leading-none text-white md:text-[84px]">
          The <span className="text-accent">Masters</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] text-soft">The doctors who shaped their field, now teaching the few who will shape the next decade.</p>
      </section>
      <div className="mx-auto grid max-w-[1200px] gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {MENTORS.map((m) => (
          <Link key={m.handle} href={`/masters/${m.handle}`} className="group overflow-hidden rounded-[18px] border border-line bg-card">
            <Portrait name={m.name} tone={m.tone} className="aspect-[4/4] transition-transform duration-500 group-hover:scale-[1.03]" big />
            <div className="p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-hover">{m.specialty}</p>
              <h2 className="mt-2 font-serif text-2xl text-white">{m.name}</h2>
              <p className="text-sm text-soft">{m.title} · {m.city}</p>
              <div className="mt-5 flex gap-8 border-t border-line pt-4 text-sm">
                <span><b className="font-display text-xl font-normal text-white">{m.years}</b> <span className="text-muted">years</span></span>
                <span><b className="font-display text-xl font-normal text-white">{m.fellows}</b> <span className="text-muted">fellows mentored</span></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </SiteShell>
  );
}
