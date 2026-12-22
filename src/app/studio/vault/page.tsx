import { FileText, Film, Image as ImageIcon, Upload } from "lucide-react";
import { Button, Card, PageHeader, Table } from "@/components/ui";

const FILES = [
  { n: "Posterior polar cataract: case video.mp4", t: "Video", s: "1.2 GB", d: "12 Dec 2026", i: Film },
  { n: "Practice audit workbook.pdf", t: "PDF", s: "2.4 MB", d: "2 Dec 2026", i: FileText },
  { n: "Referral network map.png", t: "Image", s: "860 KB", d: "28 Nov 2026", i: ImageIcon },
];

export default function Vault() {
  return (
    <div className="max-w-[1180px]">
      <PageHeader title="Vault" sub="Your files: videos, PDFs and images used across your programmes." actions={<Button><Upload size={16} /> Upload</Button>} />
      <Card className="mb-6 p-5">
        <div className="flex justify-between text-sm"><span className="text-soft">Storage used</span><span className="text-white">18.4 GB of 100 GB</span></div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-card-3"><div className="h-full w-[18%] bg-accent" /></div>
      </Card>
      <Table head={["Name", "Type", "Size", "Added"]} rows={FILES.map((f) => [<span key="n" className="flex items-center gap-3"><f.i size={16} className="text-accent" />{f.n}</span>, f.t, f.s, f.d])} />
    </div>
  );
}
