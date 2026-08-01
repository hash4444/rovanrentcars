import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") || headerList.get("host") || "localhost:3000";
  const protocol = headerList.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);

  return {
    metadataBase: base,
    title: { default: "Rovan Car Rental | Luxury Car Rental Dubai", template: "%s | Rovan" },
    description: "A curated collection of luxury and performance vehicles in Dubai, delivered with private concierge service.",
    keywords: ["luxury car rental Dubai", "supercar rental Dubai", "Rovan Car Rental", "rent luxury SUV Dubai"],
    icons: { icon: "/brand/rovan-mark.png", apple: "/brand/rovan-mark.png" },
    openGraph: {
      type: "website",
      title: "Rovan Car Rental — Luxury, Delivered",
      description: "Exceptional cars. Considered service. Luxury car rental in Dubai.",
      images: [{ url: new URL("/og-rovan.png", base).toString(), width: 1200, height: 630, alt: "Rovan Car Rental — Luxury, Delivered" }],
    },
    twitter: { card: "summary_large_image", title: "Rovan Car Rental — Luxury, Delivered", description: "Luxury car rental, Dubai.", images: [new URL("/og-rovan.png", base).toString()] },
    robots: { index: true, follow: true },
    applicationName: "Rovan Car Rental",
    authors: [{ name: "Rovan Car Rental", url: base }],
    creator: "Rovan Car Rental",
    publisher: "Rovan Car Rental",
    category: "Luxury car rental",
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
