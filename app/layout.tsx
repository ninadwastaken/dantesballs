import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Birthday Dante! - A Celebration",
  description: "Celebrating Dante Minasyan's birthday - Engineering, Robotics, Vinyl Records, and Rock 'n' Roll",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
