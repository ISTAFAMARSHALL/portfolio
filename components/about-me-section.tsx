import styles from "./about-me-section.module.css";

export default function AboutMeSection() {
    return (
        <section className={styles.aboutMeSection}>
            <div className={styles.container}>
                <span className={styles.eyebrow}>About Me</span>
                <h2 className={styles.heading}>
                    From Navy missile defense to building products for people
                </h2>
                <div className={styles.card}>
                    <p className={styles.bio}>
                        My path has taken me from Navy missile-defense technology to over 15
                        years of customer-facing leadership. That combination of technical
                        precision and people-first thinking now drives how I build: clean React
                        and Next.js interfaces that are easy to use and built to help real
                        businesses move forward.
                    </p>
                    <p className={styles.highlight}>
                        Recent build:{" "}
                        <a
                            href="https://www.pausetv.app"
                            className={styles.siteLink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            PauseTV Landing Page
                        </a>{" "}
                        &mdash; the launch page I designed and built to promote Pause TeeVee,
                        my newly shipped streaming app.
                    </p>
                </div>
                <a href="/about-me" className={styles.link}>
                    Learn more about me
                </a>
            </div>
        </section>
    );
}
