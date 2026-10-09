import "./globals.css";
import { Manrope } from "next/font/google";
import type { Metadata } from "next";
import { ModalProvider } from "@/context/ModalContext";
import { NavigationProvider } from "@/context/NavigationContext";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ITS | Enterprise IT Management",
  description:
    "Enterprise IT management solutions, implementation and support for modern organizations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={manrope.variable}>
        {/* <ModalProvider> */}
          <NavigationProvider>{children}</NavigationProvider>
        {/* </ModalProvider> */}
      </body>
    </html>
  );
}