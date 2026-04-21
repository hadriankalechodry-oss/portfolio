import type { Metadata } from "next";
import { Outfit, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Hadrian Chodry — Builder. Developer. Transparency Advocate.",
  description:
    "Student building tools that make powerful information accessible to everyone. Creator of CapitolWatch — AI-powered congressional stock trading tracker.",
  keywords: ["Hadrian Chodry", "CapitolWatch", "developer", "portfolio", "Next.js"],
  authors: [{ name: "Hadrian Chodry" }],
  openGraph: {
    title: "Hadrian Chodry",
    description: "Builder. Developer. Transparency Advocate.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hadrian Chodry",
    description: "Builder. Developer. Transparency Advocate.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="min-h-[100dvh]">{children}</body>
    </html>
  );
}
