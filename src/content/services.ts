/**
 * LEISTUNGEN
 * ─────────────────────────────────────────────────────────────
 * ⚠ VORSCHLAG – vor Veröffentlichung durch das Unternehmen bestätigen.
 * Leistungen, die nicht angeboten werden, einfach aus der Liste löschen.
 */

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=2000`;

export type Service = {
  no: string;
  title: string;
  lead: string;
  points: [string, string, string];
  image: { src: string; alt: string };
};

export const services: Service[] = [
  {
    no: "01",
    title: "General\u00ADunternehmung",
    lead: "Die schlüsselfertige Ausführung Ihres Bauvorhabens aus einer Hand, mit einem Vertrag, einem Ansprechpartner und klarer Gesamtverantwortung.",
    points: ["Schlüsselfertige Ausführung", "Ein Vertragspartner für alle Gewerke", "Verantwortung für Termine, Kosten und Qualität"],
    image: { src: u("1527335988388-b40ee248d80c"), alt: "Stahlskelettbau mit Turmdrehkran" },
  },
  {
    no: "02",
    title: "Bau\u00ADprojekt\u00ADmanagement",
    lead: "Strukturierte Steuerung von Bauprojekten: Wir übersetzen Ziele in belastbare Abläufe und behalten Termine, Budget und Entscheidungen im Blick.",
    points: ["Termin- und Ablaufplanung", "Kosten- und Nachtragsmanagement", "Entscheidungsvorlagen und Reporting"],
    image: { src: u("1503387762-592deb58ef4e"), alt: "Arbeit an einer Bauzeichnung mit Bleistift und Lineal" },
  },
  {
    no: "03",
    title: "Hochbau",
    lead: "Ausführung von Hochbauprojekten vom Rohbau bis zur Fertigstellung: koordiniert, termingerecht und nach den anerkannten Regeln der Technik.",
    points: ["Rohbau in Beton und Mauerwerk", "Tragwerk und Gebäudehülle", "Koordination aller Ausbaugewerke"],
    image: { src: u("1535732759880-bbd5c7265e3f"), alt: "Turmdrehkran in Untersicht" },
  },
  {
    no: "04",
    title: "Gewerbebau",
    lead: "Büro-, Handels-, Produktions- und Logistikflächen, konsequent ausgerichtet auf Nutzung, Wirtschaftlichkeit und Termin.",
    points: ["Büro- und Verwaltungsgebäude", "Handel, Produktion und Logistik", "Nutzerspezifischer Ausbau"],
    image: { src: u("1546414701-81cc6963c67f"), alt: "Gewerbegebäude aus Beton" },
  },
  {
    no: "05",
    title: "Sanierung und Modernisierung",
    lead: "Bestandsgebäude technisch, energetisch und funktional auf den aktuellen Stand bringen, auf Wunsch auch im laufenden Betrieb.",
    points: ["Energetische Sanierung", "Umbau im Bestand", "Bauen im laufenden Betrieb"],
    image: { src: u("1565626424178-c699f6601afd"), alt: "Betonstruktur in Schwarz-Weiß" },
  },
  {
    no: "06",
    title: "Innenausbau",
    lead: "Hochwertiger Ausbau von Büro-, Gewerbe- und Wohnflächen mit präzise aufeinander abgestimmten Ausbaugewerken.",
    points: ["Trockenbau und Akustik", "Böden, Oberflächen und Türen", "Mieterausbau"],
    image: { src: u("1497366754035-f200968a6e72"), alt: "Büroflur mit Glastrennwänden" },
  },
  {
    no: "07",
    title: "Nachunternehmer­management",
    lead: "Auswahl, Beauftragung und Steuerung qualifizierter Fachunternehmen, mit klaren Leistungsbeschreibungen und verbindlichen Absprachen.",
    points: ["Präqualifikation und Auswahl", "Vergabe und Vertragsgestaltung", "Leistungs- und Abrechnungskontrolle"],
    image: { src: u("1662120399978-738d233edbec"), alt: "Handwerker auf einer Baustelle" },
  },
  {
    no: "08",
    title: "Bau\u00ADkoordination",
    lead: "Wir takten die Gewerke, lösen Schnittstellen und sorgen dafür, dass auf der Baustelle zur richtigen Zeit das Richtige passiert.",
    points: ["Bauablauf- und Logistikplanung", "Schnittstellenkoordination", "Baubesprechungen und Protokolle"],
    image: { src: u("1509024368907-57294758cfc5"), alt: "Graue Stahlkonstruktion" },
  },
  {
    no: "09",
    title: "Qualitäts- und Termin\u00ADkontrolle",
    lead: "Laufende Kontrolle von Ausführungsqualität und Terminen: dokumentiert, nachvollziehbar und mit frühzeitigem Gegensteuern.",
    points: ["Qualitätsprüfung je Bauabschnitt", "Soll-Ist-Terminabgleich", "Mängelmanagement und Dokumentation"],
    image: { src: u("1621831337122-428c07cda1bf"), alt: "Stahlrahmen vor hellem Himmel" },
  },
  {
    no: "10",
    title: "Brand\u00ADschutz",
    lead: "Umsetzung der baulichen Brandschutzmaßnahmen nach dem genehmigten Brandschutzkonzept, abgestimmt mit Fachplanern, Prüfsachverständigen und Behörden.",
    points: ["Baulicher Brandschutz nach Brandschutzkonzept", "Brandschutztüren, Abschottungen und Brandschutzverkleidungen", "Abstimmung mit Brandschutzplanern und Prüfsachverständigen"],
    image: { src: u("1621831337122-428c07cda1bf"), alt: "Stahlrahmen vor hellem Himmel" },
  },
];

export const process = [
  {
    no: "01",
    title: "Projektanfrage",
    text: "Sie schildern uns Ihr Vorhaben: über das Anfrageformular, telefonisch oder persönlich. Wir melden uns zeitnah für ein erstes Gespräch.",
  },
  {
    no: "02",
    title: "Analyse und Abstimmung",
    text: "Wir prüfen Unterlagen, Rahmenbedingungen und Ziele und stimmen mit Ihnen Umfang, Qualitäten und Termine ab.",
  },
  {
    no: "03",
    title: "Kalkulation und Angebot",
    text: "Auf Basis der abgestimmten Grundlagen erhalten Sie ein transparentes, nachvollziehbar gegliedertes Angebot.",
  },
  {
    no: "04",
    title: "Planung und Koordination",
    text: "Wir erstellen den Bauablauf, vergeben die Leistungen an qualifizierte Fachunternehmen und bereiten die Baustelle vor.",
  },
  {
    no: "05",
    title: "Bauausführung",
    text: "Wir steuern die Ausführung vor Ort, koordinieren alle Gewerke und berichten regelmäßig über Stand, Termine und Kosten.",
  },
  {
    no: "06",
    title: "Qualitätskontrolle und Übergabe",
    text: "Nach abschließender Qualitätsprüfung übergeben wir Ihnen das fertige Bauwerk mit vollständiger Dokumentation.",
  },
] as const;

export const trades = [
  "Rohbau",
  "Erd- und Tiefbau",
  "Stahlbau",
  "Dach und Abdichtung",
  "Fassade",
  "Fenster und Türen",
  "Trockenbau",
  "Estrich",
  "Maler und Lackierer",
  "Bodenbeläge",
  "Fliesen",
  "Elektrotechnik",
  "Heizung, Lüftung, Sanitär",
  "Metallbau",
  "Tischlerei",
  "Gerüstbau",
  "Brandschutz",
] as const;

export const projectTypes = [
  "Gewerbebau",
  "Büro- und Verwaltungsbau",
  "Industrie- und Logistikbau",
  "Wohnungsbau",
  "Öffentlicher Bau",
  "Sanierung / Modernisierung",
  "Innenausbau",
  "Sonstiges",
] as const;

export const projectVolumes = [
  "bis 500.000 €",
  "500.000 – 2 Mio. €",
  "2 – 5 Mio. €",
  "5 – 10 Mio. €",
  "über 10 Mio. €",
  "noch offen",
] as const;

export const employeeRanges = ["1 – 5", "6 – 20", "21 – 50", "51 – 100", "über 100"] as const;
