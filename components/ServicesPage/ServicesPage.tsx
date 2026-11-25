
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useNavigation } from "@/context/NavigationContext";
import { services, approachSteps } from "./constants";

import styles from "./ServicesPage.module.css";

function HeroIllustration() {
  return (
    <div className={styles.heroIllustration} aria-hidden="true">
      <div className={styles.illustrationGlow} />
      <div className={styles.illustrationOrbit} />

      <div className={`${styles.floatIcon} ${styles.cloudIcon}`}>
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M13 32h23a8 8 0 0 0 1-16 13 13 0 0 0-25-1A9 9 0 0 0 13 32Z"
            fill="#fff"
            stroke="#C8E7F3"
            strokeWidth="1.5"
          />
          <path
            d="M24 27V16m0 0-5 5m5-5 5 5"
            stroke="#318FBD"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className={`${styles.floatIcon} ${styles.gearIcon}`}>
        <svg viewBox="0 0 48 48" fill="none">
          <rect
            x="3"
            y="3"
            width="42"
            height="42"
            rx="10"
            fill="#4CA7D1"
          />
          <path
            d="m24 12 3 2 4-.5 2 3.5-1.5 3.5 1.5 3.5-2 3.5-4-.5-3 2-3-2-4 .5-2-3.5 1.5-3.5-1.5-3.5 2-3.5 4 .5 3-2Z"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="21.5"
            r="4"
            stroke="white"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <div className={`${styles.floatIcon} ${styles.peopleIcon}`}>
        <svg viewBox="0 0 48 48" fill="none">
          <rect
            x="2"
            y="2"
            width="44"
            height="44"
            rx="10"
            fill="#fff"
          />
          <circle cx="19" cy="17" r="5" fill="#69B0D3" />
          <circle cx="31" cy="19" r="4" fill="#318FBD" />
          <path
            d="M9 34c0-6 4-10 10-10s10 4 10 10v2H9v-2Z"
            fill="#318FBD"
          />
          <path
            d="M29 26c5-1 10 3 10 8v2H32"
            stroke="#69B0D3"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className={styles.laptop}>
        <div className={styles.laptopScreen}>
          <div className={styles.screenShine} />

          <div className={styles.shield}>
            <svg viewBox="0 0 100 112" fill="none">
              <path
                d="M50 5 88 22v30c0 25-16 42-38 54C28 94 12 77 12 52V22L50 5Z"
                fill="#3F9BCB"
                stroke="#fff"
                strokeWidth="4"
              />
              <path
                d="m32 53 12 12 25-28"
                stroke="#fff"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className={styles.laptopBase}>
          <div className={styles.laptopNotch} />
        </div>
      </div>

      <div className={styles.plant}>
        <span className={`${styles.leaf} ${styles.leafOne}`} />
        <span className={`${styles.leaf} ${styles.leafTwo}`} />
        <span className={`${styles.leaf} ${styles.leafThree}`} />
        <span className={`${styles.leaf} ${styles.leafFour}`} />
        <span className={`${styles.leaf} ${styles.leafFive}`} />
        <span className={styles.plantStem} />
        <div className={styles.plantPot} />
      </div>

      <span className={styles.illustrationDot} />
    </div>
  );
}

export default function ServicesPage() {
  const router = useRouter();
  const { setScrollToConversation } = useNavigation();

  const [flippedMethodology, setFlippedMethodology] =
    useState<number | null>(null);

  const toggleMethodologyCard = (index: number) => {
    setFlippedMethodology((current) =>
      current === index ? null : index
    );
  };

  const handleTalkToUs = () => {
    setScrollToConversation(true);
    router.push("/contact-us");
  };

  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroShapeOne} />
        <div className={styles.heroShapeTwo} />

        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>OUR SERVICES</span>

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

            <button
              type="button"
              className={styles.heroButton}
              onClick={handleTalkToUs}
            >
              Talk to us <span>↗</span>
            </button>
          </div>

          <HeroIllustration />
        </div>
      </section>

      {/* SERVICES */}
      <section className={styles.methodology}>
        <div className={styles.methodologyShape} />

        <div className={styles.methodologyCard}>
          <div className={styles.methodologyHeader}>
            <div>
              <span className={styles.eyebrow}>HOW WE HELP</span>

              <h2>
                Our Technology Services
                <br />
                for Your Business
              </h2>
            </div>

            <p>
              From IT advisory and solution delivery to team enablement
              and ongoing technology care, we help you get more from
              your technology.
            </p>
          </div>

          <div className={styles.methodologyGrid}>
            {services.map((service, index) => {
              const isFlipped = flippedMethodology === index;

              return (
                <button
                  key={service.number}
                  type="button"
                  className={`${styles.methodologyFlipCard} ${
                    isFlipped
                      ? styles.methodologyFlipCardActive
                      : ""
                  }`}
                  onClick={() => toggleMethodologyCard(index)}
                  aria-pressed={isFlipped}
                  aria-label={`${service.title}: ${
                    isFlipped ? "Show overview" : "Show service details"
                  }`}
                >
                  <span className={styles.methodologyCardInner}>
                    {/* FRONT */}
                    <span className={styles.methodologyCardFront}>
                      <span className={styles.methodologyCardTop}>
                        <span
                          className={`${styles.stepNumber} ${
                            index % 2 === 0
                              ? styles.stepYellow
                              : styles.stepBlue
                          }`}
                        >
                          {service.number}
                        </span>

                        <span className={styles.flipHint}>
                          CLICK ↗
                        </span>
                      </span>

                      <span className={styles.methodologyCardContent}>
                        <strong>{service.title}</strong>
                        <span>{service.description}</span>
                      </span>

                      <span className={styles.methodologyCardLine} />
                    </span>

                    {/* BACK */}
                    <span className={styles.methodologyCardBack}>
                      <span className={styles.methodologyBackTop}>
                        <span>{service.number}</span>
                        <span>We Provide</span>
                      </span>

                      <strong className={styles.serviceBackTitle}>
                        {service.title}
                      </strong>

                      <span className={styles.serviceBackContent}>
                        <span className={styles.serviceBackPoints}>
                          {service.points.map((point, pointIndex) => (
                            <span key={point}>
                              <span className={styles.servicePointNumber}>
                                {String(pointIndex + 1).padStart(2, "0")}
                              </span>
                              <span>{point}</span>
                            </span>
                          ))}
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className={styles.approach}>
        <div className={styles.container}>
          <div className={styles.approachLayout}>
            <div className={styles.approachHeader}>
              <span className={styles.eyebrow}>OUR APPROACH</span>

              <h2>
                Clear steps.
                <br />
                <span>Practical outcomes.</span>
              </h2>
            </div>

            <p className={styles.approachIntro}>
              We combine strategic thinking with practical technology
              execution to help your organization move forward with confidence.
            </p>

            <div className={styles.approachGrid}>
              {approachSteps.map((step) => (
                <article
                  className={styles.approachItem}
                  key={step.number}
                >
                  <span className={styles.approachNumber}>
                    {step.number}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaPattern} />

        <div className={styles.ctaContainer}>
          <div className={styles.ctaHeading}>
            <span className={styles.ctaEyebrow}>LET&apos;S TALK</span>

            <h2>Have a technology challenge?</h2>
          </div>

          <p>
            Tell us what you are working on and let&apos;s find a practical
            way forward.
          </p>

          <button
            type="button"
            className={styles.ctaButton}
            onClick={handleTalkToUs}
          >
            Talk to us <span>↗</span>
          </button>
        </div>
      </section>
    </main>
  );
}
