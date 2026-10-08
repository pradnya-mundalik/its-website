"use client";

import Link from "next/link";
import styles from "./AboutUs.module.css";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useNavigation } from "@/context/NavigationContext";

import Button from "../ui/Button/Button";

const capabilities = [
  {
    title: "IT Management",
    description:
      "Practical technology management that keeps everyday IT reliable, organized, and easier to operate.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="7" y="8" width="34" height="24" rx="3" />
        <path d="M17 40h14M24 32v8M13 16h22M13 22h14" />
      </svg>
    ),
  },
  {
    title: "Security",
    description:
      "Thoughtful security practices designed around the way your people, systems, and business actually work.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 6l15 6v11c0 9.5-6.4 16-15 19-8.6-3-15-9.5-15-19V12l15-6z" />
        <path d="M17 24l5 5 10-11" />
      </svg>
    ),
  },
  {
    title: "Service Management",
    description:
      "Clearer service experiences, stronger processes, and technology that supports people instead of slowing them down.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="16" />
        <path d="M24 16v9l6 4" />
        <path d="M9 11l5 1M39 11l-5 1" />
      </svg>
    ),
  },
  {
    title: "IT Operations",
    description:
      "A practical approach to keeping infrastructure, systems, and operations dependable as your business grows.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="8" y="8" width="32" height="10" rx="2" />
        <rect x="8" y="22" width="32" height="10" rx="2" />
        <rect x="8" y="36" width="32" height="4" rx="2" />
        <path d="M14 13h1M14 27h1M14 38h1" />
      </svg>
    ),
  },
];

const principles = [
  {
    title: "Deep expertise",
    description:
      "We take the time to understand the technology behind the problem before recommending a solution.",
  },
  {
    title: "Clear communication",
    description:
      "Technology should be understandable. We keep conversations direct, practical, and transparent.",
  },
  {
    title: "Fast execution",
    description:
      "Good ideas only matter when they move forward. We focus on practical decisions and meaningful progress.",
  },
  {
    title: "Business-first thinking",
    description:
      "Technology decisions should support the people, priorities, and outcomes that matter to the business.",
  },
];

const process = [
  {
    title: "Understand",
    description:
      "We listen, ask the right questions, and understand the environment before suggesting a direction.",
  },
  {
    title: "Build",
    description:
      "We turn the agreed direction into practical technology and processes that fit the organization.",
  },
  {
    title: "Validate",
    description:
      "We review what was delivered, resolve gaps, and make sure the result works in the real world.",
  },
  {
    title: "Scale",
    description:
      "As needs change, we help evolve the environment without creating unnecessary complexity.",
  },
];

const team = [
  {
    name: "MR S",
    role: "Leadership",
    description:
      "Focused on building thoughtful technology partnerships and creating practical outcomes for clients.",
    image: "/logo/person.jpg",
  },
  {
    name: "Mrs R",
    role: "Technology",
    description:
      "Focused on turning technology requirements into solutions that are clear, useful, and manageable.",
    image: "/logo/person.jpg",
  },
  {
    name: "Mrs P",
    role: "Operations",
    description:
      "Focused on creating dependable experiences through clear processes, communication, and execution.",
    image: "/logo/person.jpg",
  },
];

export default function AboutUs() {
    const router = useRouter();
  
    const { setScrollToConversation } = useNavigation();
  
    const [mobileOpen, setMobileOpen] = useState(false);
  
    const closeMobileMenu = () => {
      setMobileOpen(false);
    };
   const handleTalkToUs = () => {
    closeMobileMenu();
    setScrollToConversation(true);
    router.push("/contact-us");
  };
  return (
    <main className={styles.aboutPage}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>ABOUT ITS</p>

              <h1>
                Built for
                <br />
                what&apos;s next.
              </h1>

              <p className={styles.heroText}>
                We are a technology company built around a simple idea:
                business technology should make things clearer, more
                dependable, and easier to move forward.
              </p>

              <div className={styles.heroActions}>
                <Button
            text="Talk to us"
            onClick={handleTalkToUs}
          />

                <a href="#team" className={styles.secondaryButton}>
                  Meet our team
                </a>
              </div>
            </div>

            <div className={styles.heroVisual} aria-hidden="true">
              <div className={styles.visualFrame}>
                <div className={styles.visualTop}>
                  <span>ITS</span>
                  <span>Technology &amp; People</span>
                </div>

                <svg
                  className={styles.aboutVisual}
                  viewBox="0 0 440 280"
                  fill="none"
                >
                  <rect
                    x="48"
                    y="38"
                    width="344"
                    height="204"
                    rx="8"
                    stroke="currentColor"
                  />

                  <circle cx="220" cy="108" r="38" stroke="currentColor" />
                  <circle cx="220" cy="108" r="12" stroke="currentColor" />

                  <circle cx="126" cy="180" r="27" stroke="currentColor" />
                  <circle cx="314" cy="180" r="27" stroke="currentColor" />

                  <path d="M188 126L148 163" stroke="currentColor" />
                  <path d="M252 126L292 163" stroke="currentColor" />

                  <path
                    d="M104 218h232"
                    stroke="currentColor"
                    strokeDasharray="5 7"
                  />

                  <path d="M94 72h70" stroke="currentColor" />
                  <path d="M276 72h70" stroke="currentColor" />

                  <circle cx="94" cy="72" r="3" fill="currentColor" />
                  <circle cx="346" cy="72" r="3" fill="currentColor" />

                  <path
                    d="M220 70v-18M220 146v19"
                    stroke="currentColor"
                  />
                </svg>

                <div className={styles.visualBottom}>
                  <span>People</span>
                  <span>Technology</span>
                  <span>Progress</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERSPECTIVE */}
      <section className={styles.perspective}>
        <div className={styles.container}>
          <div className={styles.perspectiveGrid}>
            <div>
              <p className={styles.sectionLabel}>OUR PERSPECTIVE</p>

              <h2>
                Technology should
                <br />
                make business easier.
              </h2>
            </div>

            <div className={styles.perspectiveCopy}>
              <p>
                Businesses do not need more technology for the sake of
                technology. They need systems that work together, people who
                understand the problem, and decisions that make sense beyond
                the next project.
              </p>

              <p>
                That is how we think about our work at ITS. We focus on the
                practical details while keeping sight of the bigger business
                picture.
              </p>
            </div>
          </div>

          <div className={styles.perspectivePoints}>
            <div>
              <strong>Clarity</strong>
              <span>Less complexity. Better decisions.</span>
            </div>

            <div>
              <strong>Practicality</strong>
              <span>Technology that fits the real environment.</span>
            </div>

            <div>
              <strong>Partnership</strong>
              <span>People who stay engaged beyond delivery.</span>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className={styles.capabilities}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionLabel}>WHAT WE DO</p>
              <h2>Technology with a purpose.</h2>
            </div>

            <p>
              Our work brings together technology, operations, security, and
              service thinking to solve the problems that matter.
            </p>
          </div>

          <div className={styles.capabilityGrid}>
            {capabilities.map((item) => (
              <article className={styles.capabilityCard} key={item.title}>
                <div className={styles.iconBox}>{item.icon}</div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ITS */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.whyIntro}>
            <p className={styles.sectionLabel}>WHY ITS</p>

            <h2>
              New in age.
              <br />
              Mature in thinking.
            </h2>

            <p>
              We are building ITS with the mindset that trust is earned
              through every conversation, every decision, and every piece of
              work we deliver.
            </p>
          </div>

          <div className={styles.principlesGrid}>
            {principles.map((item) => (
              <article className={styles.principle} key={item.title}>
                <span className={styles.principleLine} />

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles.processSection}>
        <div className={styles.container}>
          <div className={styles.processHeader}>
            <p className={styles.sectionLabel}>HOW WE WORK</p>

            <h2>A straightforward way to move forward.</h2>

            <p>
              No unnecessary layers. We keep the process collaborative,
              transparent, and focused on useful outcomes.
            </p>
          </div>

          <div className={styles.processGrid}>
            {process.map((item) => (
              <article className={styles.processItem} key={item.title}>
                <div className={styles.processMarker} />

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className={styles.teamSection} id="team">
        <div className={styles.container}>
          <div className={styles.teamHeading}>
            <div>
              <p className={styles.sectionLabel}>THE PEOPLE</p>

              <h2>The people behind the work.</h2>
            </div>

            <p>
              Good technology starts with people who listen carefully, think
              clearly, and care about the outcome.
            </p>
          </div>

          <div className={styles.teamGrid}>
            {team.map((person) => (
              <article className={styles.teamCard} key={person.name}>
                <div className={styles.teamPhoto}>
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={`${person.name}, ${person.role}`}
                    />
                  ) : (
                    <div className={styles.photoPlaceholder}>
                      <span>{person.name}</span>
                    </div>
                  )}
                </div>

                <div className={styles.teamInfo}>
                  <p>{person.role}</p>
                  <h3>{person.name}</h3>
                  <span>{person.description}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

     

      {/* CREDIBILITY */}
      <section className={styles.credibilitySection}>
        <div className={styles.container}>
          <div className={styles.credibilityGrid}>
            <div>
              <p className={styles.sectionLabel}>CREDIBILITY</p>

              <h2>Trust is built through the work.</h2>

              <p className={styles.credibilityIntro}>
                We do not believe credibility comes from saying the biggest
                things. It comes from showing up prepared, communicating
                clearly, and delivering work that stands up to scrutiny.
              </p>
            </div>

            <div className={styles.credibilityList}>
              <div>
                <strong>Experienced thinking</strong>
                <span>We bring careful technical thinking to every engagement.</span>
              </div>

              <div>
                <strong>Transparent communication</strong>
                <span>You know what is happening, why it matters, and what comes next.</span>
              </div>

              <div>
                <strong>Practical execution</strong>
                <span>Solutions are designed for real environments, not presentations.</span>
              </div>

              <div>
                <strong>Long-term mindset</strong>
                <span>We think beyond the immediate requirement and its next step.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaInner}>
            <div>
              <p className={styles.ctaLabel}>START A CONVERSATION</p>

              <h2>Have something important to build or solve?</h2>

              <p>
                Tell us what you are working through. We can start with the
                problem, understand what matters, and work out the right next
                step together.
              </p>
            </div>

            <div className={styles.ctaSide}>
              <div className={styles.ctaItem}>
                <span>01</span>
                <p>Tell us what is changing.</p>
              </div>

              <div className={styles.ctaItem}>
                <span>02</span>
                <p>We understand the environment.</p>
              </div>

              <div className={styles.ctaItem}>
                <span>03</span>
                <p>We work out the next step.</p>
              </div>

               <div className={styles.ctaButtonWrap}>
    <Button
      text="Talk to us"
      onClick={handleTalkToUs}
    />
  </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}