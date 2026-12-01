import { handleForm } from "@/lib/handleForm";
import { projectSchema } from "@/lib/validation";

export const runtime = "nodejs";

/** Projektanfrage von potenziellen Auftraggebern */
export async function POST(req: Request) {
  return handleForm(req, {
    schema: projectSchema,
    to: process.env.MAIL_TO_PROJECTS,
    subject: (d) => `Projektanfrage: ${d.projectType} – ${d.location}`,
    replyTo: (d) => d.email,
    rows: (d) => [
      ["Name", d.name],
      ["Unternehmen", d.company],
      ["E-Mail", d.email],
      ["Telefon", d.phone],
      ["Art des Projekts", d.projectType],
      ["Projektstandort", d.location],
      ["Geschätztes Volumen", d.volume],
      ["Geplanter Baubeginn", d.start],
      ["Projektbeschreibung", d.description],
    ],
  });
}
