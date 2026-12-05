import type { ReactNode } from "react";

/** Gemeinsames Layout für Impressum und Datenschutz */
export function LegalPage({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  return (
    <article className="legal-page">
      <div className="container grid12">
        <header className="legal-page__head">
          <h1>{title}</h1>
          <p className="legal-page__kicker">{label}</p>
        </header>
        <div className="legal">{children}</div>
      </div>
    </article>
  );
}

/** Deutlich sichtbarer Hinweis auf Platzhalter / Prüfbedarf */
export function DraftNotice({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="draft">
      <strong>Hinweis vor Veröffentlichung</strong>
      {children}
    </div>
  );
}
