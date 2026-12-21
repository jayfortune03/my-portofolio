"use client";

import { m, useScroll } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Reveal } from "@/app/components/site/Reveal";
import { workSteps } from "@/app/data/portfolio";

export function HowIWork() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });

  return (
    <section id="how-i-work" aria-labelledby="how-title" className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="how-title" className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-[44px]">
            How I work with coding agents
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Most of my Lion Parcel tickets go through a coding agent first. I still read every diff before it goes to
            review. That is how the LioJastip rebuild moved as fast as it did without me shipping code I did not
            understand.
          </p>
          <p className="mt-5 leading-7 text-muted-foreground">
            I&apos;m still working a lot of this out, like when to split a task across several agents and when it is
            quicker to just write the code myself. This is the routine I use today.
          </p>
          <Link
            href="/writing/shipping-liojastip-with-coding-agents"
            className="mt-6 inline-flex h-11 items-center font-medium text-primary underline-offset-4 hover:underline"
          >
            Read the longer write-up on the LioJastip rebuild
          </Link>
        </Reveal>

        <ol ref={listRef} className="relative space-y-10 pl-10">
          <span aria-hidden="true" className="route-line absolute bottom-2 left-[9px] top-2 w-[2px]" />
          <m.span
            aria-hidden="true"
            className="absolute bottom-2 left-[9px] top-2 w-[2px] origin-top bg-primary"
            style={{ scaleY: scrollYProgress }}
          />
          {workSteps.map((step, index) => (
            <Reveal as="li" key={step.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-10 top-0.5 grid size-5 place-items-center rounded-[4px] bg-primary font-mono text-[11px] text-primary-foreground"
              >
                {index + 1}
              </span>
              <h3 className="font-display text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-7 text-muted-foreground">{step.body}</p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">{step.tools.join("  /  ")}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
