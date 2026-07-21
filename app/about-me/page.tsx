import React from "react";
import type { Metadata } from "next";
import profileIMG from "@/public/images/profile/C65EE828-4A30-462F-97EB-20BD146599E1_4_5005_c.jpeg";
import styles from "./page.module.css";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Istafa Anthony Marshall's path from Navy Cryptologic Technician to customer service leader to front-end developer and product builder.",
};

export default function AboutMe() {
  const timelineEvents = [
    {
      date: "2005 - 2015",
      title: "Cryptologic Technician | US Navy",
      description:
        "Specialized in anti-missile defense systems and technical analysis, bringing precision and discipline to every task.",
    },
    {
      date: "2015 - 2022",
      title: "Customer Service Manager | Global Enterprises",
      description:
        "Led a team of 20, achieving a consistent 40% profit margin while improving customer satisfaction.",
    },
    {
      date: "2021 - 2022",
      title: "Software Engineering Student | Flatiron School",
      description:
        "Mastered full-stack development with technologies like JavaScript, React, and Ruby on Rails.",
    },
    {
      date: "2022 - Present",
      title: "Front-End Developer & Product Builder | Code By Istafa",
      description:
        "Freelance developer building responsive websites and app interfaces with a focus on user experience and performance.",
    },
  ];

  const skills = [
    "JavaScript",
    "React",
    "Next.js",
    "Ruby on Rails",
    "CSS & HTML",
    "API Integration (e.g., Mailjet)",
    "Git/GitHub",
  ];

  const certifications = [
    "Cisco Certified Network Associate (CCNA)",
    "Flatiron School Software Engineering Certificate",
  ];

  return (
    <section className={styles.aboutSection}>
      <span className={styles.eyebrow}>About Me</span>
      <h1 className={styles.heading}>Istafa Anthony Marshall</h1>
      <p className={styles.role}>Front-End Developer &amp; Product Builder</p>
      <div className={styles.content}>
        {/* Profile Section */}
        <Image
          src={profileIMG}
          alt="Istafa Anthony Marshall"
          width={500}
          height={650}
          className={styles.profileImage}
        />
        <div className={styles.text}>
          <p>
            My path into technology started early &mdash; setting up gadgets and
            fixing electronics for family was second nature long before it was a
            career. That curiosity led me to programming in high school, then
            into the Navy as a Cryptologic Technician working on anti-missile
            defense systems, where precision and discipline weren&apos;t optional.
          </p>
          <p>
            From there, I spent over 15 years in customer-facing leadership,
            learning how to understand people, manage expectations, and deliver
            results under pressure. Today, as a front-end developer and product
            builder, I bring that same discipline and user-first mindset to
            building websites and app interfaces for real businesses.
          </p>
        </div>
      </div>

      {/* Timeline Section */}
      <div className={styles.timelineSection}>
        <h2 className={styles.subheading}>Career Timeline</h2>
        <div className={styles.timeline}>
          {timelineEvents.map((event) => (
            <div key={event.title} className={styles.timelineEvent}>
              <div className={styles.timelineDate}>{event.date}</div>
              <div className={styles.timelineContent}>
                <h3 className={styles.timelineTitle}>{event.title}</h3>
                <p className={styles.timelineDescription}>
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills and Certifications Section */}
      <div className={styles.skillsCertificationsSection}>
        <h2 className={styles.subheading}>Skills</h2>
        <ul className={styles.skillsList}>
          {skills.map((skill) => (
            <li key={skill} className={styles.skillItem}>
              {skill}
            </li>
          ))}
        </ul>
        <h2 className={styles.subheading}>Certifications</h2>
        <ul className={styles.certificationsList}>
          {certifications.map((certification) => (
            <li key={certification} className={styles.certificationItem}>
              {certification}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
