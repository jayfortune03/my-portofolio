import { Reveal } from "@/app/components/site/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  title: string;
  intro?: string;
  className?: string;
};

export function SectionHeading({ id, title, intro, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <h2 id={id} className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-[44px]">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-lg leading-8 text-muted-foreground">{intro}</p> : null}
    </Reveal>
  );
}
