import { geistMono, geistSans, playfair, cursiveFont } from "@/fonts/fonts";
import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { Providers } from "./Providers";
import Script from "next/script";

const appUrl =
  process.env.NEXT_PUBLIC_APP_URL_PROD || "https://calaraya.vercel.app";

export const metadata: Metadata = {
  title: "Calaraya | Undangan Digital Premium & Jasa Pembuatan Website",
  description:
    "Jasa undangan digital pernikahan eksklusif mulai Rp 100.000 (proses 1 hari jadi) dan jasa pembuatan website, landing page, company profile & toko online profesional. Tangerang Selatan & Bogor.",
  keywords: [
    "undangan digital",
    "undangan pernikahan online",
    "wedding invitation website",
    "undangan digital tangerang selatan",
    "undangan digital bogor",
    "jasa pembuatan website",
    "landing page murah",
    "company profile website",
    "calaraya project",
  ],
  authors: [{ name: "Calaraya Project" }],
  creator: "Calaraya Project",
  metadataBase: new URL(appUrl),
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: appUrl,
    title: "Calaraya | Undangan Digital Premium & Jasa Pembuatan Website",
    description:
      "Undangan digital premium mulai Rp 100.000 (1 hari jadi) & pembuatan website bisnis profesional.",
    siteName: "Calaraya Project",
    images: [
      {
        url: `${appUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Calaraya Project - Digital Invitation & Website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calaraya | Undangan Digital Premium & Jasa Pembuatan Website",
    description:
      "Undangan digital premium mulai Rp 100.000 & pembuatan website bisnis profesional.",
    images: [`${appUrl}/og-image.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Calaraya Project",
    image: `${appUrl}/og-image.jpg`,
    description:
      "Jasa undangan digital premium dan pembuatan website profesional di Indonesia.",
    email: "calarayaproject@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tangerang Selatan & Bogor",
      addressCountry: "ID",
    },
    priceRange: "Rp 100.000 - Rp 2.000.000",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan Calaraya",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Undangan Digital Wedding",
          },
          price: "100000",
          priceCurrency: "IDR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Landing Page Website",
          },
          price: "400000",
          priceCurrency: "IDR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Company Profile Website",
          },
          price: "500000",
          priceCurrency: "IDR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Toko Online / E-Commerce",
          },
          price: "1500000",
          priceCurrency: "IDR",
        },
      ],
    },
  };

  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${cursiveFont.variable} antialiased`}
      >
        <Providers>
          <Suspense>{children}</Suspense>
        </Providers>

        {/* Cloudinary Upload Widget */}
        <Script
          src="https://upload-widget.cloudinary.com/global/all.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
