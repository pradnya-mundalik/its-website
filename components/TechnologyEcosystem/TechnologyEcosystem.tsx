"use client";

import styles from "./TechnologyEcosystem.module.css";
import { useNavigation } from "@/context/NavigationContext";
import { useRouter } from "next/navigation";
import Button from "../ui/Button/Button";
import { technologies } from "./technology.constants";


export default function TechnologyEcosystem() {
   const { setScrollToConversation } = useNavigation();
  const router = useRouter();

  const handleTalkToUs = () => {
    setScrollToConversation(true);
    router.push("/contact-us");
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="technology-ecosystem-title"
    >
      <div className={styles.container}>
        {/* HEADER */}

        <div className={styles.header}>
          <div className={styles.headingContent}>
            <span className={styles.eyebrow}>
              OUR TECHNOLOGY ECOSYSTEM
            </span>

            <h2
              id="technology-ecosystem-title"
              className={styles.title}
            >
              Trusted technology.
              <br />
              <span>Practical expertise.</span>
            </h2>

            <p className={styles.description}>
              We bring together leading technology platforms and practical IT
              expertise to help organizations build, manage, secure, and
              improve their technology environment.
            </p>
          </div>

          <div className={styles.headerNote}>
            <span className={styles.noteLine} />
            <span>Built around your needs</span>
          </div>
        </div>

        {/* TECHNOLOGY CARDS */}

        <div className={styles.technologyGrid}>
          {technologies.map((technology) => (
            <article
              key={technology.id}
              className={`${styles.technologyCard} ${
                styles[technology.id]
              }`}
            >
              <div className={styles.cardTop}>
                <div className={styles.logoBox}>
                  {technology.logo}
                </div>

                <span
                  className={styles.cardArrow}
                  aria-hidden="true"
                >
                  ↗
                </span>
              </div>

              <div className={styles.cardContent}>
                <span className={styles.category}>
                  {technology.category}
                </span>

                <h3>{technology.name}</h3>

                <p>{technology.description}</p>
              </div>

              <div className={styles.cardLine} />
            </article>
          ))}
        </div>

        {/* COMMON CTA */}

        <div className={styles.bottom}>
          <p>
            Need help choosing the right technology for your environment?
          </p>

         <Button
                      text="Talk to us"
                      onClick={handleTalkToUs}
                    />
        </div>
      </div>
    </section>
  );
}