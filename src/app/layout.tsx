import type { Metadata } from "next";
import { Anton, Great_Vibes, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const vibes = Great_Vibes({ variable: "--font-vibes", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Masters of Practice",
  description: "Learn directly from the Masters who shaped their field. Prototype.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${anton.variable} ${playfair.variable} ${vibes.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
