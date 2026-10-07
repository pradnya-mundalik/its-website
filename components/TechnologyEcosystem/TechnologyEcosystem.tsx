import Link from "next/link";
import styles from "./TechnologyEcosystem.module.css";
import { useNavigation } from "@/context/NavigationContext";
import { useRouter } from "next/navigation";
import Button from "../ui/Button/Button";

const technologies = [
  {
    id: "microsoft",
    name: "Microsoft",
    category: "Cloud & Productivity",
    description:
      "Modern workplace, cloud, productivity, security, and business technology solutions.",
    logo: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="3" y="3" width="20" height="20" fill="#F25022" />
        <rect x="25" y="3" width="20" height="20" fill="#7FBA00" />
        <rect x="3" y="25" width="20" height="20" fill="#00A4EF" />
        <rect x="25" y="25" width="20" height="20" fill="#FFB900" />
      </svg>
    ),
  },

  {
    id: "adobe",
    name: "Adobe",
    category: "Digital Experience",
    description:
      "Creative, document, digital experience, and content solutions for modern organizations.",
    logo: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M7 5h13.5L7 43V5Z" fill="#FF0000" />
        <path d="M41 5H27.5L41 43V5Z" fill="#FF0000" />
        <path
          d="M18.2 35.5 24 19.2l5.8 16.3h-4.2l-1.6-4.8h-5.1l-1.6 4.8h-5.1Zm2-8.5h2.8l-1.4-4.2-1.4 4.2Z"
          fill="#FF0000"
        />
      </svg>
    ),
  },

  {
    id: "manageengine",
    name: "ManageEngine",
    category: "IT Management & Security",
    description:
      "IT management, endpoint, identity, operations, service management, and security solutions.",
    logo: (
      <img
        src="/images/technology/manageengine.svg"
        alt="ManageEngine"
        className={styles.brandLogo}
      />
    ),
  },

  {
    id: "servicenow",
    name: "ServiceNow",
    category: "Digital Workflow",
    description:
      "Digital workflows and enterprise service solutions that help organizations work smarter and faster.",
    logo: (
      <img
        src="/images/technology/servicenow.svg"
        alt="ServiceNow"
        className={styles.brandLogo}
      />
    ),
  },
];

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