import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { content } from "@/lib/content";

// Self-hosted (Inter variable covers 400/500/900; JetBrains Mono 400/500)
const inter = localFont({ src: "./fonts/inter-var.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const mono = localFont({
  src: [
    { path: "./fonts/jbm-400.woff2", weight: "400" },
    { path: "./fonts/jbm-500.woff2", weight: "500" },
  ],
  variable: "--font-mono",
  display: "swap",
});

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
    <html lang="en" dir="ltr" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
