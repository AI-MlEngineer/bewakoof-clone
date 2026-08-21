import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bewakoof® - Online Shopping App for Men & Women",
  description: "Replica of Bewakoof homepage built with Next.js",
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
