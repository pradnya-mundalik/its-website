import styles from "../SolutionProductsPage.module.css";

import type { Product } from "../../../../data/solutionData";

type ProductSidebarProps = {
  products: Product[];
  selectedProductId: string;
  onProductChange: (productId: string) => void;
};

export default function ProductSidebar({
  products,
  selectedProductId,
  onProductChange,
}: ProductSidebarProps) {
  return (
    <aside className={styles.productSidebar}>
      <div className={styles.sidebarHeader}>
        <span className={styles.sidebarLabel}>
          PRODUCTS
        </span>
      </div>

      <div className={styles.productList}>
        {products.map((product) => {
          const isActive =
            product.id === selectedProductId;

          return (
            <button
              key={product.id}
              type="button"
              className={`${styles.productItem} ${
                isActive ? styles.active : ""
              }`}
              onClick={() =>
                onProductChange(product.id)
              }
            >
              <div className={styles.productItemText}>
                <span className={styles.productName}>
                  {product.name}
                </span>

                <span className={styles.productCategory}>
                  {product.category}
                </span>
              </div>

              <span className={styles.productArrow}>
                →
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}