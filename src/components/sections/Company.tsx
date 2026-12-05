import { images } from "@/content/images";
import { site } from "@/content/site";
import { Photo } from "@/components/ui/Photo";

const points = [
  ["Zentrale Koordination", "Wir planen den Ablauf, takten die Gewerke und halten die Schnittstellen zusammen. Abstimmungen laufen über uns, nicht über Sie."],
  ["Transparente Kommunikation", "Feste Ansprechpartner, nachvollziehbare Entscheidungen und regelmäßige Berichte zu Stand, Terminen und Kosten."],
  ["Qualifizierte Fachunternehmen", "Wir arbeiten mit Fachbetrieben, deren Qualifikation, Kapazität und Zuverlässigkeit wir vor der Beauftragung prüfen."],
] as const;

export function Company() {
  return (
    <section className="section" id="unternehmen" aria-labelledby="company-title">
      <div className="container">
        <div className="bar grid12 company__top">
          <div className="company__head">
            <h2 id="company-title">Ein Ansprechpartner. Klare Verantwortung.</h2>
            <p className="lead">Ein Generalunternehmen bündelt, was auf einer Baustelle sonst nebeneinander läuft: Gewerke, Termine, Schnittstellen und Verantwortung.</p>
          </div>
          <div className="company__body">
            <Photo src={images.company.src} alt={images.company.alt} sizes="(min-width: 60rem) 40vw, 100vw" wide />
            <p>
              Sie schließen einen Vertrag: mit uns. Wir übernehmen die Ausführung Ihres Bauvorhabens, beauftragen und steuern qualifizierte Fachunternehmen und stehen Ihnen gegenüber für das
              Gesamtergebnis ein. So bleibt Ihr Aufwand überschaubar und die Verantwortung eindeutig geregelt.
            </p>
          </div>
        </div>
        <ul className="points bar">
          {points.map(([t, d]) => (
            <li key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ul>
        <div className="grid12 lead-person">
          <div className="lead-person__who">
            <h3>{site.ceo}</h3>
            <p className="lead-person__role">Geschäftsführer</p>
          </div>
          <p>Als Geschäftsführer ist {site.ceo} Ihr direkter Ansprechpartner für neue Bauvorhaben, von der ersten Abstimmung bis zur Übergabe.</p>
        </div>
      </div>
    </section>
  );
}
