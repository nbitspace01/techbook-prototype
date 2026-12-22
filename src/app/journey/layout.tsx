import { JourneyShell } from "@/components/app-shell";

export default function JourneyLayout({ children }: { children: React.ReactNode }) {
  return <JourneyShell>{children}</JourneyShell>;
}
