import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import styles from "./page.module.css";

export const metadata = { title: "Selected Work" };

export default function PortfolioPage() {
  return (
    <section className={styles.projectsSection}>
      <p className="eyebrow">Portfolio</p>
      <h1 className={styles.heading}>Selected projects and product explorations.</h1>
      <p className={styles.intro}>A collection of responsive experiences built around a clear user need and practical front-end execution.</p>
      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <article key={project.slug} className={styles.projectCard}>
            {project.image ? (
              <Image src={project.image} alt={`Screenshot of ${project.title}`} className={styles.projectImage} sizes="(max-width: 700px) 100vw, 50vw" />
            ) : (
              <div className={styles.projectPlaceholder} role="img" aria-label={`${project.title} project image placeholder`}>
                <span>Project preview</span>
                <strong>{project.title}</strong>
              </div>
            )}
            <div className={styles.content}>
              {project.category && <p className={styles.projectCategory}>{project.category}</p>}
              <h2 className={styles.projectTitle}>{project.title}</h2>
              <p className={styles.projectDescription}>{project.summary}</p>
              <p className={styles.purpose}><strong>Purpose:</strong> {project.purpose}</p>
              {(project.cardTechnologies ?? project.technologies).length > 0 && (
                <ul className={styles.techList} aria-label={`${project.title} technologies`}>
                  {(project.cardTechnologies ?? project.technologies).map((tech) => <li key={tech} className={styles.techItem}>{tech}</li>)}
                </ul>
              )}
              <div className={styles.projectLinkList}>
                {project.caseStudy !== false && <Link href={`/portfolio/${project.slug}`} className={styles.projectLink}>View case study</Link>}
                {project.links.map((link) => link.href ? (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>{link.label}</a>
                ) : (
                  <p key={link.label} className={styles.projectCode}><span>{link.label}</span> {link.value}</p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
