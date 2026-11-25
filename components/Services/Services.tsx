"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./Services.module.css";

const services = [
  {
    id: "consultation",
    title: "Strategic Consultation",
    description:
      "We assess your IT environment, understand your priorities, and create a practical technology roadmap aligned with your business goals.",
    details: ["IT assessment", "Technology roadmap", "Solution planning"],
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="22" cy="22" r="12" />
        <circle cx="22" cy="22" r="4" />
        <path d="M22 6v6" />
        <path d="M22 32v6" />
        <path d="M6 22h6" />
        <path d="M32 22h6" />
      </svg>
    ),
  },
  {
    id: "implementation",
    title: "Tailored Implementation",
    description:
      "We turn your technology strategy into a working solution through thoughtful deployment, configuration, and integration.",
    details: ["Deployment", "Configuration", "Integration"],
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="8" y="10" width="32" height="24" rx="4" />
        <path d="M16 39h16" />
        <path d="M24 34v5" />
        <path d="M16 18h16" />
        <path d="M16 24h8" />
        <path d="M28 24h4" />
      </svg>
    ),
  },
  {
    id: "optimization",
    title: "Solution Optimization",
    description:
      "We continuously improve your technology environment to increase efficiency, automation, visibility, and overall performance.",
    details: ["Workflow improvement", "Automation", "Performance tuning"],
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M8 35l10-11 7 6 15-18" />
        <path d="M31 12h9v9" />
        <path d="M8 40h32" />
      </svg>
    ),
  },
  {
    id: "support",
    title: "Continuous Support",
    description:
      "Our support continues beyond deployment with troubleshooting, guidance, and ongoing improvements as your environment evolves.",
    details: ["Ongoing assistance", "Troubleshooting", "Continuous improvement"],
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M10 25a14 14 0 0 1 28 0" />
        <path d="M10 25v7a4 4 0 0 0 4 4h3V25h-7z" />
        <path d="M38 25v7a4 4 0 0 1-4 4h-3V25h7z" />
        <path d="M31 39h-7" />
        <path d="M24 11v4" />
      </svg>
    ),
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState("consultation");

  return (
    <section className={styles.section} aria-labelledby="services-title">
      <div className={styles.container}>
        {/* HEADER */}

        <div className={styles.header}>
          <div className={styles.headingContent}>
            <span className={styles.eyebrow}>OUR SERVICES</span>

            <h2 id="services-title" className={styles.title}>
              Technology expertise
              <br />
              that moves you <span>forward.</span>
            </h2>

            <p className={styles.description}>
              From planning and implementation to optimization and ongoing
              support, we help you get more from your IT environment.
            </p>
          </div>

          <div className={styles.headerHint}>
            <span className={styles.hintDot} />
            <span>Hover to explore</span>
          </div>
        </div>

        {/* INTERACTIVE SERVICES */}

        <div
          className={styles.services}
          onMouseLeave={() => setActiveService("consultation")}
          onBlur={(event) => {
  if (!event.currentTarget.contains(event.relatedTarget as Node)) {
    setActiveService("consultation");
  }
}}
        >
          {services.map((service) => {
            const isActive = activeService === service.id;

            return (
              <article
                key={service.id}
                className={`${styles.service} ${
                  isActive ? styles.active : ""
                } ${styles[service.id]}`}
                onMouseEnter={() => setActiveService(service.id)}
                onFocus={() => setActiveService(service.id)}
                tabIndex={0}
                aria-label={service.title}
              >
                <div className={styles.serviceInner}>
                  {/* TOP */}

                  <div className={styles.top}>
                    <div className={styles.iconBox}>{service.icon}</div>

                    <span className={styles.arrow} aria-hidden="true">
                      ↗
                    </span>
                  </div>

                  {/* TITLE */}

                  <div className={styles.titleArea}>
                    <h3>{service.title}</h3>
                  </div>

                  {/* EXPANDED CONTENT */}

                  <div className={styles.details}>
                    <p>{service.description}</p>

                    <div className={styles.tags}>
                      {service.details.map((detail) => (
                        <span key={detail}>{detail}</span>
                      ))}
                    </div>

                    {/* <span className={styles.learnMore}>
                      Discover more
                      <span aria-hidden="true">→</span>
                    </span> */}
                  </div>
                </div>
              </article>
            );
          })}
         
        </div>
         <div className={styles.servicesCta}>
  <Link href="/services" className={styles.servicesCtaButton}>
    Explore Our Services
    <span aria-hidden="true">↗</span>
  </Link>
</div>
      </div>
    </section>
  );
}