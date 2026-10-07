"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./SolutionsPage.module.css";

type Solution = {
  title: string;
  description: string;
  products: string[];
  productCount: number;
  image: string;
  theme: string;
};

const solutions: Solution[] = [
  {
    title: "Identity & Access Management",
    description:
      "Manage identities, users, directories, and access securely across your organization.",
    products: ["ADManager Plus"],
    productCount: 13,
    image: "/solutions/identity-access.svg",
    theme: "blue",
  },
  {
    title: "Unified Service Management",
    description:
      "Bring IT service delivery, support, assets, and employee requests together in one connected environment.",
    products: ["ServiceDesk Plus"],
    productCount: 3,
    image: "/solutions/service-management.svg",
    theme: "purple",
  },
  {
    title: "Endpoint Management & Security",
    description:
      "Manage desktops, laptops, mobile devices, applications, and endpoint security from one place.",
    products: ["Endpoint Central"],
    productCount: 16,
    image: "/solutions/endpoint-security.svg",
    theme: "cyan",
  },
  {
    title: "IT Operations & Monitoring",
    description:
      "Monitor infrastructure, networks, applications, servers, and critical IT resources with greater visibility.",
    products: ["OpManager"],
    productCount: 14,
    image: "/solutions/it-operations.svg",
    theme: "indigo",
  },
  {
    title: "Security Information & Event Management",
    description:
      "Detect, investigate, and respond to security events with centralized visibility across your IT environment.",
    products: ["Log360"],
    productCount: 9,
    image: "/solutions/security-information.svg",
    theme: "red",
  },

  /* -------------------------------------------------
     NEW 4 CATEGORIES
  ------------------------------------------------- */

  {
    title: "Advanced IT Analytics",
    description:
      "Visualize IT data, connect information from across your environment, and turn operational data into actionable insights.",
    products: [
      "Analytics Plus",
      "CloudSpend",
      "SaaS Manager Plus",
    ],
    productCount: 3,
    image: "/solutions/advanced-analytics.svg",
    theme: "blue",
  },
  {
    title: "Low-code App Development",
    description:
      "Build custom applications, automate workflows, and create solutions for unique business requirements with low-code development.",
    products: ["AppCreator"],
    productCount: 1,
    image: "/solutions/low-code-apps.svg",
    theme: "purple",
  },
  {
    title: "Cloud Solutions for Enterprise IT",
    description:
      "Monitor, manage, secure, and optimize multi-cloud and hybrid IT environments with cloud-ready solutions.",
    products: [
      "ServiceDesk Plus Cloud",
      "Identity360",
      "Mobile Device Manager Plus",
    ],
    productCount: 22,
    image: "/solutions/cloud-enterprise.svg",
    theme: "cyan",
  },
  {
    title: "IT Management for MSPs",
    description:
      "Manage customer environments, endpoints, networks, services, security, and cloud operations with MSP-focused solutions.",
    products: [
      "MSP Central",
      "RMM Central",
      "ServiceDesk Plus MSP",
    ],
    productCount: 12,
    image: "/solutions/msp-management.svg",
    theme: "green",
  },
];

export default function SolutionsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.solutionsHeader}>
        <div className={styles.headerContent}>
          <h1>Our Solutions</h1>

          <p>
            From service management and endpoint security to infrastructure
            monitoring, analytics, cloud management, and MSP operations, we
            help organizations simplify IT, strengthen security, and gain
            better control of their technology environment.
          </p>
        </div>
      </section>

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

                  {solution.productCount > solution.products.length && (
                    <span className={styles.productTag}>
                      +{solution.productCount - solution.products.length} more
                    </span>
                  )}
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