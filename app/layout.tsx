import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Hepta_Slab } from "next/font/google";
import { profile } from "@/data/site";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const hepta = Hepta_Slab({
  subsets: ["latin"],
  variable: "--font-hepta",
  display: "swap",
});

const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: profile.summary,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: profile.summary,
    url: "/",
    siteName: profile.name,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#b7c4bd",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${hanken.variable} ${hepta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
