import { ClosingCta, EditorialDetails, EditorialList, Process, SectionIndex } from "@/components/InnerPages";
import { InnerHero } from "@/components/sections/InnerHero";
import { Button } from "@/components/ui/Button";
import { innerHeroes, serviceDetailsList } from "@/content/inner-pages";
import { partnerships, serviceProcess } from "@/content/business";
import { inquiryHref } from "@/content/inquiries";
import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata("/services", "Project Marketing & Sales Management | Nexus",
  "Explore Nexus project marketing, sales management, digital marketing, branding and partnership opportunities for real estate developers across Pakistan.",
  innerHeroes.services.image);

export default function ServicesPage() {
  return (
    <>
      <InnerHero {...innerHeroes.services} />
      <SectionIndex id="core-services" items={serviceDetailsList} label="Core services" />
      <EditorialDetails items={serviceDetailsList} kind="Service" label="Explore real estate services" />
      <Process eyebrow="OUR WORKING PROCESS" title="A Structured Approach. A Clear Strategy. A Shared Vision for Success." steps={serviceProcess} />
      <EditorialList id="partnerships" eyebrow="PARTNERSHIP OPPORTUNITIES" title="Let's Grow Together."
        description="We are ready to explore new opportunities with real estate developers and project owners."
        items={partnerships.map((item) => ({ ...item, href: inquiryHref(item.id) }))}
        actions={<Button label="Let's Partner" href={site.navCta.href} />}
      />
      <ClosingCta title="Discuss Your Project with Nexus." primary={site.navCta} secondary={{ href: "/projects", label: "View Projects" }} />
    </>
  );
}
