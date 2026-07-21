import { notFound } from "next/navigation";
import ImageSlideShow from "@/components/image-slide-show";
import { projectBySlug } from "@/data/projects";
import styles from "./page.module.css";

export default function ProjectSlugPage({ params }) { const project = projectBySlug[params.slug]; if (!project) notFound(); return <section className={styles.projectSection}><p className="eyebrow">Project case study</p><h1 className={styles.title}>{project.title}</h1><p className={styles.description}>{project.summary}</p><ImageSlideShow slug={project.slug} /><div className={styles.details}><div><h2 className={styles.subheading}>The purpose</h2><p>{project.purpose}</p></div><div><h2 className={styles.subheading}>What I built</h2><p>{project.built}</p></div></div><h2 className={styles.subheading}>Technology</h2><ul className={styles.techList}>{project.technologies.map((tech) => <li key={tech} className={styles.techItem}>{tech}</li>)}</ul><h2 className={styles.subheading}>Included</h2><ul className={styles.featureList}>{project.features.map((feature) => <li key={feature} className={styles.featureItem}>{feature}</li>)}</ul></section>; }
