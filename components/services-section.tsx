import styles from "./services-section.module.css";
import {
    FaLaptopCode,
    FaBolt,
    FaMobileAlt,
    FaUserTie,
    FaCubes,
    FaCode,
} from "react-icons/fa";

const services = [
    {
        icon: <FaLaptopCode />,
        title: "Business Websites",
        description:
            "Clean, responsive websites that give a business a professional home online.",
    },
    {
        icon: <FaBolt />,
        title: "Landing Pages",
        description:
            "Focused, conversion-minded pages built to launch a product, event, or offer.",
    },
    {
        icon: <FaMobileAlt />,
        title: "App Interfaces",
        description:
            "Front-end interfaces for web apps that feel fast, intuitive, and polished.",
    },
    {
        icon: <FaUserTie />,
        title: "Portfolio Sites",
        description:
            "Personal or professional portfolio sites that present your work with confidence.",
    },
    {
        icon: <FaCubes />,
        title: "Product Prototypes",
        description:
            "Working front-end prototypes to test and validate a product idea quickly.",
    },
    {
        icon: <FaCode />,
        title: "Front-End Development",
        description:
            "React and Next.js development for businesses that need a hands-on builder.",
    },
];

export default function ServicesSection() {
    const primaryServices = services.slice(0, 4);
    const secondaryServices = services.slice(4);

    return (
        <section className={styles.servicesSection}>
            <div className={styles.container}>
                <span className={styles.eyebrow}>Services</span>
                <h2 className={styles.heading}>What I Can Build For You</h2>
                <p className={styles.subheading}>
                    Whether you need a new site, a landing page for a launch, or a
                    front-end for your product, I build it clean, responsive, and ready
                    to use.
                </p>
                <div className={styles.grid}>
                    {primaryServices.map((service) => (
                        <div key={service.title} className={styles.card}>
                            <div className={styles.icon}>{service.icon}</div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDescription}>{service.description}</p>
                        </div>
                    ))}
                </div>
                <div className={styles.gridSecondary}>
                    {secondaryServices.map((service) => (
                        <div key={service.title} className={styles.card}>
                            <div className={styles.icon}>{service.icon}</div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDescription}>{service.description}</p>
                        </div>
                    ))}
                </div>
                <a href="/#contact" className={styles.cta}>
                    Let&rsquo;s Build Your Website
                </a>
            </div>
        </section>
    );
}
