import Link from "next/link";
import styles from "./Footer.module.css";


export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo} aria-label="ITS home">
            <span className={styles.logoMark}>I</span>
            <span>TS</span>
          </Link>

          <p>
            Enterprise IT solutions designed to help organizations manage,
            secure, monitor, and optimize their technology environment.
          </p>
        </div>

        <div className={styles.column}>
          <h3>Company</h3>

          <Link href="/about-us">About Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/solutions">Products</Link>
          <Link href="/contact-us">Contact Us</Link>
        </div>

        <div className={styles.column}>
          <h3>Solutions</h3>

          <Link href="/solutions">Identity & Access</Link>
          <Link href="/solutions">Service Management</Link>
          <Link href="/solutions">Endpoint Management</Link>
          <Link href="/solutions">IT Operations</Link>
        </div>

        <div className={styles.column}>
          <h3>Explore</h3>

          <Link href="/solutions">View All Solutions</Link>

          <a
            href="https://www.manageengine.com/events.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Upcoming Events ↗
          </a>

          <Link href="/contact-us">Talk to us ↗</Link>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© 2026 ITS. All Rights Reserved.</span>

        <div className={styles.legal}>
          <span>Enterprise IT Management</span>
        </div>
      </div>
    </footer>
  );
}