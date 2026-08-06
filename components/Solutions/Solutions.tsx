import {
  Headset,
  Monitor,
  Activity,
  Users,
  Shield,
  KeyRound,
} from "lucide-react";
import styles from "./Solutions.module.css";
import Link from "next/link";

const products = [
  {
    title: "ServiceDesk Plus",
    description: "Enterprise IT service management platform.",
    route: "/products/servicedesk-plus",
    icon: Headset,
  },
  {
    title: "Endpoint Central",
    description: "Unified endpoint management and security.",
    route: "/products/endpoint-central",
    icon: Monitor,
  },
  {
    title: "OpManager",
    description: "Real-time network monitoring solution.",
    route: "/products/opmanager",
    icon: Activity,
  },
  {
    title: "ADManager Plus",
    description: "Active Directory administration made simple.",
    route: "/products/admanager-plus",
    icon: Users,
  },
  {
    title: "Log360",
    description: "SIEM and log management platform.",
    route: "/products/log360",
    icon: Shield,
  },
  {
    title: "PAM360",
    description: "Privileged access management solution.",
    route: "/products/pam360",
    icon: KeyRound,
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className={styles.section}>
      <div className={styles.container}>
        <h2>ManageEngine Solutions</h2>

        <p>
          Discover the complete portfolio of enterprise IT management
          solutions.
        </p>

        <div className={styles.cards}>
         {products.map((product) => {
  const Icon = product.icon;

  return (
    <div key={product.title} className={styles.card}>
      <div className={styles.icon}>
        <Icon size={38} strokeWidth={2} />
      </div>

      <h3>{product.title}</h3>

      <p>{product.description}</p>

      <Link
        href={product.route}
        className={styles.learnMore}
      >
        Learn More →
      </Link>
    </div>
  );
})}
        </div>
      </div>
    </section>
  );
}