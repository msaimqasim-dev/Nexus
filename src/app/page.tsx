import { pageMetadata } from "@/content/metadata";
import { ProjectPortfolio } from "@/components/ProjectPortfolio";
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

export const metadata = pageMetadata("/", "Nexus Real Estate Partner | Real Estate Marketing & Sales Pakistan");
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutGrid />
      <TypoTitles lines={typoSolutions.lines} image={images.typoSolutions} mobileText={typoSolutions.mobileText} />
      <SolutionsShowcase />
      <ServicesListing />
      <ProjectPortfolio featured />
      <ImageSplit />
      <WhyUs />
      <LeadershipTeam />
      <Consultation />
    </>
  );
}
