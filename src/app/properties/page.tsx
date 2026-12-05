import { ClosingCta, EditorialDetails, Process, SectionIndex } from "@/components/InnerPages";
import { InnerHero } from "@/components/sections/InnerHero";
import { innerHeroes, propertyCategories, propertyProcess } from "@/content/inner-pages";
import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata("/properties", "Explore Property Opportunities in Pakistan | Nexus",
  "Explore residential plots, villas and homes, apartments and commercial property across Pakistan, and enquire about the category that fits your plans.",
  innerHeroes.properties.image);

export default function PropertiesPage() {
  return (
    <>
      <InnerHero {...innerHeroes.properties} />
      <SectionIndex id="property-categories" items={propertyCategories} label="Property categories" />
      <EditorialDetails items={propertyCategories} kind="Property" label="Explore property categories" />
      <Process eyebrow="PROPERTY ENQUIRIES" title="From Search to Next Step." steps={propertyProcess} />
      <ClosingCta title="Tell us what you’re looking for." primary={site.navCta} secondary={{ href: "/services#investment-guidance", label: "Explore investment guidance" }} />
    </>
  );
}
