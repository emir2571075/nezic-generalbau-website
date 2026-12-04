/**
 * ZENTRALE UNTERNEHMENSDATEN
 * ─────────────────────────────────────────────────────────────
 * Alle Angaben in eckigen Klammern [ … ] sind PLATZHALTER und
 * müssen vor der Veröffentlichung durch echte Daten ersetzt werden.
 * Es wurden bewusst keine Telefonnummern, E-Mail-Adressen,
 * Registernummern o. Ä. erfunden.
 */

/** Firmenname ohne Rechtsform – z. B. "Muster Bau" */
const NAME = "Nezic Generalbauunternehmen";
/** Nach Eintragung ins Handelsregister "i. G." entfernen */
const LEGAL_FORM = "GmbH\u00A0i.\u00A0G.";

export const site = {
  name: NAME,
  legalForm: LEGAL_FORM,
  legalName: `${NAME} ${LEGAL_FORM}`,

  ceo: "Haris Nezic",

  address: {
    street: "Zimmerstraße 21",
    zip: "42105",
    city: "Wuppertal",
    country: "Deutschland",
  },

  phone: "[Telefonnummer]",
  /** Telefonnummer im internationalen Format für den Link, z. B. "+4930123456" */
  phoneHref: "",
  email: "[E-Mail-Adresse]",
  emailHref: "",

  register: {
    court: "[Registergericht]",
    number: "[HRB-Nummer – nach Eintragung]",
  },
  vatId: "[USt-IdNr.]",

  /** Kurzbeschreibung für Suchmaschinen */
  description:
    "Generalunternehmer für Hochbau, Gewerbebau, Sanierung und Innenausbau. Koordination und Realisierung anspruchsvoller Bauvorhaben – ein Ansprechpartner, klare Verantwortung.",
} as const;

export const nav = [
  { label: "Startseite", href: "/#start" },
  { label: "Unternehmen", href: "/#unternehmen" },
  { label: "Leistungen", href: "/#leistungen" },
  { label: "Projektablauf", href: "/#projektablauf" },
  { label: "Partner werden", href: "/#partner" },
  { label: "Kontakt", href: "/#kontakt" },
] as const;

/** Hilfsfunktion: erkennt Platzhalter wie "[Telefonnummer]" */
export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());
