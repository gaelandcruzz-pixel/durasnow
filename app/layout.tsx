import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DuraSnow | Residential Snow Removal Brampton & GTA",
  description:
    "Professional residential snow removal in Brampton, Mississauga, Vaughan, Caledon, Toronto, North York & Etobicoke. Seasonal plans, storm-by-storm service, salting & walkway clearing. Request your free quote today.",
  keywords:
    "snow removal Brampton, snow plowing GTA, residential snow removal, seasonal snow removal plan, driveway snow removal Mississauga",
  openGraph: {
    title: "DuraSnow | Residential Snow Removal Brampton & GTA",
    description:
      "Reliable snow removal for GTA homeowners. Seasonal plans, salting, and walkway clearing. Part of the Dura Group family.",
    url: "https://www.durapestsnowremoval.ca",
    siteName: "DuraSnow",
    locale: "en_CA",
    type: "website",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "DuraSnow",
  description:
    "Professional residential snow removal serving Brampton and the Greater Toronto Area. Seasonal plans, storm-by-storm service, salting, and walkway clearing.",
  url: "https://www.durapestsnowremoval.ca",
  telephone: "(905) 782-6332",
  email: "info@durasnow.ca",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Brampton",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  areaServed: [
    "Brampton",
    "Mississauga",
    "Vaughan",
    "Caledon",
    "Toronto",
    "North York",
    "Etobicoke",
  ],
  serviceType: "Snow Removal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
