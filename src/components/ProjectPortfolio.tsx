"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { projects, featuredProjectIds } from "@/content/projects";
import { inquiryHref } from "@/content/inquiries";
import styles from "./ProjectPortfolio.module.css";

const filters = ["All Projects", "Completed", "Ongoing"] as const;
type Filter = (typeof filters)[number];

export function ProjectPortfolio({ featured = false }: { featured?: boolean }) {
  const [filter, setFilter] = useState<Filter>("All Projects");
  const visible = featured
    ? featuredProjectIds.flatMap((id) => projects.filter((project) => project.id === id))
    : projects.filter((project) => filter === "All Projects" || project.status === filter);

  return (
    <section className={styles.portfolio} id={featured ? "featured-projects" : "portfolio"} aria-labelledby="portfolio-title">
      <div className="container">
        <Reveal className={styles.intro}>
          <p className="label-text eyebrow">OUR PROJECTS</p>
          <h2 className="heading" id="portfolio-title">{featured ? "Building Partnerships. Delivering Growth." : "Project Portfolio"}</h2>
          {featured && <p>Explore the residential and commercial projects featured in the Nexus portfolio.</p>}
        </Reveal>
        {!featured && (
          <>
            <div className={styles.filters} role="group" aria-label="Filter projects by status">
              {filters.map((option) => (
                <button type="button" className="label-text" key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>
                  {option}
                </button>
              ))}
            </div>
            <p className="sr-only" role="status">{visible.length} projects shown</p>
          </>
        )}
        <ul className={styles.grid}>
          {visible.map((project) => (
            <Reveal as="li" key={project.id} className={styles.card}>
              <div className={styles.meta}><span className="label-text">{project.location}</span><span className="label-text">{project.status}</span></div>
              <h3 className="heading is-medium">{project.name}</h3>
              <p>{project.type}</p>
              {!featured && <Button label="Inquire" aria-label={`Inquire about ${project.name}`} href={inquiryHref("property-investment", project.id)} variant="light" />}
            </Reveal>
          ))}
        </ul>
        {featured && <Button label="All Projects" href="/projects" />}
      </div>
    </section>
  );
}
