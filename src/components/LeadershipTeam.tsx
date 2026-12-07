"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { ceoMessage, leadershipTeam } from "@/content/leadership";
import styles from "./LeadershipTeam.module.css";

const [ceo, ...managers] = leadershipTeam;
type TeamMember = (typeof leadershipTeam)[number];

function Portrait({ member, featured = false }: { member: TeamMember; featured?: boolean }) {
  return (
    <ImageReveal className={`${styles.portrait} ${featured ? styles.featuredPortrait : ""}`}>
      <Image
        src={member.image}
        alt={member.name}
        fill
        sizes={featured ? "(min-width: 768px) 42vw, 100vw" : "(min-width: 640px) 33vw, 100vw"}
        className="media-cover"
      />
    </ImageReveal>
  );
}

function MemberDetails({ member, featured = false }: { member: TeamMember; featured?: boolean }) {
  return (
    <>
      <h3 className={`heading ${featured ? "is-subsection" : "is-medium"}`}>{member.name}</h3>
      <p className={`label-text ${styles.designation}`}>{member.designation}</p>
      <p className={styles.description}>{member.description}</p>
    </>
  );
}

export function LeadershipTeam({ showCeoMessage = false }: { showCeoMessage?: boolean }) {
  const reduce = useReducedMotion();

  return (
    <section id="leadership" className={styles.section} aria-labelledby="leadership-title">
      <div className="container">
        <Reveal className={styles.intro}>
          <div>
            <p className="label-text eyebrow">OUR LEADERSHIP</p>
            <h2 className="heading" id="leadership-title">Meet the People Behind Nexus.</h2>
          </div>
          <p className={styles.supporting}>A shared vision. A stronger future.</p>
        </Reveal>

        <article className={styles.featured}>
          <Reveal initial={reduce ? false : { x: -26, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}>
            <Portrait member={ceo} featured />
          </Reveal>
          <Reveal
            className={styles.featuredDetails}
            initial={reduce ? false : { x: 26, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            delay={0.08}
          >
            <MemberDetails member={ceo} featured />
          </Reveal>
        </article>

        {showCeoMessage && (
          <Reveal className={styles.message}>
            <p className="label-text eyebrow">CEO’S MESSAGE</p>
            <h3 className="heading is-subsection">{ceoMessage.title}</h3>
            <blockquote>
              {ceoMessage.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </blockquote>
            <p className={`label-text ${styles.designation}`}>{ceo.name} · {ceo.designation}</p>
          </Reveal>
        )}

        <ul className={styles.managers}>
          {managers.map((member, index) => (
            <Reveal as="li" key={member.name} className={styles.manager} y={24} delay={index * 0.08}>
              <Portrait member={member} />
              <div className={styles.managerDetails}><MemberDetails member={member} /></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
