import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import ImageSlideShow from "@/components/image-slide-show";
import { getProjectBySlug } from "@/lib/projects";

function initialsFor(title) {
  return title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params?.slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.description,
  };
}

export default function ProjectSlugPage({ params }) {
  const project = getProjectBySlug(params?.slug);

  if (!project) {
    return <p className={styles.notFound}>Project not found</p>;
  }

  return (
    <section className={styles.projectSection}>
      <div className={styles.container}>
        <Link href="/portfolio" className={styles.backLink}>
          &larr; Back to all projects
        </Link>
        <span className={styles.typeBadge}>{project.typeBadge}</span>
        <h1 className={styles.title}>{project.title}</h1>

        <div className={styles.slideshowFrame}>
          {project.hasGallery ? (
            <ImageSlideShow slug={project.slug} />
          ) : project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              className={styles.singleImage}
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <span className={styles.imagePlaceholderInitials}>
                {initialsFor(project.title)}
              </span>
              <span className={styles.imagePlaceholderLabel}>
                Screenshots coming soon
              </span>
            </div>
          )}
        </div>

        <div className={styles.detailGrid}>
          <div className={styles.detailCard}>
            <h2 className={styles.subheading}>Problem</h2>
            <p className={styles.description}>{project.purpose}</p>
          </div>
          <div className={styles.detailCard}>
            <h2 className={styles.subheading}>What I Built</h2>
            <p className={styles.description}>{project.description}</p>
          </div>
          <div className={styles.detailCard}>
            <h2 className={styles.subheading}>Result</h2>
            <p className={styles.description}>{project.result}</p>
          </div>
        </div>

        {project.technologies.length > 0 ? (
          <>
            <h3 className={styles.subheading}>Technologies Used</h3>
            <ul className={styles.techList}>
              {project.technologies.map((tech) => (
                <li key={tech} className={styles.techItem}>
                  {tech}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {project.features.length > 0 ? (
          <>
            <h3 className={styles.subheading}>Key Features</h3>
            <ul className={styles.featureList}>
              {project.features.map((feature) => (
                <li key={feature} className={styles.featureItem}>
                  {feature}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {project.metaBadge ? (
          <p className={styles.metaBadge}>{project.metaBadge}</p>
        ) : null}

        <div className={styles.projectLinks}>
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
    </section>
  );
}
