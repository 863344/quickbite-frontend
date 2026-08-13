import "./globals.css";
// ... rest of your layout code
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuickBite — Order Ahead",
  description: "Browse the menu and order ahead without waiting in line.",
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