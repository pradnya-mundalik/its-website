"use client";

import { useState } from "react";
import { useModal } from "@/context/ModalContext";
import styles from "./ServicesPage.module.css";

import {
  services,
  methodology,
  methodologyDetails,
  approachSteps,
} from "./constants";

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
  const { openBookDemo } = useModal();

  const [activeIndex, setActiveIndex] = useState(0);

  const [flippedMethodology, setFlippedMethodology] =
    useState<number | null>(null);

  const activeService = services[activeIndex];

  const toggleMethodologyCard = (index: number) => {
    setFlippedMethodology((current) =>
      current === index ? null : index
    );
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
              onClick={openBookDemo}
            >
              Talk to an Expert <span>↗</span>
            </button>
          </div>

          <HeroIllustration />
        </div>
      </section>

      {/* SEVEN-STEP METHODOLOGY */}
      <section className={styles.methodology}>
        <div className={styles.methodologyShape} />

        <div className={styles.methodologyCard}>
          <div className={styles.methodologyHeader}>
            <div>
              <span className={styles.eyebrow}>
                OUR PROVEN METHODOLOGY
              </span>

              <h2>
                Our Proven Methodology
                <br />
                for Success
              </h2>
            </div>

            <p>
              Navigate the path to prosperity with a comprehensive and
              effective technology consulting process.
            </p>
          </div>

          <div className={styles.methodologyGrid}>
            {methodology.map((step, index) => {
              const isFlipped = flippedMethodology === index;
              const details = methodologyDetails[step.number];

              return (
              <button
  key={step.number}
  type="button"
  className={`${styles.methodologyFlipCard} ${
    isFlipped ? styles.methodologyFlipCardActive : ""
  }`}
  onClick={() => toggleMethodologyCard(index)}
  aria-pressed={isFlipped}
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
                          {step.number}
                        </span>

                        <span className={styles.flipHint}>
                          CLICK ↗
                        </span>
                      </span>

                      <span className={styles.methodologyCardContent}>
                        <strong>{step.title}</strong>

                        <span>{step.description}</span>
                      </span>

                      <span
                        className={styles.methodologyCardLine}
                      />

                      <span
                        className={styles.methodologyCardFooter}
                      >
                        <span>EXPLORE STEP</span>
                        <span>↗</span>
                      </span>
                    </span>

                    {/* BACK */}
                    <span className={styles.methodologyCardBack}>
                      <span className={styles.methodologyBackTop}>
                        <span>{step.number}</span>
                        <span>METHODOLOGY</span>
                      </span>

                      <strong>{step.title}</strong>

                      <span
                        className={styles.methodologyBackDetails}
                      >
                        {details.details}
                      </span>

                      <span
                        className={styles.methodologyOutcome}
                      >
                        <small>OUTCOME</small>
                        <span>{details.outcome}</span>
                      </span>

                      <span
                        className={styles.methodologyBackFooter}
                      >
                        CLICK TO FLIP BACK ↗
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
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
                  <span
                    className={`${styles.signal} ${styles.signalOne}`}
                  />
                  <span
                    className={`${styles.signal} ${styles.signalTwo}`}
                  />
                  <span
                    className={`${styles.signal} ${styles.signalThree}`}
                  />
                  <span
                    className={`${styles.signal} ${styles.signalFour}`}
                  />
                  <span
                    className={`${styles.signal} ${styles.signalFive}`}
                  />
                </div>

                <div
                  className={`${styles.flowLine} ${styles.flowLineOne}`}
                />

                <div
                  className={`${styles.flowLine} ${styles.flowLineTwo}`}
                />

                <div
                  className={`${styles.flowLine} ${styles.flowLineThree}`}
                />

                <div
                  className={`${styles.visualDot} ${styles.dotOne}`}
                />

                <div
                  className={`${styles.visualDot} ${styles.dotTwo}`}
                />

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
                {activeService.number} / 05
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
            <span className={styles.ctaEyebrow}>
              LET&apos;S TALK
            </span>

            <h2>Have a technology challenge?</h2>
          </div>

          <p>
            Tell us what you are working on and let&apos;s find a practical
            way forward.
          </p>

          <button
            type="button"
            className={styles.ctaButton}
            onClick={openBookDemo}
          >
            Talk to an Expert <span>↗</span>
          </button>
        </div>
      </section>
    </main>
  );
}