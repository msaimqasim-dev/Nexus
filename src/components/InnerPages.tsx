import Link from "next/link";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import type { ImageAsset } from "@/content/site";
import styles from "./InnerPages.module.css";

type EditorialItem = {
  id: string;
  title: string;
  description: string;
  image: ImageAsset;
  considerations?: readonly string[];
  aliases?: readonly string[];
  expansion?: { eyebrow: string; title: string; description: string; items: readonly Step[] };
  button: { label: string; href: string };
};

type IndexItem = Pick<EditorialItem, "id" | "title">;

function number(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function SectionIndex({ id, items, label, legacyId }: { id: string; items: readonly IndexItem[]; label: string; legacyId?: string }) {
  return (
    <nav id={id} className={styles.index} aria-label={label}>
      {legacyId && <span id={legacyId} className={styles.anchor} aria-hidden="true" />}
      <ol className={`container ${styles.indexList}`}>
        {items.map((item, index) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>
              <span className="label-text" aria-hidden="true">{number(index)}</span>
              {item.title}
              <ArrowIcon />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function EditorialDetails({ items, kind, label }: { items: readonly EditorialItem[]; kind: "Market Segment" | "Service"; label: string }) {
  return (
    <section className={styles.details} aria-label={label}>
      <div className="container">
        {kind === "Market Segment" && <p className={`label-text ${styles.disclosure}`}>Illustrative stock photography for general market segments.</p>}
        {items.map((item, index) => (
          <article key={item.id} id={item.id} className={styles.editorial} aria-labelledby={`${item.id}-title`}>
            {item.aliases?.map((alias) => <span key={alias} id={alias} className={styles.anchor} aria-hidden="true" />)}
            <ImageReveal className={`${styles.editorialImage} img-hover-zoom`}>
              <Picture image={item.image} sizes="(min-width: 900px) 52vw, 100vw" />
            </ImageReveal>
            <Reveal className={styles.editorialCopy}>
              <p className="label-text eyebrow">{kind} / {number(index)}</p>
              <h2 className="heading" id={`${item.id}-title`}>{item.title}</h2>
              <p>{item.description}</p>
              {item.considerations && (
                <ul className={styles.considerations} aria-label="Key activities">
                  {item.considerations.map((consideration) => <li key={consideration}>{consideration}</li>)}
                </ul>
              )}
              <Button {...item.button} aria-label={`${item.button.label} about ${item.title}`} variant="light" />
            </Reveal>
            {item.expansion && (
              <details className={styles.expansion}>
                <summary>
                  <span>
                    <span className={`label-text eyebrow ${styles.expansionLabel}`}>{item.expansion.eyebrow}</span>
                    <span className="heading is-subsection">{item.expansion.title}</span>
                  </span>
                  <span className={styles.expansionIcon} aria-hidden="true" />
                </summary>
                <p>{item.expansion.description}</p>
                <ol className={styles.compactList}>
                  {item.expansion.items.map((entry, index) => (
                    <li key={entry.title}>
                      <span className="label-text eyebrow" aria-hidden="true">{number(index)}</span>
                      <div><h3 className="heading is-medium">{entry.title}</h3><p>{entry.text}</p></div>
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

type Step = { title: string; text: string; href?: string };

export function EditorialList({ id, eyebrow, title, description, items, actions }: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: readonly Step[];
  actions?: React.ReactNode;
}) {
  return (
    <section id={id} className={styles.values} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal className={styles.sectionIntro}>
          {eyebrow && <p className="label-text eyebrow">{eyebrow}</p>}
          <h2 className="heading" id={`${id}-title`}>{title}</h2>
          {description && <p>{description}</p>}
        </Reveal>
        <ol className={styles.compactList}>
          {items.map((item, index) => (
            <li key={item.title}>
              <span className="label-text eyebrow" aria-hidden="true">{number(index)}</span>
              <div>
                <h3 className="heading is-medium">{item.title}</h3>
                <p>{item.text}</p>
                {item.href && <Link className="text-link" href={item.href} aria-label={`Inquire about ${item.title}`}>Inquire <ArrowIcon /></Link>}
              </div>
            </li>
          ))}
        </ol>
        {actions && <div className={styles.listActions}>{actions}</div>}
      </div>
    </section>
  );
}

export function Process({ eyebrow, title, steps }: { eyebrow: string; title: string; steps: readonly Step[] }) {
  return (
    <section className={styles.process} aria-labelledby="process-title">
      <div className="container">
        <Reveal className={styles.sectionIntro}>
          <p className="label-text eyebrow is-inverse">{eyebrow}</p>
          <h2 className="heading" id="process-title">{title}</h2>
        </Reveal>
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.06}>
                <p className="label-text eyebrow is-inverse" aria-hidden="true">{number(index)}</p>
                <h3 className="heading is-medium">{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ClosingCta({ title, description, primary, secondary }: {
  title: string;
  description?: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}) {
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <Reveal className={`container ${styles.closingLayout}`}>
        <div>
          <h2 className="heading is-subsection" id="closing-title">{title}</h2>
          {description && <p className={styles.closingDescription}>{description}</p>}
        </div>
        <div className={styles.actions}>
          <Button {...primary} />
          <Link href={secondary.href} className="text-link">{secondary.label}<ArrowIcon /></Link>
        </div>
      </Reveal>
    </section>
  );
}
