import { LoginFlow } from "@/components/login-flow";
import { BRAND } from "@/lib/data";

// The main log in, for Legends (the real app's /login): opens their Studio
export default function Login() {
  return <LoginFlow name={BRAND.name} home="/studio" newHere />;
}
