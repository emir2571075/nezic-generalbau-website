"use client";

import { images } from "@/content/images";
import { site, isPlaceholder } from "@/content/site";
import { projectTypes, projectVolumes } from "@/content/services";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { ConsentField, FileField, SelectField, SpamTraps, TextAreaField, TextField } from "@/components/forms/fields";
import { FormStatus } from "@/components/forms/FormStatus";
import { useFormSubmit } from "@/components/forms/useFormSubmit";

function Fact({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{href && !isPlaceholder(value) ? <a href={href} className={label === "Telefon" ? "nowrap" : undefined}>{value}</a> : value}</dd>
    </div>
  );
}

export function Contact() {
  const { status, message, errors, ts, onSubmit } = useFormSubmit("projektanfrage", "Neue Projektanfrage über die Website");

  return (
    <section className="section" id="kontakt" aria-labelledby="contact-title">
      <div className="container grid12">
        <aside className="contact__aside" aria-label="Kontaktdaten">
          <h2 id="contact-title">Erzählen Sie uns von Ihrem Vorhaben.</h2>
          <dl className="facts">
            <Fact label="Ansprechpartner" value={`${site.ceo}, Geschäftsführer`} />
            <Fact label="Telefon" value={site.phone} href={site.phoneHref ? `tel:${site.phoneHref}` : undefined} />
            <Fact label="E-Mail" value={site.email} href={site.emailHref ? `mailto:${site.emailHref}` : undefined} />
            <Fact label="Anschrift" value={`${site.address.street}, ${site.address.zip} ${site.address.city}`} />
          </dl>
          <Photo src={images.contact.src} alt={images.contact.alt} sizes="(min-width: 60rem) 35vw, 100vw" wide />
        </aside>

        <div className="split__form">
          <form onSubmit={onSubmit} noValidate className="form plate" aria-label="Projektanfrage" aria-describedby="project-status">
            <div className="form__grid form__grid--flush">
              <SpamTraps ts={ts} />
              <fieldset>
                <legend>Ihre Kontaktdaten</legend>
                <TextField label="Name" name="name" required autoComplete="name" error={errors.name} maxLength={120} />
                <TextField label="Unternehmen" name="company" autoComplete="organization" error={errors.company} maxLength={160} />
                <TextField label="E-Mail" name="email" type="email" required autoComplete="email" error={errors.email} maxLength={200} />
                <TextField label="Telefon" name="phone" type="tel" autoComplete="tel" error={errors.phone} maxLength={40} />
              </fieldset>
              <fieldset>
                <legend>Ihr Projekt</legend>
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
                />
                <FileField label="Baupläne und Unterlagen" name="files" error={errors.files} />
              </fieldset>
              <ConsentField error={errors.privacy} />
              <div className="form__actions">
                <Button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Wird gesendet …" : "Anfrage senden"}
                </Button>
              </div>
              <FormStatus id="project-status" status={status} message={message} />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
