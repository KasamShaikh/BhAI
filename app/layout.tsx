import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { POSITIONING, SITE_NAME, SITE_URL, TAGLINE } from "@/lib/site";
import { OG_IMAGE } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const title = `${SITE_NAME} | ${TAGLINE}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: title, template: `%s | ${SITE_NAME}` },
  description: POSITIONING,
  applicationName: SITE_NAME,
  keywords: [
    "Bhai.AI",
    "learn AI",
    "AI for beginners",
    "generative AI",
    "prompt engineering",
    "AI agents",
    "RAG",
    "enterprise AI",
    "responsible AI",
  ],
  authors: [{ name: "Kasam Shaikh" }],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title,
    description: POSITIONING,
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: POSITIONING,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f7f2",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  description: POSITIONING,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-brand-ink px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
