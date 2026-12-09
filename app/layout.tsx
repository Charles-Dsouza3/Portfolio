import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/portfolio";
import ThemeProviderClient from "@/components/ThemeProviderClient";
import SiteShell from "@/components/SiteShell";
import { Analytics } from "@vercel/analytics/next";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://charles-dsouza-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name}, Software Engineer`,
  description:
    "Full-stack & applied-AI engineer — React/Next.js/TypeScript, Python/FastAPI, and production RAG/LLM systems. Browse projects, experience, and resume.",
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    url: siteUrl,
    siteName: `${profile.name} — Portfolio`,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning here is the narrow, next-themes-documented case:
    // their inline script sets data-theme on <html> before React hydrates, on
    // purpose, so the attribute is expected to differ from the server render.
    // It does not suppress anything else — mismatches anywhere else in the
    // tree still warn normally.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body className="font-sans text-on-ink">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-brass focus:text-ink-deep focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <div className="grid-bg" aria-hidden="true" />
        <ThemeProviderClient>
          <SiteShell>{children}</SiteShell>
        </ThemeProviderClient>
        <Analytics />
      </body>
    </html>
  );
}
