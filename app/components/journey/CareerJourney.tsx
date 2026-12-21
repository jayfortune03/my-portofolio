"use client";

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/app/components/site/Reveal";
import { type JourneyStop, journeyStops } from "@/app/data/portfolio";
import { cn } from "@/lib/utils";

const JourneyScene = dynamic(() => import("./JourneyScene"), { ssr: false });

const lastIndex = journeyStops.length - 1;

function canRenderScene() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  if (!window.matchMedia("(min-width: 1024px) and (min-height: 640px)").matches) {
    return false;
  }
  const cores = navigator.hardwareConcurrency;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if ((cores && cores <= 4) || (typeof memory === "number" && memory <= 4)) {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function useIsDark() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const update = () => setDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return dark;
}

function StopDetail({ stop }: { stop: JourneyStop }) {
  return (
    <>
      <p className={cn("font-mono text-sm", stop.kind === "milestone" ? "text-milestone" : "text-primary")}>
        {stop.year} / {stop.org}
      </p>
      <h3 className="mt-2 font-display text-2xl font-bold leading-tight md:text-3xl">{stop.title}</h3>
      <p className="mt-3 leading-7 text-muted-foreground">{stop.summary}</p>
      <ul className="mt-4 space-y-1.5 text-[15px]">
        {stop.points.map((point) => (
          <li key={point} className="flex gap-3">
            <span aria-hidden="true" className="mt-[10px] size-1.5 shrink-0 rounded-full bg-primary" />
            {point}
          </li>
        ))}
      </ul>
      <p className="mt-4 font-mono text-xs leading-6 text-muted-foreground">{stop.tech.join("  /  ")}</p>
      {stop.projectSlug ? (
        <Link
          href={`/projects/${stop.projectSlug}`}
          className="mt-3 inline-flex h-11 items-center text-[15px] font-medium text-primary underline-offset-4 hover:underline"
        >
          Open the case study
        </Link>
      ) : null}
    </>
  );
}

function PinnedJourney() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const dark = useIsDark();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(lastIndex, Math.max(0, Math.round(value * lastIndex)));
    setActiveIndex((current) => (current === next ? current : next));
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "200px 0px" });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const top = track.getBoundingClientRect().top + window.scrollY;
    const distance = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (distance * index) / lastIndex + 1, behavior: "smooth" });
  };

  const active = journeyStops[activeIndex];

  return (
    <div ref={trackRef} className="relative" style={{ height: `${lastIndex * 55 + 100}vh` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid h-[calc(100vh-112px)] max-h-[760px] w-full max-w-[1200px] grid-cols-[0.82fr_1.18fr] gap-10 px-8 pt-16">
          <div className="flex flex-col">
            <h2 id="journey-title" className="font-display text-[44px] font-extrabold leading-tight tracking-tight">
              Career journey
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              From a first CRM in 2021 to the LioJastip launch in 2026. Scroll to travel the route.
            </p>
            <div className="relative mt-8 flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={active.id}
                  aria-live="polite"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <StopDetail stop={active} />
                </m.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[10px] border border-border bg-scene">
            {inView ? (
              <JourneyScene progress={scrollYProgress} activeIndex={activeIndex} running={inView} dark={dark} />
            ) : null}
            <nav aria-label="Career stops" className="absolute inset-x-0 bottom-0 border-t border-border bg-background/85 px-4 py-2">
              <ol className="flex items-center justify-between">
                {journeyStops.map((stop, index) => (
                  <li key={stop.id}>
                    <button
                      type="button"
                      onClick={() => goTo(index)}
                      aria-current={index === activeIndex ? "step" : undefined}
                      aria-label={`${stop.year}: ${stop.title}`}
                      className={cn(
                        "flex h-11 min-w-11 flex-col items-center justify-center rounded-[6px] px-1.5 font-mono text-xs transition-colors",
                        index === activeIndex
                          ? stop.kind === "milestone"
                            ? "text-milestone"
                            : "text-primary"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mb-1 size-2 rounded-[2px]",
                          index <= activeIndex ? (stop.kind === "milestone" ? "bg-milestone" : "bg-primary") : "bg-border",
                        )}
                      />
                      {stop.kind === "milestone" ? "IMBEX" : stop.year}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineJourney() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
      <Reveal className="max-w-2xl">
        <h2 id="journey-title" className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-[44px]">
          Career journey
        </h2>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          From a first CRM in 2021 to the LioJastip launch in 2026.
        </p>
      </Reveal>
      <ol className="relative mt-12 max-w-3xl space-y-12 pl-9">
        <span aria-hidden="true" className="route-line absolute bottom-2 left-[7px] top-2 w-[2px]" />
        {journeyStops.map((stop) => (
          <Reveal as="li" key={stop.id} className="relative">
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-[34px] top-1.5 size-3 rounded-[2px]",
                stop.kind === "milestone" ? "bg-milestone" : "bg-primary",
              )}
            />
            <StopDetail stop={stop} />
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export function CareerJourney() {
  const [rich, setRich] = useState(false);

  useEffect(() => {
    const update = () => setRich(canRenderScene());
    const queries = [
      window.matchMedia("(prefers-reduced-motion: reduce)"),
      window.matchMedia("(min-width: 1024px) and (min-height: 640px)"),
    ];
    update();
    for (const query of queries) {
      query.addEventListener("change", update);
    }
    return () => {
      for (const query of queries) {
        query.removeEventListener("change", update);
      }
    };
  }, []);

  return (
    <section id="journey" aria-labelledby="journey-title" className="border-t border-border">
      {rich ? <PinnedJourney /> : <TimelineJourney />}
    </section>
  );
}
