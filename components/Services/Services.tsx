import styles from "./Services.module.css";

const services = [
  {
    title: "Consultation",
    description: "Understand your business needs and recommend the right ManageEngine solutions.",
  },
  {
    title: "Licensing",
    description: "Get genuine ManageEngine licenses with expert guidance and competitive pricing.",
  },
  {
    title: "Implementation",
    description: "Professional installation, configuration, and deployment of ManageEngine products.",
  },
  {
    title: "Migration",
    description: "Seamless migration from legacy systems to ManageEngine with minimal downtime.",
  },
  {
    title: "Training",
    description: "Hands-on training for administrators and IT teams to maximize productivity.",
  },
  {
    title: "Managed Support",
    description: "Ongoing technical support, monitoring, and issue resolution after deployment.",
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>

        <h2>Professional IT Services</h2>

        <p>
          From consultation to deployment and ongoing support, we help you get
          the most from your ManageEngine investment.
        </p>

        <div className={styles.grid}>
          {services.map((service) => (
            <div key={service.title} className={styles.card}>
              <div className={styles.icon}>⚙️</div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}