import "./globals.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import "@/styles/animations.css";

import { ModalProvider } from "@/context/ModalContext";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ITS | ManageEngine Partner",
  description:
    "Authorized ManageEngine Partner providing IT management, security and enterprise IT services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ModalProvider>
          {children}
        </ModalProvider>
      </body>
    </html>
  );
}