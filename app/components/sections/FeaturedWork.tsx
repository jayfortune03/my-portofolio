import Link from "next/link";
import { FlowDiagram } from "@/app/components/projects/FlowDiagram";
import { Reveal } from "@/app/components/site/Reveal";
import { projects } from "@/app/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

const featured = projects.filter((project) => project.featured);

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <SectionHeading id="work-title" title="Recent work at Lion Parcel" />

        <div className="mt-14 space-y-20 md:space-y-28">
          {featured.map((project, index) => (
            <article
              key={project.slug}
              className={cn(
                "grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16",
                index % 2 === 1 && "lg:grid-cols-[0.85fr_1.15fr]",
              )}
            >
              <Reveal className={cn(index % 2 === 1 && "lg:order-2")}>
                <p className="font-mono text-sm text-muted-foreground">
                  {project.company}, {project.period}
                </p>
                <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight md:text-4xl">
                  {project.name}
                </h3>
                <p className="mt-5 text-lg leading-8 text-muted-foreground">{project.description}</p>
                <ul className="mt-6 space-y-3">
                  {project.contributions.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-3 leading-7">
                      <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                {project.outcomes?.[0] ? (
                  <p className="mt-6 text-[15px] leading-7">
                    <span className="font-semibold text-primary">Outcome: </span>
                    {project.outcomes[0]}
                  </p>
                ) : null}
                <div className="mt-7 flex flex-wrap gap-x-6">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex h-11 items-center font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Read the {project.name} case study
                  </Link>
                  {project.live ? (
                    <a
                      href={project.live.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                      Open {project.live.label}
                    </a>
                  ) : null}
                </div>
              </Reveal>

              <div className={cn("lg:self-start", index % 2 === 1 && "lg:order-1")}>
                {project.flow ? (
                  <div className="rounded-[10px] border border-border bg-card p-6 md:p-8">
                    <p className="mb-6 text-sm text-muted-foreground">How the product flows</p>
                    <FlowDiagram steps={project.flow} label={`${project.name} flow`} />
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
