import { ClosingCta, EditorialList } from "@/components/InnerPages";
import { InnerHero } from "@/components/sections/InnerHero";
import { LeadershipTeam } from "@/components/LeadershipTeam";
import { Picture } from "@/components/ui/Picture";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { innerHeroes } from "@/content/inner-pages";
import { company, companyTitle, coreValues, differentiators } from "@/content/business";
import { pageMetadata } from "@/content/metadata";
import { images, site } from "@/content/site";
import styles from "@/components/InnerPages.module.css";

export const metadata = pageMetadata("/about", "About Nexus | Real Estate Marketing & Sales Partner",
  "Meet Nexus Real Estate Partner and learn how we support developers across Pakistan through project marketing and professional sales management.",
  innerHeroes.about.image);

export default function AboutPage() {
  return (
    <>
      <InnerHero {...innerHeroes.about} />
      <section className={styles.story} aria-labelledby="story-title">
        <div className={`${styles.wrap} ${styles.storyLayout}`}>
          <ImageReveal className={`${styles.storyImage} img-hover-zoom`}>
            <Picture image={images.about} sizes="(min-width: 768px) 45vw, 100vw" />
          </ImageReveal>
          <Reveal className={styles.storyCopy}>
            <p className="label-text eyebrow">OUR STORY</p>
            <h2 id="story-title" className="heading">{companyTitle}</h2>
            {company.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p><strong>{company.statement}</strong></p>
          </Reveal>
        </div>
      </section>
      <section className={styles.purpose} aria-label="Vision and mission">
        <div className={`${styles.wrap} ${styles.purposeGrid}`}>
          {company.purpose.map((item, index) => (
            <Reveal key={item.title} className={styles.purposeItem} delay={index * 0.08}>
              <h2 className="heading">{item.title}</h2>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <LeadershipTeam showCeoMessage />
      <EditorialList id="our-values" title="Our Values." items={coreValues} />
      <EditorialList id="why-choose-nexus" title="Why Choose Nexus" items={differentiators} />
      <ClosingCta title="Let's Build a Successful Partnership." primary={site.navCta} secondary={{ href: "/services", label: "View Services" }} />
    </>
  );
}
