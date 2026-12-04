/** Öffentliche Adresse der Website. Kann über die Umgebungsvariable SITE_URL überschrieben werden. */
export const SITE_URL = (process.env.SITE_URL || "https://nezicgenaralbauunternehmen.de").replace(/\/$/, "");
