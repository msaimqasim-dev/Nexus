import { ClosingCta } from "@/components/InnerPages";
import { InnerHero } from "@/components/sections/InnerHero";
import { LeadershipTeam } from "@/components/LeadershipTeam";
import { Picture } from "@/components/ui/Picture";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { company, innerHeroes } from "@/content/inner-pages";
import { pageMetadata } from "@/content/metadata";
import { images, site, whyUs } from "@/content/site";
import styles from "@/components/InnerPages.module.css";

export const metadata = pageMetadata("/about", "About Us | Nexus Real Estate Partner",
  "Meet Nexus Real Estate Partner and learn how we approach property sales, marketing, consultancy and investment guidance across Pakistan.",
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
            <h2 id="story-title" className="heading">Your Real Estate Partner Across Pakistan.</h2>
            {company.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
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
      <LeadershipTeam />
      <section className={styles.values} aria-labelledby="about-values-title">
        <div className={styles.wrap}>
          <Reveal className={styles.sectionIntro}><h2 className="heading" id="about-values-title">Our Values.</h2></Reveal>
          <ol className={styles.steps}>
            {whyUs.values.map((value, index) => (
              <li key={value.title}>
                <Reveal delay={index * 0.07}>
                  <p className="label-text eyebrow">{value.label}</p>
                  <h3 className="heading">{value.title}</h3>
                  <p>{value.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ClosingCta title="What would you like to explore?" primary={site.navCta} secondary={{ href: "/services", label: "Explore our services" }} />
    </>
  );
}
