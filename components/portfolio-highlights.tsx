import styles from "./portfolio-highlights.module.css";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";

export default function PortfolioHighlights() {
    const featuredProjects = projects.filter((project) => project.featured);

    return (
        <section className={styles.portfolioSection}>
            <div className={styles.container}>
                <span className={styles.eyebrow}>Portfolio</span>
                <h2 className={styles.heading}>Selected Work</h2>
                <div className={styles.grid}>
                    {featuredProjects.map((project) => (
                        <div key={project.slug} className={styles.projectCard}>
                            {project.image ? (
                                <Image
                                    className={styles.projectImage}
                                    src={project.image}
                                    width={300}
                                    height={200}
                                    alt={project.title}
                                />
                            ) : null}
                            <div className={styles.cardBody}>
                                <span className={styles.typeBadge}>{project.typeBadge}</span>
                                <h3 className={styles.projectTitle}>{project.title}</h3>
                                <p className={styles.projectMeta}>
                                    <strong>Purpose:</strong> {project.purpose}
                                </p>
                                <p className={styles.projectMeta}>
                                    <strong>Built:</strong> {project.description}
                                </p>
                                <p className={styles.projectMeta}>
                                    <strong>Result:</strong> {project.result}
                                </p>
                                {project.technologies.length > 0 ? (
                                    <div className={styles.techList}>
                                        {project.technologies.slice(0, 3).map((tech) => (
                                            <span key={tech} className={styles.techPill}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                ) : null}
                                <div className={styles.projectLinks}>
                                    {project.links.map((link) =>
                                        link.label === "View Code" ? (
                                            <Link
                                                key="view-details"
                                                href={`/portfolio/${project.slug}`}
                                                aria-label={`View Details — ${project.title}`}
                                                className={styles.projectLink}
                                            >
                                                View Details
                                            </Link>
                                        ) : (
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
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Placeholder card for upcoming launches */}
                <div className={styles.gridSecondary}>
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
                <Link href="/portfolio" className={styles.viewAllButton}>
                    View All Projects
                </Link>
            </div>
        </section>
    );
}
