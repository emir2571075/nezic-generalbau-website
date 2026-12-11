"use client";

import { useEffect, useState } from "react";
import type { FieldErrors } from "@/lib/validation";

type Status = "idle" | "sending" | "success" | "error";

/** Statische Formular-Vorlage für Netlify Forms (public/__forms.html) */
const NETLIFY_FORMS_PATH = "/__forms.html";

/**
 * Sendet ein Formular an Netlify Forms und verwaltet Status & Fehler.
 * Netlify speichert die Anfrage und schickt eine Benachrichtigung per E-Mail
 * (Einstellung im Netlify-Dashboard unter „Forms“ → „Notifications“).
 * Im Vorschau-Modus (NEXT_PUBLIC_PREVIEW=1) wird nichts versendet.
 */
export function useFormSubmit(formName: string, subject: string) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [ts, setTs] = useState(0);

  useEffect(() => setTs(Date.now()), []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setErrors({});
    setMessage("");

    if (!form.checkValidity()) {
      // Browser-Validierung: erstes ungültiges Feld anzeigen
      const errs: FieldErrors = {};
      Array.from(form.elements).forEach((el) => {
        const input = el as HTMLInputElement;
        if (input.name && !input.validity.valid) errs[input.name] = germanMessage(input);
      });
      setErrors(errs);
      setStatus("error");
      setMessage("Bitte prüfen Sie die markierten Felder.");
      form.querySelector<HTMLElement>("input:invalid, select:invalid, textarea:invalid")?.focus();
      return;
    }

    setStatus("sending");

    if (process.env.NEXT_PUBLIC_PREVIEW === "1") {
      await new Promise((r) => setTimeout(r, 900));
      setStatus("success");
      setMessage("Vorschau-Modus: In der fertigen Website wird Ihre Nachricht jetzt per E-Mail übermittelt.");
      form.reset();
      return;
    }

    const success = () => {
      setStatus("success");
      setMessage("Vielen Dank. Ihre Nachricht ist bei uns eingegangen, wir melden uns zeitnah bei Ihnen.");
      form.reset();
      setTs(Date.now());
    };

    // Zeitfalle: Bots schicken Formulare in unter 3 Sekunden ab – still „erfolgreich“ beenden
    if (ts && Date.now() - ts < 3000) {
      success();
      return;
    }

    const data = new FormData(form);
    data.set("form-name", formName);
    data.set("subject", subject);

    try {
      // Kein Content-Type setzen: der Browser schickt multipart/form-data (nötig für Datei-Uploads)
      const res = await fetch(NETLIFY_FORMS_PATH, { method: "POST", body: data });
      if (res.ok) {
        success();
      } else {
        setStatus("error");
        setMessage(
          res.status === 413
            ? "Die Datei ist zu groß. Bitte höchstens 8 MB anhängen oder die Unterlagen per E-Mail schicken."
            : "Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch."
        );
      }
    } catch {
      setStatus("error");
      setMessage("Keine Verbindung. Bitte prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.");
    }
  };

  return { status, message, errors, ts, onSubmit };
}

/** Einheitliche deutsche Meldungen – unabhängig von der Browsersprache */
function germanMessage(el: HTMLInputElement): string {
  const v = el.validity;
  if (el.type === "checkbox" && v.valueMissing) return "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.";
  if (v.valueMissing) return el.tagName === "SELECT" ? "Bitte wählen Sie eine Option." : "Bitte füllen Sie dieses Feld aus.";
  if (v.typeMismatch && el.type === "email") return "Bitte geben Sie eine gültige E-Mail-Adresse an.";
  if (v.tooShort) return `Bitte geben Sie mindestens ${el.minLength} Zeichen ein.`;
  if (v.tooLong) return `Bitte höchstens ${el.maxLength} Zeichen.`;
  return "Bitte prüfen Sie dieses Feld.";
}
