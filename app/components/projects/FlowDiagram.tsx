"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function FlowDiagram({ steps, label }: { steps: string[]; label: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <ol ref={ref} aria-label={label} className="relative space-y-6 pl-9">
      <span aria-hidden="true" className="route-line absolute bottom-3 left-[7px] top-3 w-[2px]" />
      <m.span
        aria-hidden="true"
        className="absolute bottom-3 left-[7px] top-3 w-[2px] origin-top bg-primary"
        style={{ scaleY: fill }}
      />
      {steps.map((step, index) => (
        <li key={step} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[34px] top-1.5 size-3 rounded-[2px] bg-primary"
          />
          <span className="font-mono text-xs text-muted-foreground">Step {index + 1}</span>
          <p className="mt-0.5 text-base leading-6">{step}</p>
        </li>
      ))}
    </ol>
  );
}
