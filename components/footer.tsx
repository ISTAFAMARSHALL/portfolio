"use client";

import React from "react";
import Link from "next/link";
import { FaLinkedin, FaGithub, FaMedium } from "react-icons/fa";
import styles from "./footer.module.css";

export default function Footer() {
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
      name: "Medium",
      icon: <FaMedium />,
      url: "https://medium.com/@istafa.a.marshall",
    },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <Link href="/" className={styles.logo}>
            Code By Istafa
          </Link>
          <p className={styles.tagline}>
            Front-End Developer &amp; Product Builder
          </p>
        </div>

        <ul className={styles.socialIcons}>
          {socialLinks.map((link) => (
            <li key={link.name}>
              <a
                className={styles.icon}
                href={link.url}
                aria-label={link.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className={styles.copyright}>
        &copy; {new Date().getFullYear()} Istafa Anthony Marshall. All rights reserved.
      </p>
    </footer>
  );
}
