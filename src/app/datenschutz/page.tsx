import type { Metadata } from "next";
import { site } from "@/content/site";
import { LegalPage, DraftNotice } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutz&shy;erklärung" label="DSGVO">
      <DraftNotice>
        Dieser Text ist ein Muster, abgestimmt auf die technische Umsetzung dieser Website (keine Cookies, keine Tracker, lokal eingebundene
        Schriften, Formularversand per E-Mail). Markierte Angaben sind Platzhalter. Ergänzen Sie den Hosting-Anbieter und lassen Sie den Text
        vor der Veröffentlichung rechtlich prüfen.
      </DraftNotice>

      <h2 style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>1. Verantwortlicher</h2>
      <p>
        {site.legalName}
        <br />
        vertreten durch den Geschäftsführer {site.ceo}
        <br />
        {site.address.street}, {site.address.zip} {site.address.city}
        <br />
        Telefon: <span className="ph">{site.phone}</span> · E-Mail: <span className="ph">{site.email}</span>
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
        Diese Website wird bei <span className="ph">[Name und Anschrift des Hosting-Anbieters]</span> betrieben. Beim Aufruf der Website
        werden durch den Server automatisch Informationen erfasst, die Ihr Browser übermittelt: IP-Adresse, Datum und Uhrzeit des Zugriffs,
        aufgerufene Seite, Referrer-URL, verwendeter Browser und Betriebssystem.
      </p>
      <p>
        Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der technisch fehlerfreien
        und sicheren Bereitstellung der Website. Die Logfiles werden nach <span className="ph">[Anzahl]</span> Tagen gelöscht, sofern keine
        längere Aufbewahrung zu Beweiszwecken erforderlich ist. Mit dem Hosting-Anbieter besteht ein Vertrag zur Auftragsverarbeitung gemäß
        Art. 28 DSGVO.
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
          <strong>Übermittlung:</strong> Die Angaben werden verschlüsselt an unseren Server übertragen und von dort per E-Mail an unser
          Postfach weitergeleitet. Hochgeladene Dateien werden auf dem Webserver nicht dauerhaft gespeichert. E-Mail-Anbieter:{" "}
          <span className="ph">[Name des E-Mail-Anbieters]</span>.
        </li>
        <li>
          <strong>Speicherdauer:</strong> Wir löschen Ihre Daten, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine
          gesetzlichen Aufbewahrungspflichten (z. B. nach HGB oder AO) entgegenstehen.
        </li>
        <li>
          <strong>Spam-Schutz:</strong> Zum Schutz vor automatisierten Anfragen nutzen wir unsichtbare Prüfmechanismen (Zeitprüfung,
          verstecktes Kontrollfeld) und begrenzen die Anzahl der Anfragen je IP-Adresse kurzzeitig im Arbeitsspeicher des Servers. Es werden
          dafür keine externen Dienste eingesetzt.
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
        Stand: <span className="ph">[Monat Jahr]</span>. Wir passen diese Datenschutzerklärung an, sobald Änderungen der Website oder der
        Rechtslage dies erforderlich machen.
      </p>
    </LegalPage>
  );
}
