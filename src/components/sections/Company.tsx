"use client";

import { useRef } from "react";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/ui/RevealText";
import { RevealImage } from "@/components/ui/RevealImage";
import { GridLines } from "@/components/ui/GridLines";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";

const principles = [
  {
    no: "A",
    title: "Zentrale Koordination",
    text: "Wir planen den Ablauf, takten die Gewerke und halten die Schnittstellen zusammen. Abstimmungen laufen über uns – nicht über Sie.",
  },
  {
    no: "B",
    title: "Transparente Kommunikation",
    text: "Feste Ansprechpartner, nachvollziehbare Entscheidungen und regelmäßige Berichte zu Stand, Terminen und Kosten.",
  },
  {
    no: "C",
    title: "Qualifizierte Fachunternehmen",
    text: "Wir arbeiten mit Fachbetrieben, deren Qualifikation, Kapazität und Zuverlässigkeit wir vor der Beauftragung prüfen.",
  },
];

const trades = ["Rohbau", "Stahlbau", "Fassade", "Haustechnik", "Elektro", "Ausbau"];

export function Company() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  // Schema-Linien zeichnen
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<SVGElement>("[data-schema]").forEach((svg) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 75%" } });
          tl.fromTo(svg.querySelectorAll("[data-path]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: 0.07, ease: "expo.inOut" })
            .from(svg.querySelectorAll("[data-node]"), { opacity: 0, duration: 0.6, stagger: 0.05, ease: "power2.out" }, 0.3)
            .from(svg.querySelectorAll("[data-core]"), { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", duration: 1, ease: "expo.out" }, 0.2);
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="unternehmen" ref={root} aria-labelledby="company-title" className="relative overflow-hidden bg-paper py-24 md:py-40">
      <GridLines columns={4} />

      <div className="relative mx-auto max-w-[110rem] px-5 md:px-10">
        {/* Kopf */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3 md:pt-4">
            <SectionLabel no="01">Unternehmen</SectionLabel>
          </div>
          <RevealText id="company-title" className="display text-[clamp(2.25rem,7vw,7.5rem)] md:col-span-9">
            Ein Ansprechpartner. <span className="text-concrete">Klare Verantwortung.</span>
          </RevealText>
        </div>

        {/* Bild + Text */}
        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-28 md:grid-cols-12 md:gap-8">
          <div className="relative md:col-span-5">
            <RevealImage src={images.company.src} alt={images.company.alt} className="aspect-[4/5] w-full md:w-[88%]" />
            <RevealImage
              src={images.companyDetail.src}
              alt={images.companyDetail.alt}
              from="left"
              caption={false}
              className="absolute -bottom-10 right-0 hidden aspect-square w-[42%] border-[10px] border-paper md:block"
              sizes="20vw"
            />
          </div>

          <div className="md:col-span-6 md:col-start-7 md:pt-10">
            <p data-fade className="lead text-ink">
              Ein Generalunternehmen bündelt, was auf einer Baustelle sonst nebeneinander läuft: Gewerke, Termine, Schnittstellen und
              Verantwortung.
            </p>
            <p data-fade className="mt-6 max-w-xl leading-relaxed text-ink/70">
              Sie schließen einen Vertrag – mit uns. Wir übernehmen die Ausführung Ihres Bauvorhabens, beauftragen und steuern qualifizierte
              Fachunternehmen und stehen Ihnen gegenüber für das Gesamtergebnis ein. So bleibt Ihr Aufwand überschaubar und die Verantwortung
              eindeutig geregelt.
            </p>

            <ol className="mt-14">
              {principles.map((p) => (
                <li key={p.no} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-7 md:grid-cols-[4rem_1fr_1.4fr] md:gap-6">
                  <span data-draw aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-ink/15" />
                  <span data-fade className="label pt-1 text-signal">{p.no}</span>
                  <h3 data-fade className="text-xl font-[620] tracking-[-0.015em]">{p.title}</h3>
                  <p data-fade className="col-start-2 leading-relaxed text-ink/65 md:col-start-auto">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Schema */}
        <figure className="mt-28 md:mt-40">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h3 data-fade className="label text-ink/60">Das Prinzip Generalunternehmung</h3>
            <span data-fade className="label hidden text-ink/40 md:inline">Schema · ohne Maßstab</span>
          </div>
          <div className="relative border-y border-ink/15 py-10 md:py-14">
            {/* Desktop */}
            <svg data-schema viewBox="0 0 1200 380" className="hidden w-full md:block" role="img" aria-labelledby="schema-desc">
              <defs>
                <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
                </pattern>
              </defs>
              {/* Auftraggeber */}
              <g data-node>
                <rect x="10" y="150" width="210" height="80" fill="url(#hatch)" stroke="currentColor" strokeOpacity="0.5" />
                <text x="30" y="182" className="fill-current font-mono text-[11px] uppercase tracking-[0.14em] opacity-50">Bauherr</text>
                <text x="30" y="210" className="fill-current text-[19px] font-[600]">Auftraggeber</text>
              </g>
              <path data-path d="M220 190 H470" pathLength={1} strokeDasharray="1" fill="none" stroke="var(--color-signal)" strokeWidth="3" />
              <text data-node x="345" y="176" textAnchor="middle" className="fill-current font-mono text-[11px] uppercase tracking-[0.14em] opacity-60">1 Vertrag</text>

              {/* GU */}
              <g data-core>
                <rect x="470" y="130" width="260" height="120" className="fill-ink" />
                <rect x="700" y="130" width="30" height="120" fill="var(--color-signal)" />
                <text x="492" y="168" className="fill-paper font-mono text-[11px] uppercase tracking-[0.14em] opacity-60">Koordination</text>
                <text x="492" y="200" className="fill-paper text-[22px] font-[650]">Generalunter-</text>
                <text x="492" y="226" className="fill-paper text-[22px] font-[650]">nehmer</text>
              </g>

              {/* Gewerke */}
              {trades.map((t, i) => {
                const y = 20 + i * 68;
                return (
                  <g key={t}>
                    <path data-path d={`M730 190 C 830 190, 840 ${y + 26}, 940 ${y + 26}`} pathLength={1} strokeDasharray="1" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.25" />
                    <g data-node>
                      <rect x="940" y={y} width="250" height="52" fill="none" stroke="currentColor" strokeOpacity="0.35" />
                      <text x="958" y={y + 32} className="fill-current text-[16px] font-[560]">{t}</text>
                      <text x="1172" y={y + 32} textAnchor="end" className="fill-current font-mono text-[10px] opacity-40">0{i + 1}</text>
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* Mobil */}
            <svg data-schema viewBox="0 0 360 640" className="w-full md:hidden" role="img" aria-labelledby="schema-desc">
              <g data-node>
                <rect x="70" y="4" width="220" height="70" fill="none" stroke="currentColor" strokeOpacity="0.5" />
                <text x="88" y="32" className="fill-current font-mono text-[10px] uppercase tracking-[0.14em] opacity-50">Bauherr</text>
                <text x="88" y="58" className="fill-current text-[18px] font-[600]">Auftraggeber</text>
              </g>
              <path data-path d="M180 74 V170" pathLength={1} strokeDasharray="1" fill="none" stroke="var(--color-signal)" strokeWidth="3" />
              <text data-node x="192" y="128" className="fill-current font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">1 Vertrag</text>
              <g data-core>
                <rect x="50" y="170" width="260" height="100" className="fill-ink" />
                <rect x="285" y="170" width="25" height="100" fill="var(--color-signal)" />
                <text x="68" y="200" className="fill-paper font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">Koordination</text>
                <text x="68" y="236" className="fill-paper text-[20px] font-[650]">Generalunternehmer</text>
              </g>
              {trades.map((t, i) => {
                const col = i % 2;
                const row = Math.floor(i / 2);
                const x = col === 0 ? 10 : 190;
                const y = 380 + row * 86;
                return (
                  <g key={t}>
                    <path data-path d={`M180 270 C 180 330, ${x + 80} ${y - 50}, ${x + 80} ${y}`} pathLength={1} strokeDasharray="1" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.25" />
                    <g data-node>
                      <rect x={x} y={y} width="160" height="56" fill="var(--color-paper)" stroke="currentColor" strokeOpacity="0.35" />
                      <text x={x + 14} y={y + 34} className="fill-current text-[15px] font-[560]">{t}</text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
          <figcaption id="schema-desc" className="mt-5 max-w-xl text-sm text-ink/55" data-fade>
            Schematische Darstellung: Der Auftraggeber hat mit dem Generalunternehmer einen Vertragspartner. Dieser beauftragt und koordiniert
            alle beteiligten Fachunternehmen.
          </figcaption>
        </figure>

        {/* Geschäftsführung */}
        <div className="mt-28 grid grid-cols-1 gap-10 md:mt-40 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4 md:col-start-2">
            {/* PLATZHALTER: Originalfoto von Haris Nezic hier einsetzen (siehe README) */}
            <div
              data-fade
              className="hatch relative flex aspect-[4/5] w-full flex-col items-center justify-center border border-ink/25 text-ink"
              role="img"
              aria-label={`Platzhalter für ein Foto von ${site.ceo}`}
            >
              <span aria-hidden className="absolute left-1/2 top-0 h-full w-px bg-ink/15" />
              <span aria-hidden className="absolute left-0 top-1/2 h-px w-full bg-ink/15" />
              <span aria-hidden className="absolute -left-px -top-px h-5 w-5 border-l-2 border-t-2 border-signal" />
              <span aria-hidden className="absolute -bottom-px -right-px h-5 w-5 border-b-2 border-r-2 border-signal" />
              <span className="label relative bg-paper px-3 py-2 text-center text-ink/60">
                Platzhalter
                <br />
                Originalfoto folgt
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-end md:col-span-6 md:col-start-7">
            <SectionLabel no="—">Geschäftsführung</SectionLabel>
            <h3 data-fade className="display mt-6 text-[clamp(2.4rem,5vw,4.8rem)]">{site.ceo}</h3>
            <p data-fade className="label mt-3 text-ink/55">Geschäftsführer</p>
            <p data-fade className="lead mt-10 max-w-xl text-ink/80">
              Als Geschäftsführer ist {site.ceo} Ihr direkter Ansprechpartner für neue Bauvorhaben – von der ersten Abstimmung bis zur Übergabe.
            </p>
            <blockquote data-fade className="mt-8 max-w-xl border-l-2 border-signal pl-6 text-ink/45">
              <p className="italic">[Platzhalter: persönliches Statement von {site.ceo} – wird vom Unternehmen ergänzt]</p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
