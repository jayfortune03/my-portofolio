import { Download } from "lucide-react";
import Link from "next/link";
import { Button } from "@/app/components/ui/button";
import { cvFiles, site } from "@/app/data/portfolio";

const ESTIMATE_WEEKS = 17;
const DELIVERED_WEEKS = 3;

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1200px] gap-12 px-5 pb-20 pt-28 md:px-8 md:pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:pb-28">
      <div>
        <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-[76px]">
          Nicholas Fortune
        </h1>
        <p className="mt-6 max-w-xl font-display text-2xl font-bold leading-snug md:text-[30px]">
          Full stack engineer who builds with AI coding agents, and still reads every line before it ships.
        </p>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
          I&apos;m a frontend engineer at Lion Parcel and have shipped web apps for logistics, property and CRM teams
          since 2021. Most recently I worked on LioJastip, the app jastip sellers use to turn WhatsApp orders into
          invoices and shipping labels. It was planned as a four-month job; with agents doing the first drafts we
          shipped the core in about three weeks, in time for IMBEX 2026.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/projects/liojastip">Read the LioJastip case study</Link>
          </Button>
          <Button asChild variant="outline">
            <a href={cvFiles.pdf} download>
              <Download aria-hidden="true" />
              Download CV
            </a>
          </Button>
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          {site.availability}
        </p>
      </div>

      <aside
        aria-label="Latest delivery"
        className="rounded-[10px] border border-border bg-card p-6 md:p-7"
      >
        <p className="text-sm text-muted-foreground">Latest delivery</p>
        <p className="mt-1 font-display text-2xl font-bold">LioJastip rebuild</p>

        <dl className="mt-7 space-y-5">
          <div>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <dt className="text-muted-foreground">On the plan</dt>
              <dd className="font-mono">4 months</dd>
            </div>
            <div className="mt-2 h-2.5 rounded-full bg-border" aria-hidden="true">
              <div className="bar-grow h-full w-full rounded-full bg-muted-foreground/50" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <dt className="text-muted-foreground">Shipped in</dt>
              <dd className="font-mono text-primary">~3 weeks</dd>
            </div>
            <div className="mt-2 h-2.5 rounded-full bg-border" aria-hidden="true">
              <div
                className="bar-grow h-full rounded-full bg-primary"
                style={{ width: `${(DELIVERED_WEEKS / ESTIMATE_WEEKS) * 100}%` }}
              />
            </div>
          </div>
        </dl>

        <div className="mt-8 flex items-start gap-3 border-t border-border pt-5">
          <span className="mt-1.5 size-2.5 shrink-0 rounded-[2px] bg-milestone" aria-hidden="true" />
          <p className="text-sm leading-6">
            Live at <span className="font-semibold">IMBEX 2026</span>, JICC Senayan, 27 to 29 November.{" "}
            <a
              className="text-primary underline-offset-4 hover:underline"
              href="https://lionparcel.com/info-seller/lion-parcel-di-imbex-2026"
              target="_blank"
              rel="noreferrer"
            >
              Event article
            </a>
          </p>
        </div>
      </aside>
    </section>
  );
}
