"use client";


import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";


export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <>
      <Navbar />

      <main>{children}</main>

      <Footer />

    </>
  );
}