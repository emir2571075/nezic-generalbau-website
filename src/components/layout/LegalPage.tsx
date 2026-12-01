import type { ReactNode } from "react";

/** Gemeinsames Layout für Impressum und Datenschutz */
export function LegalPage({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  return (
    <article className="relative bg-paper pb-28 pt-36 text-ink md:pb-40 md:pt-48">
      <div className="blueprint pointer-events-none absolute inset-x-0 top-0 h-[28rem] text-ink [mask-image:linear-gradient(black,transparent)]" aria-hidden />
      <div className="relative mx-auto grid max-w-[110rem] gap-12 px-5 md:grid-cols-12 md:px-10">
        <header className="md:col-span-4">
          <p className="label flex items-center gap-3">
            <span className="text-signal">{label}</span>
            <span aria-hidden className="h-px w-10 bg-ink/40" />
            <span className="opacity-70">Rechtliches</span>
          </p>
          <h1 className="display mt-8 text-[clamp(2.6rem,6vw,5.5rem)]">{title}</h1>
        </header>
        <div className="legal md:col-span-7 md:col-start-6">{children}</div>
      </div>
    </article>
  );
}

/** Deutlich sichtbarer Hinweis auf Platzhalter / Prüfbedarf */
export function DraftNotice({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="mb-12 border-l-2 border-signal bg-signal/[0.07] px-5 py-4 text-sm leading-relaxed">
      <strong className="label mb-1 block text-signal">Hinweis vor Veröffentlichung</strong>
      {children}
    </div>
  );
}
