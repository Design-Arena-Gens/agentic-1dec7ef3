import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BLDC Motor - Comprehensive Presentation",
  description: "An in-depth presentation on Brushless DC Motors covering technology, applications, and future trends",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
