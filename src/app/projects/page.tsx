import { ClosingCta, EditorialDetails, SectionIndex } from "@/components/InnerPages";
import { ProjectPortfolio } from "@/components/ProjectPortfolio";
import { InnerHero } from "@/components/sections/InnerHero";
import { innerHeroes, marketSegmentDetails } from "@/content/inner-pages";
import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata("/projects", "Real Estate Projects | Nexus Real Estate Partner",
  "Explore the residential and commercial developments featured in the Nexus Real Estate Partner marketing and sales portfolio.",
  innerHeroes.projects.image);

export default function ProjectsPage() {
  return (
    <>
      <InnerHero {...innerHeroes.projects} />
      <ProjectPortfolio />
      <SectionIndex id="market-segments" legacyId="property-categories" items={marketSegmentDetails} label="Market segments" />
      <EditorialDetails items={marketSegmentDetails} kind="Market Segment" label="Explore our market segments" />
      <ClosingCta
        title="Have a Real Estate Project to Promote?"
        description="Let's discuss your project, marketing objectives and potential partnership opportunities."
        primary={site.navCta}
        secondary={{ href: "/services#partnerships", label: "View Partnerships" }}
      />
    </>
  );
}
