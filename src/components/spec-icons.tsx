import { HeartPulse, Bone, Stethoscope, Eye, Brain, Briefcase, LayoutGrid, PlayCircle, FileText, Radio, AlignLeft } from "lucide-react";

export const KIND_ICON = { Video: PlayCircle, PDF: FileText, Text: AlignLeft, Live: Radio, Case: Stethoscope };

export const SPEC_ICON: Record<string, React.ReactNode> = {
  All: <LayoutGrid size={15} />,
  Cardiology: <HeartPulse size={15} />,
  Orthopaedics: <Bone size={15} />,
  Dermatology: <Stethoscope size={15} />,
  Ophthalmology: <Eye size={15} />,
  Neurology: <Brain size={15} />,
  "Practice Mastery": <Briefcase size={15} />,
};
