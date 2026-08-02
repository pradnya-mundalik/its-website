import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ITS | ManageEngine Partner",
  description:
    "Authorized ManageEngine Partner providing IT management, security, implementation and support services.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}