import { redirect } from "next/navigation";

// Like the real app: the creator area opens on its first switched-on feature, the 1:1 calls (Dialogues).
export default function Page() {
  redirect("/studio/dialogues");
}
