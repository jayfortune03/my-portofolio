import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FlowDiagram } from "@/app/components/projects/FlowDiagram";
import { Reveal } from "@/app/components/site/Reveal";
import { getProject, projects } from "@/app/data/portfolio";
import { getSiteUrl } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  const title = `${project.name} case study`;
  const description = project.description.slice(0, 158);

  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const siteUrl = getSiteUrl();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.name,
      description: project.description,
      url: `${siteUrl}/projects/${project.slug}`,
      creator: { "@type": "Person", name: "Nicholas Fortune", url: siteUrl },
      keywords: project.stack.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/#projects` },
        { "@type": "ListItem", position: 3, name: project.name, item: `${siteUrl}/projects/${project.slug}` },
      ],
    },
  ];

  return (
    <article className="mx-auto max-w-[1200px] px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/#projects" className="hover:text-foreground">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {project.name}
          </li>
        </ol>
      </nav>

      <header className="mt-8 max-w-3xl">
        <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">{project.name}</h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">{project.description}</p>
        {project.live ? (
          <a
            href={project.live.href}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-[6px] border border-border px-4 font-medium hover:border-primary hover:text-primary"
          >
            Open {project.live.label}
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        ) : null}
      </header>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 md:grid-cols-5">
        {[
          ["Company", project.company],
          ["Role", project.role],
          ["Period", project.period],
          ["Type", project.type],
          ["Context", project.context],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-medium leading-6">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
        <div className="space-y-14">
          {project.problem ? (
            <Reveal>
              <h2 className="font-display text-2xl font-bold md:text-3xl">Context</h2>
              <p className="mt-4 text-lg leading-8">{project.problem}</p>
            </Reveal>
          ) : null}

          <Reveal>
            <h2 className="font-display text-2xl font-bold md:text-3xl">What I built</h2>
            <ul className="mt-5 space-y-4">
              {project.contributions.map((item) => (
                <li key={item} className="flex gap-3 text-[17px] leading-8">
                  <span aria-hidden="true" className="mt-[13px] size-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          {project.outcomes?.length ? (
            <Reveal>
              <h2 className="font-display text-2xl font-bold md:text-3xl">Outcome</h2>
              <ul className="mt-5 space-y-4">
                {project.outcomes.map((item) => (
                  <li key={item} className="flex gap-3 text-[17px] leading-8">
                    <span aria-hidden="true" className="mt-[13px] size-1.5 shrink-0 rounded-full bg-milestone" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>

        <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
          {project.flow ? (
            <div className="rounded-[10px] border border-border bg-card p-6">
              <h2 className="mb-6 text-sm text-muted-foreground">How the product flows</h2>
              <FlowDiagram steps={project.flow} label={`${project.name} flow`} />
            </div>
          ) : null}

          <div>
            <h2 className="font-display text-xl font-bold">Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="rounded-full border border-border px-3 py-1 font-mono text-xs">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {project.sources?.length ? (
            <div>
              <h2 className="font-display text-xl font-bold">Public sources</h2>
              <ul className="mt-3">
                {project.sources.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-primary underline-offset-4 hover:underline"
                    >
                      {source.label}
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      <div className="mt-20 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/#projects" className="inline-flex h-11 items-center text-muted-foreground hover:text-foreground">
          Back to all projects
        </Link>
        <Link href={`/projects/${next.slug}`} className="inline-flex h-11 items-center font-medium text-primary hover:underline">
          Next case study: {next.name}
        </Link>
      </div>
    </article>
  );
}
