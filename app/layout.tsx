import type { Metadata } from "next";
import { Archivo_Black, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  title: "CodeSheriff | Software Developer Portfolio",
  description:
    "Professional portfolio for CodeSheriff, a software developer building modern web applications and digital products.",
  openGraph: {
    title: "CodeSheriff | Software Developer Portfolio",
    description:
      "Modern portfolio showcasing selected projects, services, experience, and contact details.",
    url: "https://codesheriff.vercel.app",
    siteName: "CodeSheriff Portfolio",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivoBlack.variable}`}>
      <body>{children}</body>
    </html>
  );
}
