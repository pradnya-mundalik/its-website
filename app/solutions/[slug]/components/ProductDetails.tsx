import styles from "../SolutionProductsPage.module.css";

import type { Product } from "../../../../data/solutionData";

type ProductDetailsProps = {
  product: Product;
  onRequestCall: () => void;
  blurred?: boolean;
};

export default function ProductDetails({
  product,
  onRequestCall,
  blurred = false,
}: ProductDetailsProps) {
  return (
    <div
      className={`${styles.productDetailsContent} ${
        blurred
          ? styles.productDetailsBlurred
          : ""
      }`}
    >
      <span className={styles.categoryBadge}>
        {product.category}
      </span>

      <h2 className={styles.productDescription}>
        {product.description}
      </h2>

      <div className={styles.divider} />

      <p className={styles.productDetailsText}>
        {product.details}
      </p>

      <div className={styles.capabilities}>
        <span className={styles.capabilitiesLabel}>
          CAPABILITIES
        </span>

        <div className={styles.featureGrid}>
          {product.features.map((feature) => (
            <div
              className={styles.feature}
              key={feature}
            >
              <span className={styles.check}>
                ✓
              </span>

              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.callout}>
  <div className={styles.calloutContent}>
    <span className={styles.calloutLabel}>
      NEED HELP?
    </span>
  </div>

  <button
    type="button"
    className={styles.callButton}
    onClick={onRequestCall}
  >
    Request a call
    <span>↗</span>
  </button>
</div>
    </div>
  );
}