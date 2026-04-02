import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { PriorityProvider } from "@/lib/priority-context";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Project Ideas — Friede Meeting",
  description: "Project prioritisation tool for Friede strategy meeting",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} h-full`}>
      <body className="h-full flex flex-col" style={{ fontFamily: 'var(--font-dm-sans), DM Sans, sans-serif' }}>
        <PriorityProvider>
          {children}
        </PriorityProvider>
      </body>
    </html>
  );
}
