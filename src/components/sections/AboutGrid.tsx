import { about, images } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

export function AboutGrid() {
  return (
    <section id="about" className="section about-grid" aria-labelledby="about-title">
      <div className="about-col">
        <Reveal><p className="label-text eyebrow">{about.eyebrow}</p></Reveal>
        <Reveal delay={0.06}><h2 id="about-title" className="heading is-large">{about.title}</h2></Reveal>
        <Reveal delay={0.12} className="about-desktop-cta"><Button {...about.button} /></Reveal>
      </div>
      <div className="about-photo">
        <ImageReveal className="absolute inset-0 h-full w-full">
          <div className="img-hover-zoom absolute inset-0"><Picture image={images.about} sizes="(min-width:1024px) 35vw, (min-width:768px) 50vw, 100vw" /></div>
        </ImageReveal>
      </div>
      <div className="about-col">
        <Reveal delay={0.06}><span className="gold-rule mb-1 w-12" /></Reveal>
        <Reveal delay={0.12} className="grid gap-4">
          {about.paragraphs.map((paragraph) => <p key={paragraph} className="about-copy">{paragraph}</p>)}
        </Reveal>
        <Reveal delay={0.16} className="about-mobile-cta"><Button {...about.button} /></Reveal>
      </div>
    </section>
  );
}
