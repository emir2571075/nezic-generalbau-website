"use client";

import Link from "next/link";
import { useId, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { FILE_RULES } from "@/lib/validation";
import { cn } from "@/lib/cn";

type Base = { label: string; name: string; error?: string; required?: boolean; hint?: string; className?: string };

function Wrapper({ id, label, required, error, hint, children, className }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={cn("field", className)}>
      <label htmlFor={id}>
        {label}
        {required ? " *" : <span className="opt"> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <span id={`${id}-hint`} className="field__help">
          {hint}
        </span>
      )}
      {error && (
        <span id={`${id}-error`} role="alert" className="field__error">
          {error}
        </span>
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
      <input id={id} name={name} required={required} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, error, hint)} className="input" {...rest} />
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
      <select id={id} name={name} required={required} defaultValue="" aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, error, hint)} className="input" {...rest}>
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
    <Wrapper id={id} label={label} name={name} required={required} error={error} hint={hint} className={cn("field--wide", className)}>
      <textarea id={id} name={name} required={required} rows={5} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, error, hint)} className="input" {...rest} />
    </Wrapper>
  );
}

const fmtSize = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

/** Datei-Upload mit Vorab-Prüfung im Browser (endgültige Prüfung auf dem Server) */
export function FileField({ label, name = "files", error, hint }: Omit<Base, "required">) {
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
    if (list.length > FILE_RULES.maxFiles) err = FILE_RULES.maxFiles === 1 ? "Bitte nur eine Datei auswählen." : `Bitte höchstens ${FILE_RULES.maxFiles} Dateien auswählen.`;
    const bad = list.find((f) => !FILE_RULES.extensions.some((x) => f.name.toLowerCase().endsWith(x)));
    if (bad) err = `„${bad.name}" hat kein erlaubtes Format.`;
    const big = list.find((f) => f.size > FILE_RULES.maxFileSize);
    if (big) err = `„${big.name}" ist größer als 8 MB.`;
    if (list.reduce((s, f) => s + f.size, 0) > FILE_RULES.maxTotalSize) err = "Die Dateien sind zusammen größer als 8 MB.";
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
    <div className="field field--wide">
      <span className="field__label">
        {label} <span className="opt">(optional)</span>
      </span>
      <label htmlFor={id} className="file">
        <span className="file__btn">Dateien auswählen</span>
        <span className="field__help">{hint ?? "PDF, JPG, PNG oder DWG, eine Datei bis 8 MB. Größere Pläne gern per E-Mail."}</span>
        <input
          id={id}
          name={name}
          type="file"
          multiple={FILE_RULES.maxFiles > 1}
          accept={FILE_RULES.accept}
          onChange={onChange}
          className="sr-only"
          aria-invalid={shownError ? true : undefined}
          aria-describedby={shownError ? `${id}-error` : undefined}
        />
      </label>
      {files.length > 0 && (
        <ul className="file-list">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`}>
              <span>
                {f.name}, {fmtSize(f.size)}
              </span>
              <button type="button" onClick={() => remove(i)} aria-label={`${f.name} entfernen`}>
                Entfernen
              </button>
            </li>
          ))}
        </ul>
      )}
      {shownError && (
        <span id={`${id}-error`} role="alert" className="field__error">
          {shownError}
        </span>
      )}
    </div>
  );
}

export function ConsentField({ error }: { error?: string }) {
  const id = useId();
  return (
    <div className="check">
      <input id={id} name="privacy" type="checkbox" required aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
      <label htmlFor={id}>
        Ich bin damit einverstanden, dass meine Angaben und Dateien zur Bearbeitung meiner Anfrage verarbeitet werden. Weitere Informationen in der{" "}
        <Link href="/datenschutz">Datenschutzerklärung</Link>.{" *"}
      </label>
      {error && (
        <span id={`${id}-error`} role="alert" className="field__error">
          {error}
        </span>
      )}
    </div>
  );
}

/** Unsichtbare Spam-Fallen: Honeypot + Zeitstempel */
export function SpamTraps({ ts }: { ts: number }) {
  return (
    <>
      <div aria-hidden className="hp">
        <label>
          Website (bitte leer lassen)
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input type="hidden" name="_ts" value={ts} />
    </>
  );
}
