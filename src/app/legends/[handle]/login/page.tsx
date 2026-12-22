"use client";

import { notFound, useParams } from "next/navigation";
import { LoginFlow } from "@/components/login-flow";
import { mentorOf } from "@/lib/data";

// A Legend's own log in, for their Fellows (the real app's /<handle>/login): the same form, in the Legend's name,
// opening the Fellow side
export default function LegendLogin() {
  const { handle } = useParams<{ handle: string }>();
  const m = mentorOf(handle);
  if (!m) notFound();
  return <LoginFlow name={m.name} home="/journey" />;
}
