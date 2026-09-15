"use client";

import styles from "./WhyUs.module.css";

const reasons = [
  {
    title: "Business-first approach",
    description:
      "We begin with your business requirements and build the technology strategy around them.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="15" />
        <path d="M24 14v10l7 5" />
        <path d="M15 34l-4 4" />
        <path d="M33 34l4 4" />
      </svg>
    ),
  },
  {
    title: "Practical expertise",
    description:
      "Our approach focuses on solutions that work effectively in real-world IT environments.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 8l4 9 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1z" />
        <path d="M17 38h14" />
      </svg>
    ),
  },
  {
    title: "End-to-end partnership",
    description:
      "From planning and deployment to optimization and support, we stay involved throughout the journey.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="16" cy="18" r="6" />
        <circle cx="32" cy="18" r="6" />
        <path d="M7 37c0-6 4-10 9-10 4 0 7 2 8 5" />
        <path d="M41 37c0-6-4-10-9-10-4 0-7 2-8 5" />
        <path d="M19 37c1-5 4-7 5-7s4 2 5 7" />
      </svg>
    ),
  },
  {
    title: "Built to scale",
    description:
      "We design technology environments that can adapt as your organization and requirements grow.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M10 38V25" />
        <path d="M19 38V19" />
        <path d="M29 38V13" />
        <path d="M38 38V8" />
        <path d="M7 38h34" />
        <path d="M12 20l7-7 7 5 12-11" />
      </svg>
    ),
  },
];

const stats = [
  {
    value: "15+",
    label: "Years of experience",
  },
  {
    value: "200+",
    label: "Projects delivered",
  },
  {
    value: "100+",
    label: "Organizations supported",
  },
];

export default function WhyUs() {
  return (
    <section className={styles.section} aria-labelledby="why-us-title">
      <div className={styles.container}>
        <div className={styles.main}>
          {/* LEFT VISUAL */}

          <div className={styles.visual}>
            <div className={styles.visualGlow} />

            <div className={styles.visualLabel}>
              <span className={styles.statusDot} />
              Connected IT environment
            </div>

            <div className={styles.network}>
              {/* Connection lines */}

              <div className={`${styles.line} ${styles.lineOne}`} />
              <div className={`${styles.line} ${styles.lineTwo}`} />
              <div className={`${styles.line} ${styles.lineThree}`} />
              <div className={`${styles.line} ${styles.lineFour}`} />
              <div className={`${styles.line} ${styles.lineFive}`} />
              <div className={`${styles.line} ${styles.lineSix}`} />

              {/* Central system */}

              <div className={styles.core}>
                <div className={styles.coreInner}>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <rect x="10" y="8" width="28" height="32" rx="5" />
                    <path d="M17 16h14" />
                    <path d="M17 23h14" />
                    <path d="M17 30h8" />
                  </svg>
                </div>

                <span>IT CORE</span>
              </div>

              {/* Nodes */}

              <div className={`${styles.node} ${styles.nodeOne}`}>
                <span className={styles.nodeIcon}>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <circle cx="24" cy="17" r="6" />
                    <path d="M13 38c0-7 5-11 11-11s11 4 11 11" />
                  </svg>
                </span>
                <span>Users</span>
              </div>

              <div className={`${styles.node} ${styles.nodeTwo}`}>
                <span className={styles.nodeIcon}>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <rect x="9" y="10" width="30" height="24" rx="4" />
                    <path d="M16 39h16" />
                    <path d="M24 34v5" />
                  </svg>
                </span>
                <span>Devices</span>
              </div>

              <div className={`${styles.node} ${styles.nodeThree}`}>
                <span className={styles.nodeIcon}>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M24 8l14 6v10c0 9-6 14-14 17C16 38 10 33 10 24V14z" />
                    <path d="M18 24l4 4 8-9" />
                  </svg>
                </span>
                <span>Security</span>
              </div>

              <div className={`${styles.node} ${styles.nodeFour}`}>
                <span className={styles.nodeIcon}>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M8 32l9-10 7 6 16-17" />
                    <path d="M32 11h8v8" />
                  </svg>
                </span>
                <span>Operations</span>
              </div>
            </div>

            <div className={styles.visualFooter}>
              <span>Plan</span>
              <i />
              <span>Implement</span>
              <i />
              <span>Optimize</span>
              <i />
              <span>Support</span>
            </div>
          </div>

          {/* RIGHT CONTENT */}

          <div className={styles.content}>
            <span className={styles.eyebrow}>WHY ITS</span>

            <h2 id="why-us-title" className={styles.title}>
              IT solutions built around
              <br />
              the way you <span>work.</span>
            </h2>

            <p className={styles.intro}>
              Technology should make your organization stronger, not more
              complicated. We combine practical expertise with a
              business-focused approach to create IT environments that are
              easier to manage and ready to grow.
            </p>

            <div className={styles.reasons}>
              {reasons.map((reason, index) => (
                <article className={styles.reason} key={reason.title}>
                  <div className={styles.reasonIcon}>{reason.icon}</div>

                  <div className={styles.reasonContent}>
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </div>

                  <span className={styles.reasonNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* STATS */}

        <div className={styles.stats}>
          {stats.map((stat) => (
            <div className={styles.stat} key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}