import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { LangProvider } from "@/components/Lang";
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});
const instrument = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument",
  display: "swap",
});
const title = `${site.name} | Banesa dhe prona në Prishtinë`;
const description =
  "Agjenci imobiliare në Prishtinë: banesa e hapësira komerciale me qira dhe në shitje. Real estate agency in Pristina, Kosovo — apartments and commercial spaces.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  keywords: [
    "patundshmëri Prishtinë",
    "banesa me qira Prishtinë",
    "banesa në shitje Prishtinë",
    "agjenci imobiliare Prishtinë",
    "real estate Pristina",
    "apartments for rent Pristina",
  ],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: site.name,
    locale: "sq_AL",
    alternateLocale: ["en_US"],
    type: "website",
    images: [{ url: "/images/city.jpg", width: 1080, height: 802 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/city.jpg"],
  },
  icons: { icon: "/images/logo.png" },
};
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/logo.png`,
  telephone: site.phone,
  sameAs: [site.facebook],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rruga Rexhep Luci Nr. 47",
    addressLocality: "Prishtinë",
    postalCode: "10000",
    addressCountry: "XK",
  },
  areaServed: "Prishtinë",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sq" className={`${fraunces.variable} ${instrument.variable}`}>
      <body className="font-sans">
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
