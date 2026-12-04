import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/siteUrl";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Preloader } from "@/components/layout/Preloader";

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} – Generalunternehmer für Bauprojekte`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["Generalunternehmer", "Generalunternehmung", "Bauprojektmanagement", "Hochbau", "Gewerbebau", "Sanierung", "Innenausbau", "Baukoordination"],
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
  themeColor: "#17181a",
  width: "device-width",
  initialScale: 1,
};

/* Läuft vor dem ersten Rendern: Lade-Animation nur beim ersten Besuch
   der Startseite pro Sitzung und nicht bei reduzierter Bewegung. */
const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem('intro-seen')||location.pathname!=='/'||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-skip')}}catch(e){document.documentElement.classList.add('intro-skip')}`;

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
    knowsAbout: ["Generalunternehmung", "Bauprojektmanagement", "Hochbau", "Gewerbebau", "Sanierung", "Innenausbau"],
  };

  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`[data-preloader]{display:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#inhalt"
          className="label fixed left-4 top-4 z-[200] -translate-y-24 bg-signal px-4 py-3 text-paper transition-transform focus:translate-y-0"
        >
          Zum Inhalt springen
        </a>
        <Preloader />
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
