import Button from "../ui/Button/Button";
import styles from "./DemoCTA.module.css";

export default function DemoCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2>See ManageEngine in Action</h2>

        <p>
          Schedule a personalized product demonstration with our
          certified consultants.
        </p>

        <Button text="Book a Free Demo" />
      </div>
    </section>
  );
}