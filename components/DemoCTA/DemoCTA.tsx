import Button from "../ui/Button/Button";
import styles from "./DemoCTA.module.css";
import Section from "../ui/Section/Section"

export default function DemoCTA() {
  return (
   <Section id="demo" className={styles.section}>
      <div className={styles.container}>
        <h2>See ManageEngine in Action</h2>

        <p>
          Schedule a personalized product demonstration with our
          certified consultants.
        </p>

       <Button text="Book a Free Demo" href="#quote" />
      </div>
    </Section>
  );
}