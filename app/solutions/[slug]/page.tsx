
import { notFound } from "next/navigation";
import { solutionData } from "@/data/solutionData";
import SolutionProductsPage from "./SolutionProductsPage";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const solution = solutionData[slug];

  if (!solution) {
    notFound();
  }

  return <SolutionProductsPage solution={solution} />;
}