import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/siteUrl";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnchorLinks } from "@/components/layout/AnchorLinks";

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} – Generalunternehmer für Bauprojekte`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["Generalunternehmer", "Generalunternehmung", "Bauprojektmanagement", "Hochbau", "Gewerbebau", "Sanierung", "Innenausbau", "Baukoordination", "Brandschutz"],
  authors: [{ name: site.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    siteName: site.name,
    title: `${site.name} – Wir übernehmen Verantwortung. Wir realisieren Bauprojekte.`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#121316",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: site.legalName,
    description: site.description,
    url: siteUrl,
    founder: { "@type": "Person", name: site.ceo, jobTitle: "Geschäftsführer" },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.zip,
      addressLocality: site.address.city,
      addressCountry: "DE",
    },
    areaServed: "DE",
    knowsAbout: ["Generalunternehmung", "Bauprojektmanagement", "Hochbau", "Gewerbebau", "Sanierung", "Innenausbau", "Brandschutz"],
  };

  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#inhalt" className="skip">
          Zum Inhalt springen
        </a>
        <AnchorLinks />
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
