import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Electrical Installation Design Hub",
  description: "Unified workspace for electrical installation design teams.",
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
