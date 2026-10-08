import Link from "next/link";
import styles from "./Solutions.module.css";

const solutions = [
  {
    title: "Identity & Access",
    description:
      "Manage identities, users, privileges, and access across your organization.",
    className: "identity",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="11" y="20" width="26" height="20" rx="5" />
        <path d="M17 20v-5a7 7 0 0 1 14 0v5" />
        <circle cx="24" cy="29" r="3" />
        <path d="M24 32v4" />
      </svg>
    ),
  },
  {
    title: "Unified Service Management",
    description:
      "Streamline service requests, incidents, assets, and support operations.",
    className: "service",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M14 27a10 10 0 0 1 20 0" />
        <path d="M11 26v7a3 3 0 0 0 3 3h3v-10h-6Z" />
        <path d="M37 26v7a3 3 0 0 1-3 3h-3v-10h6Z" />
        <path d="M24 40h6" />
      </svg>
    ),
  },
  {
    title: "Endpoint Management & Security",
    description:
      "Secure, manage, and monitor devices across your entire environment.",
    className: "endpoint",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="9" y="10" width="30" height="21" rx="3" />
        <path d="M18 38h12" />
        <path d="M24 31v7" />
        <path d="M24 16v8" />
        <path d="M20 20l4-4 4 4" />
      </svg>
    ),
  },
  {
    title: "IT Operations & Observability",
    description:
      "Gain visibility into infrastructure, networks, performance, and availability.",
    className: "operations",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M9 35h30" />
        <path d="M13 31V22" />
        <path d="M21 31V16" />
        <path d="M29 31V20" />
        <path d="M37 31V12" />
        <path d="m12 18 8-6 8 5 9-9" />
        <path d="M33 8h4v4" />
      </svg>
    ),
  },
  {
    title: "IT Management for MSPs",
    description:
      "Centralize client environments, services, devices, and operations efficiently.",
    className: "msp",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="18" cy="18" r="6" />
        <circle cx="32" cy="20" r="5" />
        <path d="M8 36c1-7 5-10 10-10s9 3 10 10" />
        <path d="M29 28c5 0 8 3 9 8" />
      </svg>
    ),
  },
  {
    title: "Security Information & Event Management",
    description:
      "Detect threats, analyze security events, and strengthen your security posture.",
    className: "security",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 7 38 12v10c0 9-5.5 15-14 19-8.5-4-14-10-14-19V12l14-5Z" />
        <path d="m17 24 5 5 10-11" />
      </svg>
    ),
  },
];

export default function Solutions() {
  return (
    <section className={styles.section} id="solutions">
      <div className={styles.container}>
        <div className={styles.headingRow}>
          <div className={styles.headingContent}>
            <span className={styles.eyebrow}>WHAT WE SOLVE</span>

            <h2 className={styles.title}>
              Complete IT solutions
              <br />
              for <span>every environment.</span>
            </h2>

            <p className={styles.description}>
              From service management and endpoints to infrastructure and
              security, we help organizations simplify complex IT operations
              and create a more connected environment.
            </p>
          </div>

          <Link href="/solutions" className={styles.viewAll}>
            View all solutions
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className={styles.grid}>
          {solutions.map((solution) => (
            <Link
              href="/solutions"
              key={solution.title}
              className={`${styles.card} ${styles[solution.className]}`}
            >
              <div className={styles.cardTop}>
                <div className={styles.icon}>{solution.icon}</div>

                <span className={styles.arrow} aria-hidden="true">
                  ↗
                </span>
              </div>

              <div className={styles.cardContent}>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>

              <div className={styles.learnMore}>
                Explore
                <span aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}