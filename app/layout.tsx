
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Law Bridge Capital | Legal Intelligence & Strategic Capital",
  description:
    "Law Bridge Capital helps businesses evaluate opportunities, navigate complex disputes, and protect long-term value through structured intelligence, strategic evaluation, and capital solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behaviour="smooth">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <Header />

        {children}

        <Footer />

        <FloatingContact />
      </body>
    </html>
  );
}
