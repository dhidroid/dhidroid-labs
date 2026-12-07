import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./tailwind.css";
import { Header } from "./header";
import { Footer } from "./chrome";
import { PageLoader } from "./pageloader";
import { SiteAnalytics } from "./site-analytics";
import { LiveContent } from "./live-content";
import { siteUrl } from "../lib/site-url";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "React Native and Next.js apps for founders | Dhidroid Labs",
  description:
    "Engineer-led product engineering for React Native apps, Next.js platforms and practical AI workflows. Plan, build and launch with one accountable engineer.",
  keywords: [
    "web development",
    "mobile app development",
    "React Native",
    "Next.js",
    "AI automation",
    "product engineering",
    "MVP development",
    "software studio",
    "Chennai",
    "India",
    "TypeScript",
    "full-stack development",
  ],
  authors: [{ name: "Dhidroid Labs", url: siteUrl }],
  creator: "Dhidroid Labs",
  publisher: "Dhidroid Labs",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: "website",
    siteName: "Dhidroid Labs",
    title: "React Native and Next.js apps for founders | Dhidroid Labs",
    description:
      "Product engineering for React Native apps, Next.js platforms and practical AI workflows, from first scope through launch.",
    url: siteUrl,
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "React Native and Next.js apps for founders — Dhidroid Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "React Native and Next.js apps for founders | Dhidroid Labs",
    description:
      "Product engineering for React Native apps, Next.js platforms and practical AI workflows, from first scope through launch.",
    creator: "@dhidroid",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body id="top"><LiveContent /><SiteAnalytics /><PageLoader /><Header />{children}<Footer /></body>
    </html>
  );
}
