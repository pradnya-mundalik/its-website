import ProductLayout from "./ProductLayout";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProductLayout>{children}</ProductLayout>;
}