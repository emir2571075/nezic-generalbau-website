import "server-only";
import nodemailer from "nodemailer";
import type { CheckedFile } from "@/lib/security";
import { escapeHtml } from "@/lib/security";

/**
 * ⚠ BENÖTIGT ZUGANGSDATEN: E-Mail-Versand über SMTP.
 * Die Werte werden in der Datei .env.local (bzw. beim Hoster) hinterlegt –
 * siehe .env.example und README.
 */
export function isMailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.MAIL_FROM);
}

type Row = [label: string, value: string];

export async function sendFormMail(opts: {
  to: string | undefined;
  subject: string;
  replyTo: string;
  rows: Row[];
  attachments: CheckedFile[];
}) {
  const textBody = opts.rows.map(([k, v]) => `${k}:\n${v || "–"}\n`).join("\n");
  const htmlBody = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#17181a">
      <h2 style="font-size:18px;margin:0 0 16px">${escapeHtml(opts.subject)}</h2>
      <table cellpadding="8" style="border-collapse:collapse;width:100%;max-width:640px">
        ${opts.rows
          .map(
            ([k, v]) =>
              `<tr><td style="border-bottom:1px solid #ddd;color:#666;vertical-align:top;width:180px">${escapeHtml(k)}</td><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v || "–")}</td></tr>`
          )
          .join("")}
      </table>
    </div>`;

  if (!isMailConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      // Entwicklungsmodus: statt Versand in der Konsole ausgeben
      console.info(`\n[Formular – Entwicklungsmodus, kein Versand]\n${opts.subject}\n${textBody}\nAnhänge: ${opts.attachments.map((a) => a.filename).join(", ") || "keine"}\n`);
      return { delivered: false as const, dev: true as const };
    }
    throw new MailNotConfiguredError();
  }
  if (!opts.to) throw new MailNotConfiguredError();

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: opts.to,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: textBody,
    html: htmlBody,
    attachments: opts.attachments.map((a) => ({ filename: a.filename, content: a.content, contentType: a.contentType })),
  });
  return { delivered: true as const, dev: false as const };
}

export class MailNotConfiguredError extends Error {
  constructor() {
    super("Mail transport not configured");
  }
}
