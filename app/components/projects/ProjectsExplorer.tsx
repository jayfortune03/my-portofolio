"use client";

import { m } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { type ProjectContext, projects } from "@/app/data/portfolio";
import { cn } from "@/lib/utils";

const filters: Array<"All" | ProjectContext> = ["All", "Work", "Freelance", "Personal MVP"];

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((project) => project.context === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2">
        {filters.map((item) => {
          const count = item === "All" ? projects.length : projects.filter((project) => project.context === item).length;

          return (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={cn(
                "h-11 rounded-[6px] border px-4 text-[15px] transition-colors",
                filter === item
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
              )}
            >
              {item} <span className="font-mono text-xs opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-muted-foreground">Nothing in this group yet.</p>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <m.li
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index, 6) * 0.04 }}
              className="group relative flex flex-col rounded-[10px] border border-border bg-card p-6 transition-colors hover:border-primary/60"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-xs text-muted-foreground">{project.period}</p>
                <p className="text-xs text-muted-foreground">{project.context}</p>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold leading-snug">
                <Link
                  href={`/projects/${project.slug}`}
                  className="after:absolute after:inset-0 after:rounded-[10px] group-hover:text-primary"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.company} · {project.type}
              </p>
              <div className="mt-4 flex-1">
                <p className="line-clamp-4 text-[15px] leading-7">{project.description}</p>
              </div>
              <p className="mt-5 font-mono text-xs leading-6 text-muted-foreground">
                {project.stack.slice(0, 4).join("  /  ")}
                {project.stack.length > 4 ? `  +${project.stack.length - 4}` : ""}
              </p>
              {project.live ? (
                <a
                  href={project.live.href}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 mt-4 inline-flex min-h-11 items-center gap-2 self-start border-t border-border pt-3 text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Open {project.live.label}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </m.li>
          ))}
        </ul>
      )}
    </>
  );
}
