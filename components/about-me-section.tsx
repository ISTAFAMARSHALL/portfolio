import styles from "./about-me-section.module.css";

export default function AboutMeSection() {
    return (
        <section className={styles.aboutMeSection}>
            <div className={styles.container}>
                <p className="eyebrow">The perspective behind the work</p><h2 className={styles.heading}>Technical craft, grounded in people.</h2>
                <p className={styles.bio}>
                    My path has taken me from Navy missile defense to customer-facing leadership and now to building on the web. Each chapter taught me to stay clear under pressure, listen closely, and focus on what people need.
                </p>
                <p className={styles.bio}>
                    Today, I bring that perspective to front-end development and product building — shaping practical, responsive experiences with React, Next.js, and a strong eye for the user journey.
                </p>
                <p className={styles.highlight}>Recent work includes the <a href="https://nimbus-fug8g3dhc-istafa-anthony-marshalls-projects.vercel.app" className={styles.siteLink} target="_blank" rel="noopener noreferrer">PauseTV Landing Page</a>, a polished product presence created to introduce the new Pause TeeVee app and guide visitors to its available installation options.</p>
                <a href="/about-me" className={styles.link}>
                    Learn more about me
                </a>
            </div>
        </section>
    );
}
