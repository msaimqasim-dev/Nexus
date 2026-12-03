import { audience, images } from "@/content/site";
import { ArrowIcon } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";

export function Audience() {
  return (
    <section className="audience-section" aria-labelledby="audience-title">
      <div className="container">
        <Reveal className="audience-header">
          <div>
            <p className="label-text eyebrow">{audience.eyebrow}</p>
            <h2 id="audience-title" className="heading is-xlarge">{audience.title}</h2>
          </div>
          <span className="label-text eyebrow">01 — 03</span>
        </Reveal>
        <div className="audience-grid">
          {audience.cards.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.07} className="h-full">
              <a className="audience-card img-hover-zoom" href={i === 2 ? "#consultation" : "#properties"}>
                <span className="audience-card-heading">
                  <span className="heading is-medium" role="heading" aria-level={3}>{item.name}</span>
                  <span className="label-text">0{i + 1}</span>
                </span>
                <span className="audience-card-photo">
                  <Picture image={images.audience[i]} sizes="(min-width:768px) 33vw, 100vw" />
                  <span className="audience-card-photo-tag label-text">{item.role}</span>
                </span>
                <span className="audience-card-content">
                  <span className="paragraph">{item.text}</span>
                  <span className="audience-card-cta label-text">{item.cta} <ArrowIcon /></span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
