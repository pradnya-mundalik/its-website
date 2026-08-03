import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.container}>

        <div>
          <h3>ITS</h3>
          <p>
            Authorized ManageEngine Partner providing enterprise IT
            solutions, implementation and support.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>

          <a href="#solutions">Solutions</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div>
          <h4>Contact</h4>

          <p>Email: info@example.com</p>
          <p>Phone: +91 XXXXX XXXXX</p>
        </div>

      </div>

      <div className={styles.bottom}>
        © 2026 ITS. All Rights Reserved.
      </div>
    </footer>
  );
}