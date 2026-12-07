import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhai - Your AI Companion | Learn, Build & Grow with AI",
  description:
    "Bhai simplifies AI, helps you learn step-by-step, and builds with you — like a brother would. Not just AI, a brother who's got your back.",
  keywords: [
    "AI companion",
    "learn AI",
    "AI mentorship",
    "AI consulting",
    "build with AI",
    "Bhai AI",
    "AI guide",
    "AI for beginners",
  ],
  authors: [{ name: "Bhai" }],
  openGraph: {
    title: "Bhai — Your AI Companion",
    description:
      "AI can feel overwhelming. You don't have to do it alone. Bhai simplifies AI, guides you step-by-step, and builds with you.",
    type: "website",
    locale: "en_US",
    siteName: "Bhai AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhai — Your AI Companion",
    description:
      "Not just AI. A brother who's got your back. Learn, build, and grow with Bhai.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
