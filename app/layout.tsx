
import "./globals.css";
import { Manrope } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { NavigationProvider } from "@/context/NavigationContext";
import PageLoader from "@/components/PageLoader/PageLoader";
import AIAssistant from "@/components/AIAssistant/AIAssistant";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "IT Anomalies | Enterprise IT Management Solutions",
    template: "%s | IT Anomalies",
  },
  description:
    "IT Anomalies delivers enterprise IT management solutions, implementation and support to help organizations simplify IT operations, strengthen security and improve performance.",
  openGraph: {
    title: "IT Anomalies | Enterprise IT Management Solutions",
    description:
      "Enterprise IT management solutions, implementation and support for modern organizations.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Anomalies | Enterprise IT Management Solutions",
    description:
      "Enterprise IT management solutions, implementation and support for modern organizations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={manrope.variable}>
<NavigationProvider>
  <PageLoader />
  {children}
    <AIAssistant />

</NavigationProvider>
      </body>
    </html>
  );
}
