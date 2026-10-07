import "./globals.css";

import { Inter } from "next/font/google";
import type { Metadata } from "next";

import { ModalProvider } from "@/context/ModalContext";
import { NavigationProvider } from "@/context/NavigationContext";

const inter = Inter({
  subsets: ["latin"],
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
   <body>
      <ModalProvider>
        <NavigationProvider>
          {children}
        </NavigationProvider>
      </ModalProvider>
</body>
    </html>
  );
}