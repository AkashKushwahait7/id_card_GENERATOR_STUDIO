import type { Metadata } from "next";
import { Fraunces, Kalam, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import { EVENT_CONFIG } from "@/config/event";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const kalam = Kalam({
  weight: ["400", "700"],
  subsets: ["latin", "devanagari"],
  variable: "--font-kalam",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${EVENT_CONFIG.name} | Official Builder ID & PFP Generator (${EVENT_CONFIG.hashtag})`,
  description: `Generate your official high-res ${EVENT_CONFIG.name} Builder ID pass & Twitter PFP frame client-side in under 30 seconds. Zero signup required.`,
  keywords: ["Hacker House Goa", "Builder ID", "PFP Generator", "Goa 2026", "Web3", "AI", "Dev Pass", "#FrameInGoa"],
  openGraph: {
    title: `${EVENT_CONFIG.name} | Builder ID & PFP Generator`,
    description: `4 DAYS. ONE RHYTHM. EVERYTHING INTENTIONAL. Create your official event pass & Twitter frame.`,
    url: "https://hackerhousegoa.xyz",
    siteName: EVENT_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${EVENT_CONFIG.name} Builder Pass Generator`,
    description: `Get your official ${EVENT_CONFIG.name} Builder ID card & profile frame.`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${kalam.variable} ${jetbrainsMono.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0A1F16] text-slate-100 selection:bg-[#FFCC00] selection:text-[#0A1F16]">
        {children}
      </body>
    </html>
  );
}
