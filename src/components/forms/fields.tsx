"use client";

import Link from "next/link";
import { useId, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { Paperclip, X } from "lucide-react";
import { FILE_RULES } from "@/lib/validation";
import { cn } from "@/lib/cn";

type Base = { label: string; name: string; error?: string; required?: boolean; hint?: string; className?: string };

function Wrapper({ id, label, required, error, hint, children, className }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className="label flex items-center gap-1 opacity-70">
        {label}
        {required ? <span className="text-signal" aria-hidden>*</span> : <span className="normal-case tracking-normal opacity-60">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-2 text-xs opacity-55">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-signal">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) =>
  [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;

export function TextField({ label, name, error, required, hint, className, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} name={name} required={required} error={error} hint={hint} className={className}>
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className="field-input"
        {...rest}
      />
    </Wrapper>
  );
}

export function SelectField({
  label,
  name,
  error,
  required,
  hint,
  className,
  options,
  ...rest
}: Base & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[] }) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} name={name} required={required} error={error} hint={hint} className={className}>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className="field-input"
        {...rest}
      >
        <option value="" disabled>
          Bitte wählen
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrapper>
  );
}

export function TextAreaField({ label, name, error, required, hint, className, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} name={name} required={required} error={error} hint={hint} className={className}>
      <textarea
        id={id}
        name={name}
        required={required}
        rows={5}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className="field-input"
        {...rest}
      />
    </Wrapper>
  );
}

const fmtSize = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

/** Datei-Upload mit Vorab-Prüfung im Browser (endgültige Prüfung auf dem Server) */
export function FileField({ label, name = "files", error, hint, tone = "light" }: Omit<Base, "required"> & { tone?: "light" | "dark" }) {
  const id = useId();
  const [files, setFiles] = useState<File[]>([]);
  const [localError, setLocalError] = useState<string>();

  const sync = (input: HTMLInputElement, list: File[]) => {
    const dt = new DataTransfer();
    list.forEach((f) => dt.items.add(f));
    input.files = dt.files;
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = Array.from(e.target.files ?? []);
    let err: string | undefined;
    if (list.length > FILE_RULES.maxFiles) err = `Bitte höchstens ${FILE_RULES.maxFiles} Dateien auswählen.`;
    const bad = list.find((f) => !FILE_RULES.extensions.some((x) => f.name.toLowerCase().endsWith(x)));
    if (bad) err = `„${bad.name}" hat kein erlaubtes Format.`;
    const big = list.find((f) => f.size > FILE_RULES.maxFileSize);
    if (big) err = `„${big.name}" ist größer als 10 MB.`;
    if (list.reduce((s, f) => s + f.size, 0) > FILE_RULES.maxTotalSize) err = "Die Dateien sind zusammen größer als 20 MB.";
    setLocalError(err);
    if (err) {
      e.target.value = "";
      setFiles([]);
      return;
    }
    setFiles(list);
  };

  const remove = (i: number) => {
    const input = document.getElementById(id) as HTMLInputElement | null;
    const next = files.filter((_, idx) => idx !== i);
    setFiles(next);
    if (input) sync(input, next);
  };

  const shownError = localError ?? error;

  return (
    <div>
      <span className="label flex items-center gap-1 opacity-70">
        {label} <span className="normal-case tracking-normal opacity-60">(optional)</span>
      </span>
      <label
        htmlFor={id}
        className={cn(
          "group mt-3 flex cursor-pointer items-center gap-4 border border-dashed px-5 py-5 transition-colors duration-300 focus-within:border-signal hover:border-signal",
          tone === "dark" ? "border-paper/30" : "border-ink/30"
        )}
      >
        <Paperclip aria-hidden className="h-5 w-5 shrink-0 text-signal" strokeWidth={1.5} />
        <span className="text-[0.95rem]">
          <span className="link-line">Dateien auswählen</span>
          <span className="block text-xs opacity-55">{hint ?? "PDF, JPG, PNG oder DWG · max. 3 Dateien · je 10 MB"}</span>
        </span>
        <input
          id={id}
          name={name}
          type="file"
          multiple
          accept={FILE_RULES.accept}
          onChange={onChange}
          className="sr-only"
          aria-invalid={shownError ? true : undefined}
          aria-describedby={shownError ? `${id}-error` : undefined}
        />
      </label>
      {files.length > 0 && (
        <ul className="mt-3 space-y-1 text-sm">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 border-b border-current/10 py-2">
              <span className="truncate">{f.name}</span>
              <span className="flex shrink-0 items-center gap-3 opacity-60">
                {fmtSize(f.size)}
                <button type="button" onClick={() => remove(i)} aria-label={`${f.name} entfernen`} className="hover:text-signal">
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {shownError && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-signal">
          {shownError}
        </p>
      )}
    </div>
  );
}

export function ConsentField({ error, tone = "light" }: { error?: string; tone?: "light" | "dark" }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-start gap-4">
        <input
          id={id}
          name="privacy"
          type="checkbox"
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "check mt-0.5 h-5 w-5 shrink-0 cursor-pointer appearance-none border bg-transparent transition-colors",
            tone === "dark" ? "border-paper/40" : "border-ink/40"
          )}
        />
        <label htmlFor={id} className="text-sm leading-relaxed opacity-75">
          Ich bin damit einverstanden, dass meine Angaben und Dateien zur Bearbeitung meiner Anfrage verarbeitet werden. Weitere Informationen
          in der{" "}
          <Link href="/datenschutz" className="underline underline-offset-4 hover:text-signal">
            Datenschutzerklärung
          </Link>
          . <span className="text-signal" aria-hidden>*</span>
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-signal">
          {error}
        </p>
      )}
    </div>
  );
}

/** Unsichtbare Spam-Fallen: Honeypot + Zeitstempel */
export function SpamTraps({ ts }: { ts: number }) {
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website (bitte leer lassen)
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input type="hidden" name="_ts" value={ts} />
    </>
  );
}
