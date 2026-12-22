import Link from "next/link";
import { Button, PageHeader, Portrait, Search } from "@/components/ui";
import { PROGRAMMES, mentorOf } from "@/lib/data";

const MINE = [
  { slug: "modern-cataract-practice", progress: 62 },
  { slug: "institutions-of-scale", progress: 0 },
  { slug: "modern-glaucoma-practice", progress: 100 },
];

export default function MyProgrammes() {
  return (
    <div>
      <PageHeader eyebrow="My Journey" title="Programmes" actions={<Search placeholder="Search by programme, module or lesson" />} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MINE.map(({ slug, progress }) => {
          const p = PROGRAMMES.find((x) => x.slug === slug)!;
          const m = mentorOf(p.mentor);
          return (
            <div key={slug} className="overflow-hidden rounded-[18px] border border-line-strong bg-card">
              <Link href={`/journey/programmes/${slug}`}><Portrait name={m.name} tone={m.tone} className="aspect-[16/10]" /></Link>
              <div className="p-5">
                <p className="text-[12px] text-muted">with {m.name}</p>
                <p className="mt-1 font-serif text-xl leading-tight text-white">{p.title.join(" ")}</p>
                <div className="mt-4 flex items-center gap-3 text-[12px] text-soft">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-card-3"><span className="block h-full bg-accent" style={{ width: `${progress}%` }} /></span>
                  {progress}%
                </div>
                <Button href={`/journey/programmes/${slug}`} className="mt-5 w-full" variant={progress === 100 ? "dark" : "accent"}>
                  {progress === 0 ? "Start learning" : progress === 100 ? "Review programme" : "Continue"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
