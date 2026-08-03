import styles from "./WhyUs.module.css";
import Section from "../ui/Section/Section";

const features = [
  {
    title: "Authorized Partner",
    description:
      "Official ManageEngine partner providing genuine licenses and expert guidance.",
  },
  {
    title: "Certified Engineers",
    description:
      "Experienced professionals for deployment, migration and support.",
  },
  {
    title: "Fast Response",
    description:
      "Quick turnaround for demos, quotations and technical assistance.",
  },
  {
    title: "End-to-End Services",
    description:
      "From consultation to implementation and ongoing support.",
  },
];

export default function WhyUs() {
  return (
    <Section className={styles.section}>
      <div className={styles.container}>

        <h2>Why Choose ITS?</h2>

        <p>
          We help organizations successfully deploy and manage
          their IT infrastructure with confidence.
        </p>

        <div className={styles.grid}>
          {features.map((item) => (
            <div className={styles.card} key={item.title}>
              <div className={styles.icon}>✔</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </Section>
  );
}