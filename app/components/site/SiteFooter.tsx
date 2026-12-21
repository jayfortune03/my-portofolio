import { profileLinks } from "@/app/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>Nicholas Fortune, Tangerang, Indonesia</p>
        <div className="flex gap-5">
          <a className="hover:text-foreground" href={profileLinks.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="hover:text-foreground" href={profileLinks.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-foreground" href={profileLinks.email}>
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
