"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/Brand";
import { SocialLinks } from "@/components/SocialLinks";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { contact } from "@/content/contact";
import { footer, images, services, site } from "@/content/site";
import styles from "./Footer.module.css";

function PinIcon() {
  return (
    <svg className={styles.linkIcon} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 17.5s5.5-4.9 5.5-9.25a5.5 5.5 0 0 0-11 0C4.5 12.6 10 17.5 10 17.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="10" cy="8.25" r="2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function UpIcon() {
  return (
    <svg className={styles.linkIcon} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 16V4.5M5 9.5l5-5 5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Final CTA and footer over a stationary, viewport-fixed photograph.
 * All foreground content scrolls in normal document flow; nothing is
 * scroll-animated, so scrolling back naturally reverses the experience.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [far, setFar] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // Load the photograph well before it is uncovered, and stop painting the
    // fixed layers while the footer is far away. Neither affects layout.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          setFar(false);
        } else {
          setFar(true);
        }
      },
      { rootMargin: "150% 0px 150% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={ref}
      className={styles.footer}
      data-far={far ? "true" : undefined}
      aria-labelledby="footer-cta-title"
    >
      <div className={styles.background} aria-hidden="true">
        {near && <Picture image={images.footer} sizes="100vw" className={styles.backgroundImage} />}
        <div className={styles.backgroundOverlay} />
      </div>

      <div className={styles.cta}>
        <div className={styles.ctaInner}>
          <p className={`label-text ${styles.eyebrow}`}>{footer.ctaEyebrow}</p>
          <h2 id="footer-cta-title" className={`heading ${styles.title}`}>{footer.ctaTitle}</h2>
          <div className={styles.buttons}>
            <Button {...footer.ctaPrimary} />
            <Button {...footer.ctaSecondary} variant="light" />
          </div>
        </div>
      </div>

      <div className={styles.panelWrap}>
        <div className={styles.panel}>
          <div className={styles.panelGradient} aria-hidden="true" />
          <div className={styles.grid}>
            <div className={styles.about}>
              <p className={`heading ${styles.brandTitle}`}>{site.slogan}</p>
              <p className={styles.text}>{footer.description}</p>
              <Link href={footer.contactCta.href} className={styles.contact}>
                <span>{footer.contactCta.label}</span>
                <span className={styles.contactIcon} aria-hidden="true"><ArrowIcon /></span>
              </Link>
              <p className={styles.note}>{footer.contactNote}</p>
            </div>

            <nav className={styles.columns} aria-label="Footer navigation">
              <div>
                <p className={styles.columnTitle}>{footer.columns.explore}</p>
                <ul className={styles.links}>
                  {site.nav.map((item) => (
                    <li key={item.label}><Link className={styles.link} href={item.href}>{item.label}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className={styles.columnTitle}>{footer.columns.services}</p>
                <ul className={styles.links}>
                  {services.items.map((item) => (
                    <li key={item.id}><Link className={styles.link} href={`/services#${item.id}`}>{item.title}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className={styles.columnTitle}>{footer.columns.connect}</p>
                <ul className={`${styles.links} ${styles.contactLinks}`}>
                  <li><a className={styles.link} href={contact.phone.href}>{contact.phone.label}</a></li>
                  <li><a className={styles.link} href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp {contact.whatsapp.label}</a></li>
                  <li><a className={styles.link} href={contact.email.href}>{contact.email.label}</a></li>
                  <li><address className={styles.link}><PinIcon /> {contact.address}</address></li>
                  <li><SocialLinks className={styles.socialLinks} /></li>
                  <li><a className={styles.link} href="#top"><UpIcon /> Back to Top</a></li>
                </ul>
              </div>
              <div className={styles.panelLogo}>
                <BrandLogo background="light" sizes="(max-width: 479px) 116px, (max-width: 767px) 86px, 140px" />
              </div>
            </nav>
          </div>

          <div className={styles.bottom}>
            <p>{footer.copyright}</p>
            <p>{footer.tagline}</p>
          </div>
        </div>
      </div>

      <div className={styles.wordmark} aria-hidden="true">
        <BrandLogo background="dark" sizes="55vw" decorative />
      </div>
    </footer>
  );
}
