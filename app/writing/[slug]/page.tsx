import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/app/data/writing";
import { getSiteUrl } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return {};
  }

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: {
      type: "article",
      url: `/writing/${article.slug}`,
      title: article.title,
      description: article.description,
      publishedTime: article.published,
      authors: ["Nicholas Fortune"],
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: article.title }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: ["/twitter-image"] },
  };
}

function readingMinutes(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const fullText = article.blocks
    .map((block) =>
      block.type === "ul" ? block.items.join(" ") : block.type === "steps" ? block.items.map((item) => `${item.title} ${item.body}`).join(" ") : block.text,
    )
    .join(" ");
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    url: `${siteUrl}/writing/${article.slug}`,
    author: { "@type": "Person", name: "Nicholas Fortune", url: siteUrl },
  };

  return (
    <article className="mx-auto max-w-[720px] px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/#how-i-work" className="hover:text-foreground">
          How I work
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-foreground">Write-up</span>
      </nav>

      <header className="mt-8 border-b border-border pb-8">
        <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl">{article.title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">{article.description}</p>
        <p className="mt-6 font-mono text-sm text-muted-foreground">
          <time dateTime={article.published}>{article.publishedLabel}</time> · {readingMinutes(fullText)} min read · Nicholas
          Fortune
        </p>
      </header>

      <div className="mt-10 space-y-6 text-[17px] leading-8">
        {article.blocks.map((block, index) => {
          if (block.type === "h2") {
            return (
              <h2 key={index} className="pt-6 font-display text-2xl font-bold leading-tight md:text-3xl">
                {block.text}
              </h2>
            );
          }

          if (block.type === "ul") {
            return (
              <ul key={index} className="space-y-3">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[13px] size-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            );
          }

          if (block.type === "steps") {
            return (
              <ol key={index} className="relative space-y-8 pl-10">
                <span aria-hidden="true" className="route-line absolute bottom-2 left-[9px] top-2 w-[2px]" />
                {block.items.map((item, step) => (
                  <li key={item.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-10 top-1.5 grid size-5 place-items-center rounded-[4px] bg-primary font-mono text-[11px] leading-none text-primary-foreground"
                    >
                      {step + 1}
                    </span>
                    <h3 className="font-display text-xl font-bold leading-snug">{item.title}</h3>
                    <p className="mt-2 text-muted-foreground">{item.body}</p>
                  </li>
                ))}
              </ol>
            );
          }

          return <p key={index}>{block.text}</p>;
        })}
      </div>

      <footer className="mt-16 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/projects/liojastip" className="inline-flex h-11 items-center font-medium text-primary hover:underline">
          Read the LioJastip case study
        </Link>
        <Link href="/#contact" className="inline-flex h-11 items-center text-muted-foreground hover:text-foreground">
          Get in touch
        </Link>
      </footer>
    </article>
  );
}
