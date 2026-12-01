import "server-only";
import { FILE_RULES } from "@/lib/validation";

/* ───────── Rate-Limit (pro IP, im Speicher) ─────────
 * Für den Betrieb auf einem einzelnen Server ausreichend.
 * Bei mehreren Instanzen (z. B. Serverless) durch Redis o. Ä. ersetzen. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;

export function rateLimit(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_REQUESTS) {
    hits.set(ip, list);
    return false;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return true;
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}

/* ───────── Spam-Schutz ─────────
 * 1. Honeypot-Feld „website" muss leer sein (für Menschen unsichtbar)
 * 2. Zeitfalle: Formular frühestens 3 s nach Laden absendbar
 * 3. Grobe Inhaltsprüfung auf Link-Spam */
export function isSpam(form: FormData): boolean {
  const honeypot = String(form.get("website") ?? "");
  if (honeypot.length > 0) return true;

  const ts = Number(form.get("_ts") ?? 0);
  const age = Date.now() - ts;
  if (!ts || age < 3000 || age > 1000 * 60 * 60 * 24) return true;

  const allText = [...form.values()].filter((v): v is string => typeof v === "string").join(" ");
  const links = allText.match(/https?:\/\//gi)?.length ?? 0;
  if (links > 3) return true;

  return false;
}

/* ───────── Same-Origin-Prüfung (Schutz vor fremden Formularen) ───────── */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/* ───────── Datei-Prüfung ─────────
 * Prüft Anzahl, Größe, Endung UND den tatsächlichen Dateiinhalt
 * („Magic Bytes"), damit keine getarnten Dateien durchkommen.
 * Dateien werden NICHT auf dem Server gespeichert, sondern nur
 * als E-Mail-Anhang weitergeleitet. */
export type CheckedFile = { filename: string; content: Buffer; contentType: string };

const signatures: Array<{ ext: string[]; type: string; test: (b: Buffer) => boolean }> = [
  { ext: [".pdf"], type: "application/pdf", test: (b) => b.subarray(0, 5).toString("latin1") === "%PDF-" },
  { ext: [".png"], type: "image/png", test: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  { ext: [".jpg", ".jpeg"], type: "image/jpeg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { ext: [".dwg"], type: "application/acad", test: (b) => b.subarray(0, 4).toString("latin1") === "AC10" },
];

export async function checkFiles(form: FormData, field = "files"): Promise<{ files: CheckedFile[]; error?: string }> {
  const raw = form.getAll(field).filter((f): f is File => typeof f === "object" && f !== null && "arrayBuffer" in f && (f as File).size > 0);
  if (raw.length === 0) return { files: [] };
  if (raw.length > FILE_RULES.maxFiles) return { files: [], error: `Bitte höchstens ${FILE_RULES.maxFiles} Dateien hochladen.` };

  let total = 0;
  const out: CheckedFile[] = [];
  for (const f of raw) {
    if (f.size > FILE_RULES.maxFileSize) return { files: [], error: `„${f.name}" ist größer als 10 MB.` };
    total += f.size;
    if (total > FILE_RULES.maxTotalSize) return { files: [], error: "Die Dateien sind zusammen größer als 20 MB." };

    const name = sanitizeFilename(f.name);
    const ext = name.slice(name.lastIndexOf(".")).toLowerCase();
    const buf = Buffer.from(await f.arrayBuffer());
    const sig = signatures.find((s) => s.ext.includes(ext));
    if (!sig || !sig.test(buf)) {
      return { files: [], error: `„${f.name}" hat kein erlaubtes Format (PDF, JPG, PNG, DWG).` };
    }
    out.push({ filename: name, content: buf, contentType: sig.type });
  }
  return { files: out };
}

function sanitizeFilename(name: string) {
  const base = name.normalize("NFKD").replace(/[^\w.\- ]+/g, "").replace(/\s+/g, "_").replace(/^\.+/, "");
  return (base || "datei").slice(0, 120);
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
