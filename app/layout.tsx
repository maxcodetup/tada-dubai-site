import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { content } from "@/lib/content";

// Self-hosted equivalents of the Google Fonts in the typography system
const display = localFont({ src: "./fonts/bricolage.woff2", weight: "200 800", variable: "--f-display", display: "swap" });
const body = localFont({ src: "./fonts/dm-sans.woff2", weight: "100 1000", variable: "--f-body", display: "swap" });

const SITE_URL = "https://tada-dubai-site.vercel.app"; // TODO: swap for custom domain

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tada | Hot food in 10 minutes in Dubai",
  description:
    "Tada cooks every meal in its own kitchens, less than 1 km from your building, and a rider is already waiting. Hot food at your lobby in 10 minutes. Join the Dubai waitlist.",
  openGraph: {
    title: "Tada | Hot food in 10 minutes in Dubai",
    description: "Hot food at your lobby in 10 minutes. Dubai.",
    type: "website",
    locale: "en_AE",
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Tada. Hot food at your lobby in 10 minutes. Dubai." }],
  },
  twitter: { card: "summary_large_image", title: "Tada | Hot food in 10 minutes in Dubai", images: ["/og.svg"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#1F3FBF", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tada",
  url: SITE_URL,
  email: content.email,
  description: "10-minute hot-food delivery from own kitchens in Dubai.",
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  areaServed: { "@type": "City", name: "Dubai" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
