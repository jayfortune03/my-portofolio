import { CareerJourney } from "@/app/components/journey/CareerJourney";
import { ProjectsExplorer } from "@/app/components/projects/ProjectsExplorer";
import { FeaturedWork } from "@/app/components/sections/FeaturedWork";
import { Hero } from "@/app/components/sections/Hero";
import { HowIWork } from "@/app/components/sections/HowIWork";
import { SectionHeading } from "@/app/components/sections/SectionHeading";
import { ContactSection, StackSection } from "@/app/components/sections/StackAndContact";
import { projects } from "@/app/data/portfolio";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <CareerJourney />
      <section id="projects" aria-labelledby="projects-title" className="border-t border-border">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            id="projects-title"
            title="All projects"
            intro={`Work from Lion Parcel and earlier jobs, one freelance contribution and ${projects.filter((project) => project.context === "Personal MVP").length} personal MVPs. Each card opens a longer write-up.`}
          />
          <ProjectsExplorer />
        </div>
      </section>
      <HowIWork />
      <StackSection />
      <ContactSection />
    </>
  );
}
