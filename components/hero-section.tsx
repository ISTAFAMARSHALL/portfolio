import styles from "./hero-section.module.css";

export default function HeroSection() {
    return (
        <section className={styles.heroSection}>
            <div className={styles.orb} aria-hidden="true" />
            <div className={styles.heroContent}><p className="eyebrow">Code By Istafa · Digital products &amp; front-end experiences</p><h1 className={styles.heading}>I build <em>sharp</em> digital experiences for ideas that deserve to move.</h1><p className={styles.subheading}>Hi, I’m Istafa Anthony Marshall — a front-end developer and product builder creating clean, responsive websites and app experiences for real businesses.</p></div>
            <div className={styles.ctaContainer}>
                <a href="#contact" className={styles.ctaButton}>Start a Project <span aria-hidden="true">↗</span></a>
                <a href="/portfolio" className={styles.secondaryButton}>View My Work</a>
            </div>
            <p className={styles.scrollText}>Websites · landing pages · app interfaces</p>
        </section>
    );
}
