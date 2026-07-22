import type { Metadata } from "next";
import { FiDownload } from 'react-icons/fi';
import Image from "next/image";
import resume2 from "@/public/resumes/New_Resume_Sept 2024.png";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Download the resume of Istafa Anthony Marshall, front-end developer and product builder.",
};

export default function ResumePage() {
  const skills = [
    "JavaScript",
    "React",
    "Next.js",
    "Ruby on Rails",
    "CSS & HTML",
    "API Integration",
    "SQLite/PostgreSQL",
  ];

  return (
    <section className={styles.resumeSection}>
      {/* Header with Download Button */}
      <div className={styles.headerWrapper}>
        <h1 className={styles.heading}>My Resume</h1>
        <a
          href="/resumes/NEW-FRONT_END-RESUME-ver.-2.pdf"
          download="Istafa_A_Marshall_Resume.pdf"
          className={styles.downloadButton}
          aria-label="Download My Resume"
        >
          <FiDownload className={styles.downloadIcon} />
          <span>Download PDF</span>
        </a>
      </div>

      {/* Image-Based Resume */}
      <div className={styles.resumeImageWrapper}>
        <Image
          src={resume2}
          alt="Istafa Anthony Marshall's Resume"
          priority
          className={styles.resumeImage}
          sizes="(max-width: 768px) 100vw, 700px"
        />
      </div>

      {/* Skills Section */}
      <div className={styles.details}>
        <h2 className={styles.subheading}>Skills</h2>
        <ul className={styles.skillsList}>
          {skills.map((skill) => (
            <li key={skill} className={styles.skillItem}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
