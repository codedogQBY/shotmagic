import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShotMagic",
  description:
    "Free open-source promo image generator for indie developers. Turn screenshots into stunning promo images.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
