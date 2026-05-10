import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevLog",
  description: "Developer productivity SaaS demo dashboard.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

