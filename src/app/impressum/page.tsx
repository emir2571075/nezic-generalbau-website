import type { Metadata } from "next";
import { site } from "@/content/site";
import { LegalPage, DraftNotice } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Impressum",
  alternates: { canonical: "/impressum" },
  robots: { index: true, follow: true },
};

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum" label="§ 5 DDG">
      <DraftNotice>
        Markierte Angaben sind Platzhalter und müssen vor der Veröffentlichung ergänzt werden. Bitte lassen Sie das Impressum rechtlich prüfen.
      </DraftNotice>

      <h2 style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>Angaben gemäß § 5 DDG</h2>
      <p>
        {site.legalName}
        <br />
        {site.address.street}
        <br />
        {site.address.zip} {site.address.city}
        <br />
        {site.address.country}
      </p>

      <h3>Vertreten durch</h3>
      <p>{site.ceo} (Geschäftsführer)</p>

      <h3>Kontakt</h3>
      <p>
        Telefon: <span className="ph">{site.phone}</span>
        <br />
        E-Mail: <span className="ph">{site.email}</span>
      </p>

      <h3>Registereintrag</h3>
      <p>
        Die Gesellschaft befindet sich in Gründung (i. G.).
        <br />
        Registergericht: <span className="ph">{site.register.court}</span>
        <br />
        Registernummer: <span className="ph">{site.register.number}</span>
      </p>

      <h3>Umsatzsteuer-ID</h3>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: <span className="ph">{site.vatId}</span>
      </p>

      <h3>Verantwortlich für den Inhalt gemäß § 18 Abs. 2 MStV</h3>
      <p>
        {site.ceo}
        <br />
        {site.address.street}, {site.address.zip} {site.address.city}
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht
        verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
        rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen
        Gesetzen bleiben hiervon unberührt.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Unser Angebot kann Links zu externen Websites Dritter enthalten, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der
        verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden wir
        derartige Links umgehend entfernen.
      </p>

      <h2>Urheberrecht und Bildnachweis</h2>
      <p>
        Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die auf dieser
        Website verwendeten Fotografien sind Symbolbilder und zeigen keine vom Unternehmen realisierten Projekte. Quelle: Unsplash
        (unsplash.com), genutzt gemäß der Unsplash-Lizenz.
      </p>
    </LegalPage>
  );
}
