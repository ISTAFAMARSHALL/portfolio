import type { Metadata } from "next";
import styles from "./page.module.css";
import Image from "next/image";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Case studies of websites and applications built by Istafa Anthony Marshall, front-end developer and product builder.",
};

function initialsFor(title: string) {
  return title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export default function PortfolioPage() {
  return (
    <section className={styles.projectsSection}>
      <div className={styles.container}>
        <span className={styles.eyebrow}>Portfolio</span>
        <h1 className={styles.heading}>Projects</h1>
        <p className={styles.intro}>
          Real projects I&rsquo;ve designed and built, from client launches to
          full-stack prototypes and shipped apps.
        </p>
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project.slug} className={styles.projectCard}>
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  className={styles.projectImage}
                />
              ) : (
                <div className={styles.projectImagePlaceholder}>
                  <span className={styles.projectImagePlaceholderInitials}>
                    {initialsFor(project.title)}
                  </span>
                  <span className={styles.projectImagePlaceholderLabel}>
                    Screenshot coming soon
                  </span>
                </div>
              )}
              <div className={styles.cardBody}>
                <span className={styles.typeBadge}>{project.typeBadge}</span>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectMeta}>
                  <strong>Problem:</strong> {project.purpose}
                </p>
                <p className={styles.projectMeta}>
                  <strong>What I built:</strong> {project.description}
                </p>
                <p className={styles.projectMeta}>
                  <strong>Result:</strong> {project.result}
                </p>
                {project.technologies.length > 0 ? (
                  <ul className={styles.techList}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className={styles.techItem}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {project.metaBadge ? (
                  <p className={styles.metaBadge}>{project.metaBadge}</p>
                ) : null}
                <div className={styles.projectLinkList}>
                  <a
                    href={`/portfolio/${project.slug}`}
                    className={styles.projectLink}
                  >
                    View Details
                  </a>
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} — ${project.title}`}
                      className={styles.projectLink}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className={`${styles.projectCard} ${styles.comingSoonCard}`}>
            <div className={styles.cardBody}>
              <h3 className={styles.projectTitle}>More Projects Launching Soon</h3>
              <p className={styles.projectMeta}>
                New product builds are in progress. Check back for updates, or{" "}
                <a href="/#contact" className={styles.inlineLink}>
                  get in touch
                </a>{" "}
                to hear more.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
