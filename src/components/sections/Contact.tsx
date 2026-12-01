"use client";

import { useRef } from "react";
import { images } from "@/content/images";
import { site, isPlaceholder } from "@/content/site";
import { projectTypes, projectVolumes } from "@/content/services";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/ui/RevealText";
import { RevealImage } from "@/components/ui/RevealImage";
import { GridLines } from "@/components/ui/GridLines";
import { Button } from "@/components/ui/Button";
import { ConsentField, FileField, SelectField, SpamTraps, TextAreaField, TextField } from "@/components/forms/fields";
import { FormStatus } from "@/components/forms/FormStatus";
import { useFormSubmit } from "@/components/forms/useFormSubmit";
import { useReveal } from "@/lib/useReveal";

function ContactLine({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="relative py-5">
      <span data-draw aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-ink/15" />
      <dt className="label text-ink/50">{label}</dt>
      <dd className="mt-2 text-lg">
        {href && !isPlaceholder(value) ? (
          <a href={href} className="link-line">{value}</a>
        ) : (
          <span className={isPlaceholder(value) ? "text-ink/45" : undefined}>{value}</span>
        )}
      </dd>
    </div>
  );
}

export function Contact() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const { status, message, errors, ts, onSubmit } = useFormSubmit("/api/anfrage");

  return (
    <section id="kontakt" ref={root} aria-labelledby="contact-title" className="relative overflow-hidden bg-paper py-24 md:py-40">
      <GridLines columns={4} />
      <div className="relative mx-auto max-w-[110rem] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3 md:pt-4">
            <SectionLabel no="05">Projekt anfragen</SectionLabel>
          </div>
          <RevealText id="contact-title" className="display text-[clamp(2.25rem,7vw,7.5rem)] md:col-span-9">
            Erzählen Sie uns von <span className="text-concrete">Ihrem Vorhaben.</span>
          </RevealText>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-16 md:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* Formular */}
          <div className="lg:col-span-7">
            <form onSubmit={onSubmit} noValidate className="relative grid grid-cols-1 gap-x-10 gap-y-9 md:grid-cols-2" aria-describedby="project-status">
              <SpamTraps ts={ts} />

              <fieldset className="contents">
                <legend className="label col-span-full flex items-center gap-3 text-ink/80 md:col-span-2">
                  <span className="text-signal">A</span> Ihre Kontaktdaten
                </legend>
                <TextField label="Name" name="name" required autoComplete="name" error={errors.name} maxLength={120} />
                <TextField label="Unternehmen" name="company" autoComplete="organization" error={errors.company} maxLength={160} />
                <TextField label="E-Mail" name="email" type="email" required autoComplete="email" error={errors.email} maxLength={200} />
                <TextField label="Telefon" name="phone" type="tel" autoComplete="tel" error={errors.phone} maxLength={40} />
              </fieldset>

              <fieldset className="contents">
                <legend className="label col-span-full mt-6 flex items-center gap-3 text-ink/80 md:col-span-2">
                  <span className="text-signal">B</span> Ihr Projekt
                </legend>
                <SelectField label="Art des Bauprojekts" name="projectType" required options={projectTypes} error={errors.projectType} />
                <TextField label="Projektstandort" name="location" required placeholder="Ort oder Region" error={errors.location} maxLength={160} />
                <SelectField label="Geschätztes Projektvolumen" name="volume" required options={projectVolumes} error={errors.volume} />
                <TextField label="Geplanter Baubeginn" name="start" type="month" error={errors.start} />
                <TextAreaField
                  label="Projektbeschreibung"
                  name="description"
                  required
                  minLength={20}
                  maxLength={5000}
                  placeholder="Nutzung, Größe, Planungsstand, besondere Anforderungen …"
                  error={errors.description}
                  className="md:col-span-2"
                />
                <div className="md:col-span-2">
                  <FileField label="Baupläne & Unterlagen" name="files" error={errors.files} />
                </div>
              </fieldset>

              <div className="md:col-span-2">
                <ConsentField error={errors.privacy} />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" variant="primary" disabled={status === "sending"}>
                  {status === "sending" ? "Wird gesendet …" : "Anfrage senden"}
                </Button>
              </div>
              <FormStatus id="project-status" status={status} message={message} className="md:col-span-2" />
            </form>
          </div>

          {/* Kontakt */}
          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Kontaktdaten">
            <div className="lg:sticky lg:top-32">
              <RevealImage src={images.contact.src} alt={images.contact.alt} className="aspect-[4/3] w-full" sizes="(min-width:1024px) 30vw, 100vw" />
              <dl className="mt-10">
                <ContactLine label="Ansprechpartner" value={`${site.ceo}, Geschäftsführer`} />
                <ContactLine label="Telefon" value={site.phone} href={site.phoneHref ? `tel:${site.phoneHref}` : undefined} />
                <ContactLine label="E-Mail" value={site.email} href={site.emailHref ? `mailto:${site.emailHref}` : undefined} />
                <ContactLine label="Anschrift" value={`${site.address.street}, ${site.address.zip} ${site.address.city}`} />
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
