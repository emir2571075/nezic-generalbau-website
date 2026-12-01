import "server-only";
import type { z } from "zod";
import { NextResponse } from "next/server";
import { checkFiles, clientIp, isSameOrigin, isSpam, rateLimit } from "@/lib/security";
import { flattenErrors, FILE_RULES } from "@/lib/validation";
import { MailNotConfiguredError, sendFormMail } from "@/lib/mail";

type Options<S extends z.ZodTypeAny> = {
  schema: S;
  to: string | undefined;
  subject: (data: z.infer<S>) => string;
  replyTo: (data: z.infer<S>) => string;
  rows: (data: z.infer<S>) => Array<[string, string]>;
};

const json = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Gemeinsame, sichere Verarbeitung beider Formulare */
export async function handleForm<S extends z.ZodTypeAny>(req: Request, opts: Options<S>) {
  if (!isSameOrigin(req)) return json(403, { ok: false, message: "Ungültige Anfrage." });

  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > FILE_RULES.maxTotalSize + 1024 * 1024) {
    return json(413, { ok: false, message: "Die Anfrage ist zu groß. Bitte höchstens 20 MB an Dateien anhängen." });
  }

  if (!rateLimit(clientIp(req))) {
    return json(429, { ok: false, message: "Zu viele Anfragen. Bitte versuchen Sie es in einigen Minuten erneut." });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json(400, { ok: false, message: "Die Anfrage konnte nicht gelesen werden." });
  }

  // Spam still „erfolgreich" beantworten, damit Bots nichts lernen
  if (isSpam(form)) return json(200, { ok: true });

  const values: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string" && !k.startsWith("_") && k !== "website") values[k] = v;

  const parsed = opts.schema.safeParse(values);
  if (!parsed.success) {
    return json(422, { ok: false, message: "Bitte prüfen Sie die markierten Felder.", errors: flattenErrors(parsed.error) });
  }

  const { files, error: fileError } = await checkFiles(form);
  if (fileError) return json(422, { ok: false, message: fileError, errors: { files: fileError } });

  try {
    const data = parsed.data;
    const result = await sendFormMail({
      to: opts.to,
      subject: opts.subject(data),
      replyTo: opts.replyTo(data),
      rows: opts.rows(data),
      attachments: files,
    });
    return json(200, { ok: true, dev: result.dev });
  } catch (err) {
    if (err instanceof MailNotConfiguredError) {
      return json(503, {
        ok: false,
        message: "Der Formularversand ist noch nicht eingerichtet. Bitte kontaktieren Sie uns vorerst telefonisch oder per E-Mail.",
      });
    }
    console.error("[Formular] Versand fehlgeschlagen:", err);
    return json(500, { ok: false, message: "Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut." });
  }
}
