import styles from "./Solutions.module.css";
import Link from "next/link";

const products = [
  {
    title: "ServiceDesk Plus",
    description: "Enterprise IT service management platform."
  },
  {
    title: "Endpoint Central",
    description: "Unified endpoint management and security."
  },
  {
    title: "OpManager",
    description: "Real-time network monitoring solution."
  },
  {
    title: "ADManager Plus",
    description: "Active Directory administration made simple."
  },
  {
    title: "Log360",
    description: "SIEM and log management platform."
  },
  {
    title: "PAM360",
    description: "Privileged access management solution."
  }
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
          {products.map((product) => (
            <div key={product.title} className={styles.card}>
              <div className={styles.icon}>🖥️</div>

              <h3>{product.title}</h3>

              <p>{product.description}</p>

             {product.title === "Endpoint Central" ? (
              <Link
                href="/products/endpoint-central"
                className={styles.learnMore}
              >
                Learn More →
              </Link>
            ) : (
              <button>Learn More →</button>
            )}
                        </div>
          ))}
        </div>

      </div>
    </section>
  );
}