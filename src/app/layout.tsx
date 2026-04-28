import type { Metadata } from "next";
import { DM_Serif_Display, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fontDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const fontSans = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "TenderAI | Win Government & Corporate Contracts with AI",
  description: "AI-powered bid writing software for trade contractors. Automatically generate compliant, professional tender responses from your company profile in minutes, not days.",
  keywords: "tender writing software, AI bid writing, construction tenders, plumbing RFPs, electrical contracts, government tenders, proposal software",
  openGraph: {
    title: "TenderAI | The AI Bid Writer for Trades",
    description: "Turn days of tender writing into minutes. Win more government and corporate contracts with our AI-powered proposal engine.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} antialiased min-h-screen bg-[var(--color-surface)] text-[var(--color-text-primary)]`}
      >
        {children}
      </body>
    </html>
  );
}
