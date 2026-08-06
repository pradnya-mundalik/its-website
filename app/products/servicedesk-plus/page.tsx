import ProductPage from "@/components/ProductPage/ProductPage";
import { products } from "@/data/products";

export default function Page() {
  return (
    <ProductPage
      product={products["servicedesk-plus"]}
    />
  );
}