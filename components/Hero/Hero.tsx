import Button from "../ui/Button/Button";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>

        {/* Left Side */}
        <div className={styles.content}>

          <span className={styles.partner}>
            Authorized ManageEngine Partner
          </span>

          <h1>
            Enterprise IT
            <br />
            Management
            <br />
            Made Simple
          </h1>

          <p>
            Helping organizations automate, secure,
            monitor and optimize their IT infrastructure
            using ManageEngine solutions.
          </p>

          <div className={styles.buttons}>
            <Button text="Request Demo" />
            <button className={styles.secondary}>
              Get Quote
            </button>
          </div>

        </div>

        {/* Right Side */}

        <div className={styles.imageBox}>

          <div className={styles.dashboard}>
            Dashboard Preview
          </div>

        </div>

      </div>
    </section>
  );
}