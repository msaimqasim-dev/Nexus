import Link from "next/link";
import { images, services } from "@/content/site";
import { ArrowIcon } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesListing() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="services-layout">
        <div className="services-sidebar">
          <div className="services-sidebar-inner">
            <div>
              <Reveal><p className="label-text eyebrow is-inverse">{services.eyebrow}</p></Reveal>
              <Reveal delay={0.06}><h2 id="services-title" className="heading is-xlarge">{services.title}</h2></Reveal>
            </div>
            <Link href={services.link.href} className="services-sidebar-link">
              <span className="label-text">{services.link.label}</span>
              <span className="link-arrow"><ArrowIcon /></span>
            </Link>
          </div>
        </div>
        <div className="service-grid">
          {services.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.06} className="flex min-w-0">
              <Link href={`/services#${item.id}`} className="service-card group">
                <span className="service-card-media">
                  <Picture image={images.services[i]} sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" />
                </span>
                <span className="service-card-body">
                  <span className="service-card-top label-text"><span>{item.label}</span><span>↗</span></span>
                  <span className="heading is-medium" role="heading" aria-level={3}>{item.title}</span>
                  <span className="paragraph">{item.text}</span>
                  <span className="service-card-action label-text">{services.cardCta} <ArrowIcon /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
