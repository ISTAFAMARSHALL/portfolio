'use client';

import { useState } from 'react';
import styles from "./contact-section.module.css";
import { FaLinkedin, FaGithub, FaMedium } from "react-icons/fa";

export default function ContactSection() {
    const [state, setState] = useState({ errors: null, message: null });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const socialLinks = [
        {
            name: "LinkedIn",
            icon: <FaLinkedin />,
            url: "https://www.linkedin.com/in/istafa-a-marshall/",
        },
        {
            name: "GitHub",
            icon: <FaGithub />,
            url: "https://github.com/ISTAFAMARSHALL",
        },
        {
            name: "X",
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="currentColor"
                >
                    <path d="M23.093 1.51a.812.812 0 0 0-1.247.17l-9.233 12.35-9.235-12.35a.812.812 0 0 0-1.247-.17L.372 2.954a.813.813 0 0 0-.17 1.247L10.18 13.5.2 22.8a.812.812 0 0 0 .17 1.247l1.759 1.444a.812.812 0 0 0 1.247-.17l9.234-12.35 9.234 12.35a.812.812 0 0 0 1.247.17l1.759-1.444a.812.812 0 0 0 .17-1.247L13.82 13.5l9.978-9.3a.812.812 0 0 0-.17-1.247L23.093 1.51z"></path>
                </svg>
            ),
            url: "https://x.com/IstafaMarshall",
        },
        {
            name: "Medium",
            icon: <FaMedium />,
            url: "https://medium.com/@istafa.a.marshall",
        },
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const contentType = response.headers.get('content-type');
            const result = contentType?.includes('application/json')
                ? await response.json()
                : { message: 'Unable to submit the form right now. Please email me directly instead.' };

            if (response.ok) {
                setState({ errors: null, message: 'Form submitted successfully!' });
                // Reset the form fields
                setFormData({
                    name: '',
                    email: '',
                    message: '',
                });
            } else {
                setState({ errors: [result.message || 'Unable to submit the form right now. Please email me directly instead.'], message: null });
            }
        } catch (error) {
            setState({ errors: ['An error occurred while submitting the form. Please try again.'], message: null });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className={styles.contactSection} id="contact">
            <div className={styles.container}>
                <p className="eyebrow">Let’s work together</p><h2 className={styles.heading}>Have a launch, website, or product idea in mind?</h2>
                <p className={styles.intro}>Whether you’re a client, recruiter, or collaborator, I’d be glad to hear what you’re building.</p>
                <p className={styles.emailCTA}>
                    Or email me directly at{" "}
                    <a href="mailto:istafamarshall@me.com">istafamarshall@me.com</a>
                </p>
                <form className={styles.contactForm} onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Your Message"
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
                        {isSubmitting ? 'Sending…' : <>Send project inquiry <span aria-hidden="true">↗</span></>}
                    </button>

                    {/* Form Errors */}
                    {state.errors && (
                        <ul className={styles.formErrors}>
                            {state.errors.map((error) => (
                                <li key={error}>{error}</li>
                            ))}
                        </ul>
                    )}

                    {/* Success Message */}
                    {state.message && (
                        <p className={styles.formSuccess}>{state.message}</p>
                    )}
                </form>
                <div className={styles.socialLinks}>
                    {socialLinks.map((link, index) => (
                        <a
                            key={index}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialIcon}
                            aria-label={link.name}
                        >
                            {link.icon}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
