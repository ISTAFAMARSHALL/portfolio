import styles from "./portfolio-highlights.module.css";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function PortfolioHighlights() {
  return (
    <section className={styles.portfolioSection}>
      <div className={styles.container}>
        <p className="eyebrow">Selected work</p>
        <h2 className={styles.heading}>Built to be clear, useful, and ready for real people.</h2>
        <div className={styles.grid}>
          {projects.slice(0, 2).map((project, index) => {
            const liveDemo = project.links.find((link) => link.label === "Live demo" && link.href);

            return (
              <article className={styles.projectCard} key={project.slug}>
                {project.image ? (
                  <Image className={styles.projectImage} src={project.image} alt={`Screenshot of ${project.title}`} sizes="(max-width: 720px) 100vw, 50vw" />
                ) : (
                  <div className={styles.projectPlaceholder} role="img" aria-label={`${project.title} project image placeholder`}>
                    <span>Project preview</span>
                    <strong>{project.title}</strong>
                  </div>
                )}
                <div className={styles.cardContent}>
                  <p className={styles.projectNumber}>0{index + 1} / {project.category ?? "case study"}</p>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDescription}>{project.summary}</p>
                  <p className={styles.meta}><strong>Built:</strong> {project.built}</p>
                  {(project.cardTechnologies ?? project.technologies).length > 0 && <ul className={styles.techList}>{(project.cardTechnologies ?? project.technologies).map((technology) => <li key={technology}>{technology}</li>)}</ul>}
                  <div className={styles.projectLinks}>
                    {project.caseStudy !== false && <Link href={`/portfolio/${project.slug}`} className={styles.projectLink}>Case study <span aria-hidden="true">↗</span></Link>}
                    {liveDemo?.href && <a href={liveDemo.href} target="_blank" rel="noopener noreferrer" className={styles.demoLink}>Live demo</a>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <Link href="/portfolio" className={styles.viewAllButton}>View all projects <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
