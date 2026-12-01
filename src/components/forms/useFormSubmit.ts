"use client";

import { useEffect, useState } from "react";
import type { FieldErrors } from "@/lib/validation";

type Status = "idle" | "sending" | "success" | "error";

/**
 * Sendet ein Formular per fetch an die API-Route und verwaltet Status & Fehler.
 * Im Vorschau-Modus (NEXT_PUBLIC_PREVIEW=1) wird nichts versendet.
 */
export function useFormSubmit(endpoint: string) {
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

    try {
      const res = await fetch(endpoint, { method: "POST", body: new FormData(form) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors };
      if (res.ok && data.ok) {
        setStatus("success");
        setMessage("Vielen Dank. Ihre Nachricht ist bei uns eingegangen – wir melden uns zeitnah bei Ihnen.");
        form.reset();
        setTs(Date.now());
      } else {
        setStatus("error");
        setErrors(data.errors ?? {});
        setMessage(data.message ?? "Beim Senden ist ein Fehler aufgetreten.");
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
