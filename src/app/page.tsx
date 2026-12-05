import { pageMetadata } from "@/content/metadata";
import { Hero } from "@/components/sections/Hero";
import { AboutGrid } from "@/components/sections/AboutGrid";
import { TypoTitles } from "@/components/sections/TypoTitles";
import { SolutionsShowcase } from "@/components/sections/SolutionsShowcase";
import { ServicesListing } from "@/components/sections/ServicesListing";
import { ImageSplit } from "@/components/sections/ImageSplit";
import { WhyUs } from "@/components/sections/WhyUs";
import { LeadershipTeam } from "@/components/LeadershipTeam";
import { Consultation } from "@/components/sections/Consultation";
import { images, typoSolutions } from "@/content/site";

export const metadata = pageMetadata("/", "Nexus Real Estate Partner | Property Services Across Pakistan");

/**
 * Homepage. StatementReveal, the second TypoTitles instance, ProjectListing,
 * the FAQ and Audience are intentionally not rendered; their files are kept
 * for future inner pages.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutGrid />
      <TypoTitles lines={typoSolutions.lines} image={images.typoSolutions} mobileText={typoSolutions.mobileText} />
      <SolutionsShowcase />
      <ServicesListing />
      <ImageSplit />
      <WhyUs />
      <LeadershipTeam />
      <Consultation />
    </>
  );
}
