"use client";

import { useState } from "react";
import { useModal } from "@/context/ModalContext";
import styles from "./ServicesPage.module.css";

type Service = {
  number: string;
  title: string;
  description: string;
  points: string[];
  keywords: string[];
};

const services: Service[] = [
  {
    number: "01",
    title: "IT Advisory",
    description:
      "We help you understand your technology environment, identify priorities, and create a practical path forward.",
    points: [
      "IT environment assessment",
      "Requirements discovery",
      "Solution recommendations",
      "Technology roadmap",
    ],
    keywords: ["ASSESS", "PLAN", "ALIGN"],
  },
  {
    number: "02",
    title: "Solution Delivery",
    description:
      "We turn technology plans into working solutions through structured configuration, deployment, integration, and migration.",
    points: [
      "Solution configuration",
      "Deployment planning",
      "System integration",
      "Migration assistance",
    ],
    keywords: ["BUILD", "INTEGRATE", "DEPLOY"],
  },
  {
    number: "03",
    title: "Team Enablement",
    description:
      "We help your teams build the knowledge and confidence they need to use and manage technology effectively.",
    points: [
      "Administrator training",
      "User enablement",
      "Knowledge transfer",
      "Best-practice guidance",
    ],
    keywords: ["LEARN", "ENABLE", "GROW"],
  },
  {
    number: "04",
    title: "Technology Optimization",
    description:
      "We improve existing environments through better configuration, streamlined workflows, stronger visibility, and continuous refinement.",
    points: [
      "Configuration review",
      "Workflow optimization",
      "Performance improvements",
      "Environment health checks",
    ],
    keywords: ["REVIEW", "REFINE", "IMPROVE"],
  },
  {
    number: "05",
    title: "Technology Care",
    description:
      "We continue supporting your environment with practical assistance, troubleshooting, guidance, and ongoing improvements.",
    points: [
      "Technical assistance",
      "Issue resolution",
      "Ongoing guidance",
      "Continuous improvement",
    ],
    keywords: ["SUPPORT", "RESPOND", "EVOLVE"],
  },
];

export default function ServicesPage() {
  const { openBookDemo } = useModal();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex];

  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBackground} />

        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>OUR SERVICES</span>Hero

            <h1>
              Technology support
              <br />
              built around
              <br />
              <span>your business.</span>
            </h1>

            <p>
              From planning and delivery to enablement and ongoing care, we
              help organizations get more from their technology.
            </p>

            {/* <button
              type="button"
              className={styles.heroButton}
              onClick={openBookDemo}
            >
              Talk to an Expert
              <span>↗</span>
            </button> */}
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualLabel}>
              <span>ITS / SERVICES</span>
              <span>01 — 05</span>
            </div>

            <div className={styles.visualHeading}>
              <span>PLAN.</span>
              <span>BUILD.</span>
              <span>GROW.</span>
            </div>

            <div className={styles.visualAccent} />

            <div className={styles.visualInfo}>
              <span>STRATEGY</span>
              <span>DELIVERY</span>
              <span>CARE</span>
            </div>

            <div className={styles.visualLineOne} />
            <div className={styles.visualLineTwo} />

            <div className={styles.visualTagOne}>IT</div>
            <div className={styles.visualTagTwo}>SECURITY</div>
            <div className={styles.visualTagThree}>OPERATIONS</div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className={styles.services}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>HOW WE HELP</span>

              <h2>
                Expertise that moves
                <br />
                <span>with your business.</span>
              </h2>
            </div>

            <p>
              Whether you are planning a new initiative or improving an
              existing environment, our services cover the complete journey.
            </p>
          </div>

          <div className={styles.serviceWorkspace}>
            <div className={styles.serviceNavigation}>
              <div className={styles.navigationLabel}>
                <span>SERVICES</span>
                <span>05</span>
              </div>

              {services.map((service, index) => {
                const active = index === activeIndex;

                return (
                  <button
                    key={service.number}
                    type="button"
                    className={
                      active
                        ? `${styles.serviceNavItem} ${styles.serviceNavActive}`
                        : styles.serviceNavItem
                    }
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={active}
                  >
                    <span className={styles.navNumber}>
                      {service.number}
                    </span>

                    <span className={styles.navTitle}>
                      {service.title}
                    </span>

                    <span className={styles.navArrow}>↗</span>
                  </button>
                );
              })}
            </div>

          <div className={styles.serviceVisual}>
  <div className={styles.visualGrid} />

  <div className={styles.visualTop}>
    <span>ITS / {activeService.number}</span>
    <span>{activeService.title}</span>
  </div>

  <div className={styles.editorialVisual}>
    <div className={styles.editorialNumber}>
      {activeService.number}
    </div>

    <div className={styles.editorialWord}>
      <span>{activeService.keywords[0]}</span>
      <span>{activeService.keywords[1]}</span>
    </div>

    <div className={styles.signalGroup}>
     <div className={styles.signalGroup}>
  <span className={`${styles.signal} ${styles.signalOne}`} />
  <span className={`${styles.signal} ${styles.signalTwo}`} />
  <span className={`${styles.signal} ${styles.signalThree}`} />
  <span className={`${styles.signal} ${styles.signalFour}`} />
  <span className={`${styles.signal} ${styles.signalFive}`} />
</div>
    </div>

    <div className={`${styles.flowLine} ${styles.flowLineOne}`} />
<div className={`${styles.flowLine} ${styles.flowLineTwo}`} />
<div className={`${styles.flowLine} ${styles.flowLineThree}`} />

<div className={`${styles.visualDot} ${styles.dotOne}`} />
<div className={`${styles.visualDot} ${styles.dotTwo}`} />

    <div className={styles.editorialLabel}>
      <span>ITS</span>
      <span>TECHNOLOGY / SERVICES</span>
    </div>
  </div>

  <div className={styles.visualBottom}>
    {activeService.keywords.map((keyword) => (
      <span key={keyword}>{keyword}</span>
    ))}
  </div>
</div>

            <div className={styles.serviceDetails}>
              <span className={styles.detailNumber}>
                {activeService.number}
              </span>

              <h3>{activeService.title}</h3>

              <p>{activeService.description}</p>

              <ul>
                {activeService.points.map((point) => (
                  <li key={point}>
                    <span>+</span>
                    {point}
                  </li>
                ))}
              </ul>

           
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className={styles.approach}>
        <div className={styles.container}>
          <div className={styles.approachHeader}>
            <span className={styles.eyebrow}>OUR APPROACH</span>

            <h2>
              Clear steps.
              <br />
              <span>Practical outcomes.</span>
            </h2>
          </div>

          <div className={styles.approachGrid}>
            <div className={styles.approachItem}>
              <span>01</span>
              <h3>Understand</h3>
              <p>
                We learn your environment, requirements, and business
                priorities.
              </p>
            </div>

            <div className={styles.approachItem}>
              <span>02</span>
              <h3>Plan</h3>
              <p>
                We define a practical solution and a clear path to delivery.
              </p>
            </div>

            <div className={styles.approachItem}>
              <span>03</span>
              <h3>Deliver</h3>
              <p>
                We implement the solution with structure, visibility, and
                care.
              </p>
            </div>

            <div className={styles.approachItem}>
              <span>04</span>
              <h3>Support</h3>
              <p>
                We remain available as your environment and requirements
                evolve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaPattern} />

        <div className={styles.ctaContainer}>
          <div>
            <span className={styles.ctaEyebrow}>LET&apos;S TALK</span>

            <h2>Have a technology challenge?</h2>

            <p>
              Tell us what you are working on and let&apos;s find a practical
              way forward.
            </p>
          </div>

          <button
            type="button"
            className={styles.ctaButton}
            onClick={openBookDemo}
          >
            Talk to an Expert
            <span>↗</span>
          </button>
        </div>
      </section>
    </main>
  );
}