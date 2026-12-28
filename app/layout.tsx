import type { Metadata } from "next";
import { Geist_Mono, Inter, Newsreader, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StudyFlow — Study Planner",
  description:
    "Plan date-bound syllabi with Pace, verify deep focus with Prove, build rewarded consistency with Momentum, and close career gaps with Role Ready.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${outfit.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-[#d8eefb] font-sans text-[#0b0f14] selection:bg-[#b9e1f6] selection:text-[#0b0f14]">
        {children}
      </body>
    </html>
  );
}
