"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./SolutionsPage.module.css";

type Solution = {
  title: string;
  description: string;
  products: string[];
  image: string;
  theme: string;
};

const solutions: Solution[] = [
  {
    title: "Identity & Access Management",
    description:
      "Manage identities, users, directories, and access securely across your organization.",
    products: ["ADManager Plus"],
    image: "/solutions/identity-access.svg",
    theme: "blue",
  },
  {
    title: "Unified Service Management",
    description:
      "Bring IT service delivery, support, assets, and employee requests together in one connected environment.",
    products: ["ServiceDesk Plus"],
    image: "/solutions/service-management.svg",
    theme: "purple",
  },
  {
    title: "Endpoint Management & Security",
    description:
      "Manage desktops, laptops, mobile devices, applications, and endpoint security from one place.",
    products: ["Endpoint Central"],
    image: "/solutions/endpoint-security.svg",
    theme: "cyan",
  },
  {
    title: "IT Operations & Monitoring",
    description:
      "Monitor infrastructure, networks, applications, servers, and critical IT resources with greater visibility.",
    products: ["OpManager"],
    image: "/solutions/it-operations.svg",
    theme: "indigo",
  },
  {
    title: "Security Information & Event Management",
    description:
      "Detect, investigate, and respond to security events with centralized visibility across your IT environment.",
    products: ["Log360"],
    image: "/solutions/security-information.svg",
    theme: "red",
  },
  {
    title: "Privileged Access Management",
    description:
      "Protect privileged accounts and control sensitive access to critical systems and resources.",
    products: ["PAM360"],
    image: "/solutions/privileged-access.svg",
    theme: "green",
  },
];

export default function SolutionsPage() {
  return (
    <main className={styles.page}>

      {/* ONE heading section */}
      <section className={styles.solutionsHeader}>
        <div className={styles.headerContent}>
          <h1>Our Solutions</h1>

          <p>
            From service management and endpoint security to infrastructure
            monitoring, identity management, and privileged access, we help
            organizations simplify IT operations, strengthen security, and
            maintain better control of their technology environment.
          </p>
        </div>
      </section>

      {/* ONE solution-card section */}
      <section className={styles.solutionsSection}>
        <div className={styles.solutionGrid}>
          {solutions.map((solution) => (
            <article
              key={solution.title}
              className={`${styles.solutionCard} ${styles[solution.theme]}`}
            >
              <div className={styles.imageArea}>
                <div className={styles.imageGlow} />

                <Image
                  src={solution.image}
                  alt={solution.title}
                  width={720}
                  height={520}
                  className={styles.solutionImage}
                />
              </div>

              <div className={styles.cardContent}>
                <h3>{solution.title}</h3>

                <p>{solution.description}</p>

                <div className={styles.productRow}>
                  {solution.products.map((product) => (
                    <span
                      key={product}
                      className={styles.productTag}
                    >
                      {product}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/solutions/${slugify(solution.title)}`}
                  className={styles.exploreLink}
                >
                  <span>Explore solution</span>
                  <span className={styles.arrow}>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}