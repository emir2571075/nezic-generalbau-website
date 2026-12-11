"use client";

import { images } from "@/content/images";
import { employeeRanges, trades } from "@/content/services";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { ConsentField, FileField, SelectField, SpamTraps, TextAreaField, TextField } from "@/components/forms/fields";
import { FormStatus } from "@/components/forms/FormStatus";
import { useFormSubmit } from "@/components/forms/useFormSubmit";

// ⚠ Vorschlag – vom Unternehmen zu bestätigen
const offers = [
  ["Klare Leistungsbeschreibungen", "Eindeutig definierte Leistungen, Mengen und Schnittstellen, vor Beginn der Arbeiten."],
  ["Feste Ansprechpartner", "Kurze Wege und eine verbindliche Abstimmung mit der Bauleitung."],
  ["Abgestimmte Bauablaufplanung", "Verlässliche Termine und eine Baustelle, die für Ihr Gewerk vorbereitet ist."],
  ["Partnerschaftliche Zusammenarbeit", "Wir setzen auf langfristige Beziehungen statt auf einmalige Aufträge."],
] as const;

export function Partner() {
  const { status, message, errors, ts, onSubmit } = useFormSubmit("nachunternehmer", "Neue Nachunternehmer-Bewerbung über die Website");

  return (
    <section className="section band" id="partner" aria-labelledby="partner-title">
      <div className="container grid12">
        <div className="split__info">
          <h2 id="partner-title">Gemeinsam bauen wir mehr.</h2>
          <p className="lead">
            Wir suchen leistungsfähige Handwerksbetriebe und Bauunternehmen, die Qualität ernst nehmen und Termine halten: als Nachunternehmer oder Kooperationspartner für unsere Bauvorhaben.
          </p>
          <ul className="benefits">
            {offers.map(([t, d]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
          <div className="trades">
            <h3>Gesuchte Gewerke (Auswahl)</h3>
            <ul>
              {trades.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <Photo src={images.partner.src} alt={images.partner.alt} sizes="(min-width: 60rem) 35vw, 100vw" wide />
        </div>

        <div className="split__form">
          <div className="form plate">
            <h3 id="partner-form-title">Bewerbung als Nachunternehmer</h3>
            <p className="form__note">Felder mit * sind Pflichtangaben.</p>
            <form onSubmit={onSubmit} noValidate className="form__grid" aria-labelledby="partner-form-title" aria-describedby="partner-status">
              <SpamTraps ts={ts} />
              <TextField label="Unternehmensname" name="company" required autoComplete="organization" error={errors.company} maxLength={160} />
              <TextField label="Ansprechpartner" name="contact" required autoComplete="name" error={errors.contact} maxLength={120} />
              <TextField label="Gewerk" name="trade" required list="trade-list" placeholder="z. B. Trockenbau" error={errors.trade} maxLength={120} />
              <datalist id="trade-list">
                {trades.map((t) => (
                  <option key={t} value={t} />
                ))}
              </datalist>
              <TextField label="Einsatzgebiet" name="area" required placeholder="z. B. Region, Umkreis" error={errors.area} maxLength={160} />
              <SelectField label="Mitarbeiteranzahl" name="employees" required options={employeeRanges} error={errors.employees} />
              <TextField label="Telefonnummer" name="phone" type="tel" required autoComplete="tel" error={errors.phone} maxLength={40} />
              <TextField label="E-Mail" name="email" type="email" required autoComplete="email" error={errors.email} className="field--wide" maxLength={200} />
              <TextAreaField label="Nachricht" name="message" placeholder="Referenzen, Qualifikationen, Kapazitäten …" error={errors.message} maxLength={5000} />
              <FileField label="Dokumente" name="files" hint="Zum Beispiel Referenzliste oder Zertifikate. PDF, JPG oder PNG, eine Datei bis 8 MB." error={errors.files} />
              <ConsentField error={errors.privacy} />
              <div className="form__actions">
                <Button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Wird gesendet …" : "Bewerbung senden"}
                </Button>
              </div>
              <FormStatus id="partner-status" status={status} message={message} />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
