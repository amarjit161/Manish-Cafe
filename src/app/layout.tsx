import type { Metadata } from "next";
import { DM_Sans, Inter, JetBrains_Mono, Tiro_Devanagari_Hindi, Unbounded } from "next/font/google";
import "./globals.css";

// Inter stays the font for the (light) admin & customer portals.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  // Portal-only font: don't preload it on every public page (it competes with the hero image).
  preload: false,
});

// Redesign fonts, exposed as CSS variables and used via font-display / font-body /
// font-mono / font-deva (see globals.css).
const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["700"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["400", "500", "700"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["500"] });
const tiroDeva = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-deva",
  subsets: ["devanagari"],
  weight: "400",
  // Only a few Hindi accents use it; load on demand instead of preloading everywhere.
  preload: false,
});

export const metadata: Metadata = {
  title: "Manish Cafe & Cyber Zone",
  description:
    "Manish Cafe & Cyber Zone — gaming lounge, online seva (govt. services), cyber cafe and skill courses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fontVars = [inter, unbounded, dmSans, jetbrains, tiroDeva].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={`${fontVars} h-full antialiased`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
