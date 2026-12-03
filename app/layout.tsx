
import type { Metadata, Viewport } from "next";
import "./globals.css";
import ClientLayout from "./ClientLayout";
import { inter, syne } from "@/ui/fonts";

const siteUrl =
  process.env.NEXTAUTH_URL?.replace(/\/$/, "") ||
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "SentinelPay — Fraud Detection & Transaction Monitoring",
    template: "%s | SentinelPay",
  },

  description:
    "SentinelPay is a fintech fraud detection and transaction monitoring platform designed to identify suspicious financial activities, monitor transactions, analyze risks, and manage fraud investigations.",

  keywords: [
    "SentinelPay",
    "fraud detection system",
    "transaction monitoring",
    "fintech security",
    "financial fraud prevention",
    "fraud analytics",
    "transaction risk analysis",
    "financial transaction monitoring",
    "fraud investigation platform",
    "fintech dashboard",
  ],

  authors: [{ name: "SentinelPay" }],
  creator: "SentinelPay",
  publisher: "SentinelPay",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "SentinelPay",
    title: "SentinelPay — Fraud Detection & Transaction Monitoring",
    description:
      "Monitor financial transactions, detect suspicious activities, analyze risks, and investigate potential fraud with SentinelPay.",
    images: [
      {
        url: "/images/sentinelpay-logo.png",
        width: 512,
        height: 512,
        alt: "SentinelPay logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "SentinelPay — Fraud Detection & Transaction Monitoring",
    description:
      "Smart financial transaction monitoring and fraud detection platform.",
    images: ["/images/sentinelpay-logo.png"],
  },

  alternates: {
    canonical: siteUrl,
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/images/sentinelpay-logo.png", type: "image/png" },
    ],
    apple: [{ url: "/images/sentinelpay-logo.png" }],
    shortcut: ["/favicon.ico"],
  },

  category: "finance",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "SentinelPay",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/sentinelpay-logo.png`,
        },
        description:
          "SentinelPay is a fintech software project focused on financial transaction monitoring, fraud detection, and risk analysis.",
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "SentinelPay",
        description:
          "Fraud detection and transaction monitoring platform for identifying suspicious financial activities.",
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-NG",
      },
      {
        "@type": "SoftwareApplication",
        name: "SentinelPay Fraud Detection System",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        description:
          "A financial transaction monitoring platform featuring suspicious activity detection, risk scoring, fraud alerts, investigation management, and transaction analytics.",
        provider: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>

      <body
        className={`${inter.variable} ${syne.variable} overflow-x-hidden`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
