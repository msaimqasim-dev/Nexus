import { images, perspectives } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

export function ProjectListing() {
  return (
    <section id="property-perspectives" className="section is-strong perspectives" aria-label="Property perspectives">
      <div className="perspectives-intro">
        <p className="label-text eyebrow">PROPERTY PERSPECTIVES / RESIDENTIAL & COMMERCIAL</p>
        <p className="perspective-disclaimer">Representative photography. Not current Nexus listings.</p>
      </div>
      {perspectives.map((item, i) => (
        <article id={item.id} key={item.id} className="perspective-row">
          <ImageReveal className="perspective-image img-hover-zoom">
            <Picture image={images.perspectives[i]} sizes="(min-width:1200px) 49vw, (min-width:768px) 52vw, 100vw" />
            <span className="perspective-image-label label-text">
              <span>{item.number}</span><span>/</span><span>{item.category}</span>
            </span>
          </ImageReveal>
          <div className="perspective-info">
            <Reveal><p className="label-text eyebrow">PROPERTY / {item.number}</p></Reveal>
            <Reveal delay={0.04}><h3 className="heading is-medium">{item.title}</h3></Reveal>
            <Reveal delay={0.08}><p className="paragraph">{item.description}</p></Reveal>
            <Reveal delay={0.1}>
              <dl className="perspective-details">
                {item.details.map((detail) => (
                  <div key={detail.label}>
                    <dt className="label-text">{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal className="perspective-action"><Button {...item.button} variant="light" /></Reveal>
        </article>
      ))}
    </section>
  );
}
