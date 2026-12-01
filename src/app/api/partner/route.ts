import { handleForm } from "@/lib/handleForm";
import { partnerSchema } from "@/lib/validation";

export const runtime = "nodejs";

/** Bewerbung als Nachunternehmer / Kooperationspartner */
export async function POST(req: Request) {
  return handleForm(req, {
    schema: partnerSchema,
    to: process.env.MAIL_TO_PARTNERS ?? process.env.MAIL_TO_PROJECTS,
    subject: (d) => `Nachunternehmer-Bewerbung: ${d.company} (${d.trade})`,
    replyTo: (d) => d.email,
    rows: (d) => [
      ["Unternehmen", d.company],
      ["Ansprechpartner", d.contact],
      ["Gewerk", d.trade],
      ["Einsatzgebiet", d.area],
      ["Mitarbeiteranzahl", d.employees],
      ["Telefon", d.phone],
      ["E-Mail", d.email],
      ["Nachricht", d.message],
    ],
  });
}
