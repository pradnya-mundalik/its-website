import styles from "./PartnerStrip.module.css";

const expertiseItems = [
  {
    title: "Strategic consultation",
    description:
      "Understand your goals and identify the right IT direction.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="15" />
        <circle cx="24" cy="24" r="5" />
        <path d="M24 9v6" />
        <path d="M24 33v6" />
        <path d="M9 24h6" />
        <path d="M33 24h6" />
      </svg>
    ),
  },
  {
    title: "Implementation",
    description:
      "Deploy and configure solutions with minimal disruption.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="9" y="10" width="30" height="22" rx="4" />
        <path d="M16 38h16" />
        <path d="M24 32v6" />
        <path d="M16 20h16" />
        <path d="M19 25h10" />
      </svg>
    ),
  },
  {
    title: "Training & enablement",
    description:
      "Help teams confidently use and manage their technology.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="16" r="6" />
        <path d="M13 37c0-6 5-10 11-10s11 4 11 10" />
        <path d="M10 25c-3 1-5 4-5 8" />
        <path d="M38 25c3 1 5 4 5 8" />
      </svg>
    ),
  },
  {
    title: "Continuous support",
    description:
      "Keep systems reliable, secure, and optimized over time.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M10 25a14 14 0 0 1 28 0" />
        <path d="M10 25v7a4 4 0 0 0 4 4h3v-11h-7z" />
        <path d="M38 25v7a4 4 0 0 1-4 4h-3v-11h7z" />
        <path d="M31 39h-7" />
      </svg>
    ),
  },
];

export default function PartnerStrip() {
  return (
    <section className={styles.strip} aria-label="Our delivery approach">
      <div className={styles.container}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>OUR APPROACH</span>

          <h2>
            From strategy
            <br />
            to ongoing support.
          </h2>
        </div>

        <div className={styles.items}>
          {expertiseItems.map((item) => (
            <article className={styles.item} key={item.title}>
              <div className={styles.iconBox}>{item.icon}</div>

              <div className={styles.content}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}