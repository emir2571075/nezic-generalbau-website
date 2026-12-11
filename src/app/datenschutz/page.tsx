import type { Metadata } from "next";
import { site } from "@/content/site";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutz&shy;erklärung" label="DSGVO">

      <h2 style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>1. Verantwortlicher</h2>
      <p>
        {site.legalName}
        <br />
        vertreten durch den Geschäftsführer {site.ceo}
        <br />
        {site.address.street}, {site.address.zip} {site.address.city}
        <br />
        Telefon: {site.phone} · E-Mail: {site.email}
      </p>

      <h2>2. Allgemeines zur Datenverarbeitung</h2>
      <p>
        Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung dieser Website sowie zur Bearbeitung Ihrer Anfragen
        erforderlich ist. Diese Website verwendet <strong>keine Cookies</strong>, <strong>keine Analyse- oder Tracking-Dienste</strong> und
        bindet keine Inhalte von Drittanbietern (z. B. Google Fonts, Karten oder Videos) direkt in Ihren Browser ein. Schriftarten und Bilder
        werden von unserem eigenen Server ausgeliefert.
      </p>

      <h2>3. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei der Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA, betrieben. Beim Aufruf der Website
        werden durch den Server automatisch Informationen erfasst, die Ihr Browser übermittelt: IP-Adresse, Datum und Uhrzeit des Zugriffs,
        aufgerufene Seite, Referrer-URL, verwendeter Browser und Betriebssystem.
      </p>
      <p>
        Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der technisch fehlerfreien
        und sicheren Bereitstellung der Website. Die Logfiles werden nach den Speicherfristen des Hosting-Anbieters gelöscht, sofern keine längere
        Aufbewahrung zu Beweiszwecken erforderlich ist. Mit dem Hosting-Anbieter besteht ein Vertrag zur Auftragsverarbeitung gemäß Art. 28
        DSGVO. Da der Anbieter seinen Sitz in den USA hat, kann eine Übermittlung in ein Drittland stattfinden; diese erfolgt auf Grundlage
        der EU-Standardvertragsklauseln.
      </p>

      <h2>4. Projektanfrage und Nachunternehmer-Bewerbung</h2>
      <p>
        Wenn Sie uns über eines der Formulare kontaktieren, verarbeiten wir die von Ihnen eingegebenen Daten (z. B. Name, Unternehmen,
        Kontaktdaten, Projekt- bzw. Unternehmensangaben, Nachricht) sowie gegebenenfalls hochgeladene Dateien, um Ihre Anfrage zu bearbeiten.
      </p>
      <ul>
        <li>
          <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Durchführung vorvertraglicher Maßnahmen) sowie Art. 6 Abs. 1 lit. a
          DSGVO (Ihre Einwilligung, die Sie jederzeit mit Wirkung für die Zukunft widerrufen können).
        </li>
        <li>
          <strong>Übermittlung:</strong> Die Angaben und Dateien werden verschlüsselt übertragen und über die Formularfunktion unseres
          Hosting-Anbieters Netlify, Inc. (siehe Abschnitt 3) entgegengenommen und gespeichert. Wir erhalten eine Benachrichtigung per E-Mail.
          E-Mail-Anbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Wir löschen die Anfragen bei Netlify
          regelmäßig, sobald sie bearbeitet sind.
        </li>
        <li>
          <strong>Speicherdauer:</strong> Wir löschen Ihre Daten, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine
          gesetzlichen Aufbewahrungspflichten (z. B. nach HGB oder AO) entgegenstehen.
        </li>
        <li>
          <strong>Spam-Schutz:</strong> Zum Schutz vor automatisierten Anfragen nutzen wir unsichtbare Prüfmechanismen (Zeitprüfung,
          verstecktes Kontrollfeld). Zusätzlich prüft Netlify eingehende Formulare automatisch auf Spam. Dafür kann der Dienst Akismet der
          Automattic Inc. (USA) eingesetzt werden, an den die Formularinhalte zur Prüfung übermittelt werden. Rechtsgrundlage ist unser
          berechtigtes Interesse an der Abwehr von Spam (Art. 6 Abs. 1 lit. f DSGVO).
        </li>
      </ul>

      <h2>5. Kontakt per E-Mail oder Telefon</h2>
      <p>
        Wenn Sie uns per E-Mail oder Telefon kontaktieren, verarbeiten wir Ihre Angaben zur Bearbeitung Ihres Anliegens auf Grundlage von
        Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO.
      </p>

      <h2>6. Ihre Rechte</h2>
      <p>Sie haben jederzeit das Recht auf:</p>
      <ul>
        <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
        <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
        <li>
          Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO), insbesondere in dem Bundesland Ihres Wohnsitzes oder unseres
          Unternehmenssitzes
        </li>
      </ul>

      <h2>7. SSL-/TLS-Verschlüsselung</h2>
      <p>
        Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an „https://"
        in der Adresszeile Ihres Browsers.
      </p>

      <h2>8. Aktualität</h2>
      <p>
        Stand: Dezember 2026. Wir passen diese Datenschutzerklärung an, sobald Änderungen der Website oder der
        Rechtslage dies erforderlich machen.
      </p>
    </LegalPage>
  );
}
