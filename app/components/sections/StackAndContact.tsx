import { Download } from "lucide-react";
import { Reveal } from "@/app/components/site/Reveal";
import { Button } from "@/app/components/ui/button";
import { certification, cvFiles, profileLinks, site, stackGroups } from "@/app/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function StackSection() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-border">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <SectionHeading id="stack-title" title="Stack" />
          <dl className="mt-10 divide-y divide-border border-y border-border">
            {stackGroups.map((group) => (
              <div key={group.label} className="grid gap-2 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
                <dt className="font-medium">{group.label}</dt>
                <dd className="leading-7 text-muted-foreground">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Reveal className="lg:pt-20">
          <h3 className="font-display text-xl font-bold">Certification</h3>
          <p className="mt-3 font-medium">
            {certification.issuer} {certification.name}
          </p>
          <p className="font-mono text-sm text-muted-foreground">{certification.period}</p>
          <p className="mt-3 leading-7 text-muted-foreground">{certification.summary}</p>
          <a
            href={cvFiles.certificate}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex h-11 items-center font-medium text-primary underline-offset-4 hover:underline"
          >
            View certificate (PDF)
          </a>
        </Reveal>
      </div>
    </section>
  );
}

const contactLinks = [
  { label: "LinkedIn", href: profileLinks.linkedin },
  { label: "GitHub", href: profileLinks.github },
  { label: "WhatsApp", href: profileLinks.whatsapp },
];

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <Reveal className="max-w-3xl">
          <h2 id="contact-title" className="font-display text-4xl font-extrabold leading-tight tracking-tight md:text-[56px]">
            Hiring for a frontend or full-stack role?
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {site.availability} Email is the quickest way to reach me. Tell me a bit about the team and what you
            are building.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild>
              <a href={profileLinks.email}>Email Nicholas</a>
            </Button>
            <Button asChild variant="outline">
              <a href={cvFiles.pdf} download>
                <Download aria-hidden="true" />
                Download CV
              </a>
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
