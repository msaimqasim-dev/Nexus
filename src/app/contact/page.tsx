import { InnerHero } from "@/components/sections/InnerHero";
import { InquiryForm } from "@/components/sections/Consultation";
import { Faq } from "@/components/sections/Faq";
import { SocialLinks } from "@/components/SocialLinks";
import { Reveal } from "@/components/ui/Reveal";
import { innerHeroes } from "@/content/inner-pages";
import { parseInterest, parseProject } from "@/content/inquiries";
import { contact } from "@/content/contact";
import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";
import styles from "@/components/InnerPages.module.css";

export const metadata = pageMetadata("/contact", "Contact Nexus | Real Estate Marketing Partnerships",
  "Contact Nexus in Sahiwal to discuss strategic real estate marketing, sales management and partnerships for projects across Pakistan.",
  innerHeroes.contact.image);

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ interest?: string | string[]; project?: string | string[] }>;
}) {
  const params = await searchParams;
  const project = parseProject(params.project);
  const interest = parseInterest(params.interest) || (project ? "property-investment" : "");
  return (
    <>
      <InnerHero {...innerHeroes.contact} />
      <section id="consultation" className={styles.contactSection} aria-labelledby="contact-info-title">
        <div className={`${styles.wrap} ${styles.contactLayout}`}>
          <Reveal className={styles.contactInfo}>
            <p className="label-text eyebrow">CONTACT INFORMATION</p>
            <h2 className="heading" id="contact-info-title">{site.name}</h2>
            <p className={styles.coverage}>{contact.coverage}</p>
            <address className={styles.contactAddress}>{contact.address}</address>
            <div className={styles.contactMethods}>
              <a href={contact.phone.href}>Call {contact.phone.label}</a>
              <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp {contact.whatsapp.label}</a>
              <a href={contact.email.href}>Email {contact.email.label}</a>
            </div>
            <p>Website listed in the company profile: {contact.website}</p>
            <SocialLinks className={styles.socialLinks} />
          </Reveal>
          <Reveal className={`form-panel ${styles.contactPanel}`}>
            <InquiryForm key={`${interest}:${project?.id ?? ""}`} extended initialInterest={interest} initialProject={project?.name} />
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
