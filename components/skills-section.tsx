import styles from "./skills-section.module.css";
import {
    FaHtml5,
    FaCss3Alt,
    FaJsSquare,
    FaReact,
    FaGitAlt,
    FaGithub,
} from "react-icons/fa";
import { SiNextdotjs, SiSqlite, SiPostgresql, SiRubyonrails } from "react-icons/si";

const skillCategories = [
    {
        title: "Frontend",
        skills: [
            { name: "React", icon: <FaReact /> },
            { name: "Next.js", icon: <SiNextdotjs /> },
            { name: "JavaScript", icon: <FaJsSquare /> },
            { name: "HTML5", icon: <FaHtml5 /> },
            { name: "CSS3", icon: <FaCss3Alt /> },
        ],
    },
    {
        title: "Backend & Data",
        skills: [
            { name: "Ruby on Rails", icon: <SiRubyonrails /> },
            { name: "PostgreSQL", icon: <SiPostgresql /> },
            { name: "SQLite", icon: <SiSqlite /> },
        ],
    },
    {
        title: "Tools",
        skills: [
            { name: "Git", icon: <FaGitAlt /> },
            { name: "GitHub", icon: <FaGithub /> },
        ],
    },
];

export default function SkillsSection() {
    return (
        <section className={styles.skillsSection}>
            <div className={styles.container}>
                <span className={styles.eyebrow}>Skills</span>
                <h2 className={styles.heading}>Technical Skills</h2>
                <div className={styles.categories}>
                    {skillCategories.map((category) => (
                        <div key={category.title} className={styles.categoryCard}>
                            <h3 className={styles.categoryTitle}>{category.title}</h3>
                            <div className={styles.skillsGrid}>
                                {category.skills.map((skill) => (
                                    <div key={skill.name} className={styles.skillPill}>
                                        <span className={styles.icon}>{skill.icon}</span>
                                        <span className={styles.skillName}>{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
