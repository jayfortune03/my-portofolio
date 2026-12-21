import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { AssistantLauncher } from "@/app/components/assistant/AssistantLauncher";
import { MotionProvider } from "@/app/components/site/MotionProvider";
import { SiteFooter } from "@/app/components/site/SiteFooter";
import { SiteHeader } from "@/app/components/site/SiteHeader";
import { themeInitScript } from "@/app/components/site/ThemeToggle";
import { profileLinks, site } from "@/app/data/portfolio";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.title,
    template: "%s | Nicholas Fortune",
  },
  description: site.description,
  keywords: [
    "Nicholas Fortune",
    "Full Stack Engineer",
    "Frontend Engineer",
    "Lion Parcel",
    "LioJastip",
    "React Developer",
    "Next.js Developer",
    "Nuxt 3 Developer",
    "Vue Developer",
    "TypeScript",
    "Agentic coding",
    "AI coding agents",
    "Tangerang",
    "Indonesia",
  ],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Nicholas Fortune",
    title: site.title,
    description: site.description,
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/twitter-image"],
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07100d" },
    { media: "(prefers-color-scheme: light)", color: "#f6faf7" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  jobTitle: "Full Stack Engineer",
  worksFor: { "@type": "Organization", name: "Lion Parcel", url: "https://lionparcel.com" },
  address: { "@type": "PostalAddress", addressLocality: "Tangerang", addressCountry: "ID" },
  alumniOf: { "@type": "EducationalOrganization", name: "Hacktiv8" },
  knowsAbout: ["React", "Next.js", "Nuxt", "Vue.js", "TypeScript", "Node.js", "Go", "PostgreSQL", "Agentic coding", "AI coding agents"],
  sameAs: [profileLinks.github, profileLinks.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${bricolage.variable} ${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[6px] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <AssistantLauncher />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
