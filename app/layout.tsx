import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";

import "./globals.css";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL ??
  "http://localhost:3000";

const siteUrl = rawSiteUrl.startsWith("http")
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;
const siteTitle = "Nicholas Fortune | Full Stack, Frontend & Backend Engineer";
const siteDescription =
  "Nicholas Fortune, Full Stack Engineer and Frontend Engineer at Lion Parcel: sender dashboards, Vue-to-Nuxt migration, payment flows, and an ongoing React Jastip revamp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Nicholas Fortune",
  },
  description: siteDescription,
  keywords: [
    "Nicholas Fortune",
    "Full Stack Engineer",
    "Frontend Engineer",
    "Backend Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Nuxt 3 Developer",
    "Vue 3 Developer",
    "Customer-facing Web Applications",
    "NestJS Developer",
    "PostgreSQL",
    "Real-time Systems",
    "CRM Platforms",
  ],
  authors: [{ name: "Nicholas Fortune", url: "/" }],
  creator: "Nicholas Fortune",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Nicholas Fortune Portfolio",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nicholas Fortune - Full Stack, Frontend, and Backend Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/twitter-image"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
      <Analytics />
    </html>
  );
}
