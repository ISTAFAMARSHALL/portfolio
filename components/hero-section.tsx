import styles from "./hero-section.module.css";

export default function HeroSection() {
    return (
        <section className={styles.heroSection}>
            <div className={styles.glowOrb} aria-hidden="true" />
            <div className={styles.heroContent}>
                <span className={styles.eyebrow}>Code By Istafa</span>
                <h1 className={styles.heading}>
                    Hi, I&rsquo;m <span className={styles.gradientText}>Istafa Anthony Marshall</span> &mdash; a front-end
                    developer and product builder creating clean, responsive websites and app
                    experiences for real businesses.
                </h1>
                <p className={styles.subheading}>
                    I combine customer-focused leadership, modern front-end development, and
                    product thinking to build digital experiences that look sharp, work
                    smoothly, and help users take action.
                </p>
                <div className={styles.ctaContainer}>
                    <a href="/#contact" className={styles.ctaPrimary}>
                        Start a Project
                    </a>
                    <a href="/portfolio" className={styles.ctaSecondary}>
                        View My Work
                    </a>
                </div>
            </div>
            <p className={styles.scrollText}>Scroll down to see my work</p>
        </section>
    );
}
