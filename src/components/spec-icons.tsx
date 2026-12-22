import { Eye, Circle, Gauge, ScanEye, Glasses, Briefcase, LayoutGrid, PlayCircle, FileText, Radio, AlignLeft, Stethoscope } from "lucide-react";

export const KIND_ICON = { Video: PlayCircle, PDF: FileText, Text: AlignLeft, Live: Radio, Case: Stethoscope };

export const SPEC_ICON: Record<string, React.ReactNode> = {
  All: <LayoutGrid size={15} />,
  Cataract: <Eye size={15} />,
  Cornea: <Circle size={15} />,
  Glaucoma: <Gauge size={15} />,
  Retina: <ScanEye size={15} />,
  Refractive: <Glasses size={15} />,
  "Practice Mastery": <Briefcase size={15} />,
};
