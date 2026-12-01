"use client";

import { useRef } from "react";
import { images } from "@/content/images";
import { employeeRanges, trades } from "@/content/services";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/ui/RevealText";
import { RevealImage } from "@/components/ui/RevealImage";
import { Button } from "@/components/ui/Button";
import { ConsentField, FileField, SelectField, SpamTraps, TextAreaField, TextField } from "@/components/forms/fields";
import { FormStatus } from "@/components/forms/FormStatus";
import { useFormSubmit } from "@/components/forms/useFormSubmit";
import { useReveal } from "@/lib/useReveal";

// ⚠ Vorschlag – vom Unternehmen zu bestätigen
const offers = [
  ["Klare Leistungsbeschreibungen", "Eindeutig definierte Leistungen, Mengen und Schnittstellen – vor Beginn der Arbeiten."],
  ["Feste Ansprechpartner", "Kurze Wege und eine verbindliche Abstimmung mit der Bauleitung."],
  ["Abgestimmte Bauablaufplanung", "Verlässliche Termine und eine Baustelle, die für Ihr Gewerk vorbereitet ist."],
  ["Partnerschaftliche Zusammenarbeit", "Wir setzen auf langfristige Beziehungen statt auf einmalige Aufträge."],
] as const;

export function Partner() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const { status, message, errors, ts, onSubmit } = useFormSubmit("/api/partner");

  return (
    <section id="partner" ref={root} aria-labelledby="partner-title" className="relative overflow-hidden bg-ink py-24 text-paper [--picker-filter:invert(1)] md:py-40">
      <div className="relative mx-auto max-w-[110rem] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3 md:pt-4">
            <SectionLabel no="04">Partner werden</SectionLabel>
          </div>
          <RevealText id="partner-title" className="display text-[clamp(2.25rem,7vw,7.5rem)] md:col-span-9">
            Gemeinsam bauen <span className="text-signal">wir mehr.</span>
          </RevealText>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-16 md:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* Linke Spalte */}
          <div className="lg:col-span-5">
            <p data-fade className="lead text-paper/80">
              Wir suchen leistungsfähige Handwerksbetriebe und Bauunternehmen, die Qualität ernst nehmen und Termine halten – als Nachunternehmer
              oder Kooperationspartner für unsere Bauvorhaben.
            </p>

            <dl className="mt-12">
              {offers.map(([t, d], i) => (
                <div key={t} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 py-6">
                  <span data-draw aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-paper/15" />
                  <span data-fade className="label pt-1 text-signal">0{i + 1}</span>
                  <div data-fade>
                    <dt className="text-lg font-[600]">{t}</dt>
                    <dd className="mt-1 leading-relaxed text-paper/60">{d}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div data-fade className="mt-12">
              <h3 className="label text-paper/50">Gesuchte Gewerke (Auswahl)</h3>
              <p className="mt-4 leading-[1.9] text-paper/75">
                {trades.map((t, i) => (
                  <span key={t}>
                    {t}
                    {i < trades.length - 1 && <span className="mx-2 text-signal" aria-hidden>/</span>}
                  </span>
                ))}
              </p>
            </div>

            <RevealImage src={images.partner.src} alt={images.partner.alt} className="mt-14 hidden aspect-[16/10] w-full lg:block" sizes="40vw" />
          </div>

          {/* Formular */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="relative border border-paper/15 p-6 md:p-10" data-fade>
              <span aria-hidden className="absolute -left-px -top-px h-6 w-6 border-l-2 border-t-2 border-signal" />
              <h3 className="text-2xl font-[620] tracking-[-0.02em]">Bewerbung als Nachunternehmer</h3>
              <p className="mt-2 text-sm text-paper/55">Felder mit * sind Pflichtangaben.</p>

              <form onSubmit={onSubmit} noValidate className="relative mt-10 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2" aria-describedby="partner-status">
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
                <TextField label="E-Mail" name="email" type="email" required autoComplete="email" error={errors.email} className="md:col-span-2" maxLength={200} />
                <TextAreaField label="Nachricht" name="message" placeholder="Referenzen, Qualifikationen, Kapazitäten …" error={errors.message} className="md:col-span-2" maxLength={5000} />
                <div className="md:col-span-2">
                  <FileField label="Dokumente" name="files" tone="dark" hint="z. B. Referenzliste, Zertifikate · PDF, JPG, PNG · max. 3 Dateien" error={errors.files} />
                </div>
                <div className="md:col-span-2">
                  <ConsentField tone="dark" error={errors.privacy} />
                </div>
                <div className="flex flex-col gap-6 md:col-span-2 md:flex-row md:items-center md:justify-between">
                  <Button type="submit" variant="light" disabled={status === "sending"}>
                    {status === "sending" ? "Wird gesendet …" : "Bewerbung senden"}
                  </Button>
                </div>
                <FormStatus id="partner-status" status={status} message={message} className="md:col-span-2" />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
