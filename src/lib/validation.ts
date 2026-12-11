import { z } from "zod";

// Deutsche Standard-Fehlermeldungen
z.config(z.locales.de());
import { employeeRanges, projectTypes, projectVolumes } from "@/content/services";

const text = (min: number, max: number, msg: string) =>
  z.string({ error: msg }).trim().min(min, msg).max(max, `Bitte höchstens ${max} Zeichen.`);
const optionalText = (max: number) => z.string().trim().max(max, `Bitte höchstens ${max} Zeichen.`).optional().default("");

const email = z.string({ error: "Bitte geben Sie eine gültige E-Mail-Adresse an." }).trim().max(200).email("Bitte geben Sie eine gültige E-Mail-Adresse an.");
const phone = z
  .string({ error: "Bitte geben Sie eine gültige Telefonnummer an." })
  .trim()
  .max(40)
  .regex(/^[+()\d\s/-]{6,}$/, "Bitte geben Sie eine gültige Telefonnummer an.");
const consent = z.literal("on", { message: "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu." });

export const projectSchema = z.object({
  name: text(2, 120, "Bitte geben Sie Ihren Namen an."),
  company: optionalText(160),
  email,
  phone: phone.optional().or(z.literal("")).default(""),
  projectType: z.enum(projectTypes, { message: "Bitte wählen Sie die Art des Projekts." }),
  location: text(2, 160, "Bitte geben Sie den Projektstandort an."),
  volume: z.enum(projectVolumes, { message: "Bitte wählen Sie ein geschätztes Volumen." }),
  start: z
    .string()
    .trim()
    .regex(/^(\d{4}-\d{2})?$/, "Bitte wählen Sie Monat und Jahr.")
    .optional()
    .default(""),
  description: text(20, 5000, "Bitte beschreiben Sie Ihr Projekt in einigen Sätzen (mind. 20 Zeichen)."),
  privacy: consent,
});

export const partnerSchema = z.object({
  company: text(2, 160, "Bitte geben Sie den Unternehmensnamen an."),
  contact: text(2, 120, "Bitte geben Sie einen Ansprechpartner an."),
  trade: text(2, 120, "Bitte geben Sie Ihr Gewerk an."),
  area: text(2, 160, "Bitte geben Sie Ihr Einsatzgebiet an."),
  employees: z.enum(employeeRanges, { message: "Bitte wählen Sie die Mitarbeiteranzahl." }),
  phone,
  email,
  message: optionalText(5000),
  privacy: consent,
});

export type FieldErrors = Record<string, string>;

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Datei-Regeln – gemeinsam für Client und Server */
export const FILE_RULES = {
  // Netlify Forms: eine Datei pro Feld, Anfrage insgesamt höchstens 8 MB
  maxFiles: 1,
  maxFileSize: 8 * 1024 * 1024,
  maxTotalSize: 8 * 1024 * 1024,
  extensions: [".pdf", ".jpg", ".jpeg", ".png", ".dwg"],
  accept: ".pdf,.jpg,.jpeg,.png,.dwg,application/pdf,image/jpeg,image/png",
} as const;
