import Link from "next/link";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoMark}>I</span>
            <span>TS</span>
          </Link>

          <p>
            Enterprise IT management solutions designed to help
            organizations manage, secure, monitor and optimize their
            technology environment.
          </p>
        </div>

        <div className={styles.column}>
          <h3>Explore</h3>

          <Link href="/solutions">Solutions</Link>
          <Link href="/services">Services</Link>
          <Link href="/products">Products</Link>
          <Link href="/about-us">About Us</Link>
        </div>

        <div className={styles.column}>
          <h3>Get in touch</h3>

          <Link href="/contact-us">Contact Us</Link>

          <a
            href="https://www.manageengine.com/events.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Upcoming Events ↗
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© 2026 ITS. All Rights Reserved.</span>

        <span>Enterprise IT Management</span>
      </div>
    </footer>
  );
}