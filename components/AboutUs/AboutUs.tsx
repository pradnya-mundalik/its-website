"use client";

import styles from "./AboutUs.module.css";

const leadership = [
  {
    name: "MR S",
    role: "Leadership Team",
    initials: "S",
  },
  {
    name: "Mrs R",
    role: "Leadership Team",
    initials: "R",
  },
  {
    name: "Mrs P",
    role: "Leadership Team",
    initials: "P",
  },
];

const focusAreas = [
  {
    number: "01",
    title: "IT Management",
    text: "Simpler, more manageable technology environments.",
  },
  {
    number: "02",
    title: "Security",
    text: "Protection designed around people, systems, and access.",
  },
  {
    number: "03",
    title: "Operations",
    text: "Better visibility across infrastructure and IT operations.",
  },
  {
    number: "04",
    title: "Service Management",
    text: "Connected services that improve everyday IT experiences.",
  },
];

export default function AboutUs() {
  return (
    <main className={styles.page}>
      {/* =========================
          HERO
      ========================= */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            {/* LEFT */}
            <div className={styles.heroContent}>
              <span className={styles.eyebrow}>ABOUT ITS</span>

              <h1>
                Technology that
                <br />
                works for <span>your business.</span>
              </h1>

              <p className={styles.heroIntro}>
                ITS helps organizations make their technology environment
                simpler, more secure, and easier to manage.
              </p>

              <p className={styles.heroText}>
                We combine technology expertise with practical implementation
                and ongoing support to help businesses get more value from
                their IT environment.
              </p>

              <div className={styles.heroBottom}>
                <div className={styles.heroLine} />

                <div>
                  <strong>Technology • Security • Support</strong>
                  <span>One partner. Connected expertise.</span>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className={styles.dataVisual}>
              <div className={styles.visualHeader}>
                <span>WHAT WE FOCUS ON</span>
                <span className={styles.visualStatus}>
                  <i />
                  CONNECTED
                </span>
              </div>

              <div className={styles.focusGrid}>
                {focusAreas.map((item) => (
                  <div key={item.number} className={styles.focusCard}>
                    <span className={styles.focusNumber}>{item.number}</span>

                    <div className={styles.focusIcon}>
                      {item.number === "01" && (
                        <svg viewBox="0 0 32 32" aria-hidden="true">
                          <rect x="5" y="7" width="22" height="16" rx="2" />
                          <path d="M11 27h10" />
                          <path d="M16 23v4" />
                        </svg>
                      )}

                      {item.number === "02" && (
                        <svg viewBox="0 0 32 32" aria-hidden="true">
                          <path d="M16 4l10 4v7c0 6-4.2 10.5-10 13-5.8-2.5-10-7-10-13V8l10-4z" />
                          <path d="M11 16l3 3 7-7" />
                        </svg>
                      )}

                      {item.number === "03" && (
                        <svg viewBox="0 0 32 32" aria-hidden="true">
                          <circle cx="8" cy="16" r="3" />
                          <circle cx="24" cy="9" r="3" />
                          <circle cx="24" cy="23" r="3" />
                          <path d="M11 15l10-5" />
                          <path d="M11 17l10 5" />
                        </svg>
                      )}

                      {item.number === "04" && (
                        <svg viewBox="0 0 32 32" aria-hidden="true">
                          <rect x="5" y="6" width="22" height="20" rx="3" />
                          <path d="M10 12h12" />
                          <path d="M10 17h7" />
                          <path d="M10 22h9" />
                        </svg>
                      )}
                    </div>

                    <div className={styles.focusContent}>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>

                    <span className={styles.focusArrow}>↗</span>
                  </div>
                ))}
              </div>

              <div className={styles.visualFooter}>
                <span>BUSINESS</span>
                <span>SECURITY</span>
                <span>OPERATIONS</span>
                <span>EXPERIENCE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          LEADERSHIP
      ========================= */}
      <section className={styles.leadership}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>LEADERSHIP</span>

              <h2>
                The people behind <span>ITS.</span>
              </h2>
            </div>

            <p>
              Our leadership team brings experience, direction, and a
              customer-focused approach to technology.
            </p>
          </div>

          <div className={styles.leadershipGrid}>
            {leadership.map((person) => (
              <article key={person.name} className={styles.leaderCard}>
                <div className={styles.avatar}>{person.initials}</div>

                <div className={styles.leaderInfo}>
                  <h3>{person.name}</h3>
                  <p>{person.role}</p>
                </div>

                <span className={styles.arrow}>↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          LOCATION
      ========================= */}
      <section className={styles.location}>
        <div className={styles.container}>
          <div className={styles.locationGrid}>
            <div className={styles.locationContent}>
              <span className={styles.eyebrow}>OUR OFFICE</span>

              <h2>
                San Antonio,
                <br />
                <span>Texas.</span>
              </h2>

              <p>
                Our San Antonio presence gives ITS a local foundation for
                supporting organizations and building long-term technology
                relationships.
              </p>

              <div className={styles.locationInfo}>
                <div className={styles.locationIcon}>⌖</div>

                <div>
                  <strong>San Antonio, Texas</strong>
                  <span>United States</span>
                </div>
              </div>
            </div>

            <div className={styles.mapWrapper}>
              <iframe
                title="San Antonio International Airport"
                src="https://www.google.com/maps?q=San+Antonio+International+Airport,+San+Antonio,+TX&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div className={styles.mapLabel}>
                <span>●</span>
                San Antonio International Airport
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}