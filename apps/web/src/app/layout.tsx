import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Survey Cores",
  description: "Contracts-first survey operations"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
