import styles from "./PartnerStrip.module.css";

export default function PartnerStrip() {
  const items = [
    "Authorized ManageEngine Partner",
    "Certified Experts",
    "End-to-End Support",
    "Free Product Demo",
  ];

  return (
    <section className={styles.strip}>
      <div className={styles.container}>
        {items.map((item) => (
          <div key={item} className={styles.item}>
            ✓ {item}
          </div>
        ))}
      </div>
    </section>
  );
}