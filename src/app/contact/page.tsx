import { InnerHero } from "@/components/sections/InnerHero";
import { InquiryForm } from "@/components/sections/Consultation";
import { Faq } from "@/components/sections/Faq";
import { Reveal } from "@/components/ui/Reveal";
import { innerHeroes, parseInterest } from "@/content/inner-pages";
import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";
import styles from "@/components/InnerPages.module.css";

export const metadata = pageMetadata("/contact", "Contact Nexus | Book a Property Consultation",
  "Start a property enquiry with Nexus Real Estate Partner about buying, selling, investing or planning a project anywhere in Pakistan.",
  innerHeroes.contact.image);

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ interest?: string | string[] }>;
}) {
  const interest = parseInterest((await searchParams).interest);
  return (
    <>
      <InnerHero {...innerHeroes.contact} />
      <section id="consultation" className={styles.contactSection} aria-labelledby="contact-info-title">
        <div className={`${styles.wrap} ${styles.contactLayout}`}>
          <Reveal className={styles.contactInfo}>
            <p className="label-text eyebrow">PROPERTY CONSULTATION</p>
            <h2 className="heading" id="contact-info-title">{site.name}</h2>
            <p className={styles.coverage}>Serving clients across Pakistan.</p>
            <p>Share your preferred area and what you would like to discuss. A few details about your plans can help shape the conversation.</p>
          </Reveal>
          <Reveal className={`form-panel ${styles.contactPanel}`}>
            <InquiryForm key={interest} extended initialInterest={interest} />
          </Reveal>
        </div>
      </section>
      <section className={styles.faq} aria-labelledby="contact-faq-title">
        <div className={`${styles.wrap} ${styles.faqLayout}`}>
          <Reveal className={styles.sectionIntro}>
            <p className="label-text eyebrow">BEFORE YOU ENQUIRE</p>
            <h2 className="heading" id="contact-faq-title">Frequently Asked Questions.</h2>
          </Reveal>
          <Faq />
        </div>
      </section>
    </>
  );
}
