import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
