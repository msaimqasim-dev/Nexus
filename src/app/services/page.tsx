import { ClosingCta, EditorialDetails, Process, SectionIndex } from "@/components/InnerPages";
import { InnerHero } from "@/components/sections/InnerHero";
import { innerHeroes, serviceDetailsList, serviceProcess } from "@/content/inner-pages";
import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata("/services", "Real Estate Sales, Marketing & Consultancy | Nexus",
  "Explore property sales and marketing, consultancy, investment guidance and project marketing from Nexus Real Estate Partner.",
  innerHeroes.services.image);

export default function ServicesPage() {
  return (
    <>
      <InnerHero {...innerHeroes.services} />
      <SectionIndex id="core-services" items={serviceDetailsList} label="Core services" />
      <EditorialDetails items={serviceDetailsList} kind="Service" label="Explore real estate services" />
      <Process eyebrow="OUR APPROACH" title="How We Work Together." steps={serviceProcess} />
      <ClosingCta title="Let’s talk about your property goals." primary={site.navCta} secondary={{ href: "/about#leadership", label: "Meet the Nexus team" }} />
    </>
  );
}
