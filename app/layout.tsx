import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Stock Market Summary",
  description: "Daily market, sector and company news for the stock exchanges you follow.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
