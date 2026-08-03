import Button from "../ui/Button/Button";
import styles from "./Hero.module.css";
import DashboardPreview from "../DashboardPreview/DashboardPreview";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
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
          <Button text="Request Quote" />
          </div>

        </div>

        {/* Right Side */}

        <div className={styles.imageBox}>
            <DashboardPreview />
        </div>

      </div>
    </section>
  );
}