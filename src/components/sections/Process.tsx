"use client";

import { useRef } from "react";
import { process } from "@/content/services";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/ui/RevealText";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";

/**
 * Projektablauf als architektonische Zeitleiste:
 * eine Bemaßungslinie füllt sich beim Scrollen, jeder Schritt
 * rastet wie eine Geschossmarke ein.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]");

        gsap.fromTo(
          "[data-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: 0.5 },
          }
        );

        steps.forEach((step, i) => {
          gsap.set(step, { opacity: 0.28 });
          ScrollTrigger.create({
            trigger: step,
            start: "top 62%",
            end: "bottom 62%",
            onToggle: (self) => {
              gsap.to(step, { opacity: self.isActive || self.progress === 1 ? 1 : 0.28, duration: 0.5, overwrite: true });
              const marker = step.querySelector("[data-marker]");
              if (marker) gsap.to(marker, { backgroundColor: self.isActive ? "var(--color-signal)" : "var(--color-paper)", scale: self.isActive ? 1 : 0.7, duration: 0.4 });
              if (self.isActive && counter.current) {
                const num = String(i + 1).padStart(2, "0");
                gsap.fromTo(counter.current, { yPercent: self.direction > 0 ? 40 : -40, opacity: 0 }, {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.6,
                  ease: "expo.out",
                  onStart: () => {
                    if (counter.current) counter.current.textContent = num;
                  },
                });
              }
            },
            onLeave: () => gsap.to(step, { opacity: 0.55, duration: 0.5 }),
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="projektablauf" ref={root} aria-labelledby="process-title" className="relative bg-paper-dim py-24 text-ink md:py-40">
      <div className="blueprint pointer-events-none absolute inset-0 text-ink" aria-hidden />

      <div className="relative mx-auto grid max-w-[110rem] gap-16 px-5 md:grid-cols-12 md:gap-8 md:px-10">
        {/* Linke Spalte – haftet beim Scrollen */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <SectionLabel no="03">Projektablauf</SectionLabel>
            <RevealText id="process-title" className="display mt-8 text-[clamp(2.6rem,5.6vw,6rem)]">
              Sechs Schritte. <span className="block text-concrete">Ein klarer Weg.</span>
            </RevealText>
            <p data-fade className="lead mt-8 max-w-md text-ink/70">
              Jedes Bauvorhaben folgt einem nachvollziehbaren Ablauf. Sie wissen jederzeit, wo Ihr Projekt steht und was als Nächstes passiert.
            </p>
            <div aria-hidden className="mt-14 hidden items-end gap-4 md:flex">
              <span className="block overflow-hidden">
                <span ref={counter} className="display-condensed block text-[9rem] text-ink">01</span>
              </span>
              <span className="label mb-6 text-ink/50">/ 06</span>
            </div>
          </div>
        </div>

        {/* Rechte Spalte – Zeitleiste */}
        <div className="md:col-span-6 md:col-start-7">
          <div className="label mb-6 flex justify-between text-ink/50" aria-hidden>
            <span>± 0,00 · Anfrage</span>
            <span>Übergabe</span>
          </div>
          <ol data-steps className="relative">
            {/* Bemaßungslinie */}
            <span aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-ink/20" />
            <span aria-hidden data-progress className="absolute bottom-0 left-[6px] top-0 w-[3px] origin-top bg-signal" />

            {process.map((step) => (
              <li key={step.no} data-step className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 pb-16 last:pb-0 md:grid-cols-[3.5rem_minmax(0,1fr)] md:pb-24">
                <span aria-hidden data-marker className="relative z-10 mt-2 block h-[15px] w-[15px] border-2 border-ink bg-paper" />
                <div>
                  <div className="flex items-baseline gap-4">
                    <span className="label text-signal">{step.no}</span>
                    <span aria-hidden className="h-px flex-1 bg-ink/15" />
                  </div>
                  <h3 className="mt-4 text-[clamp(1.6rem,2.6vw,2.6rem)] font-[640] leading-[1.05] tracking-[-0.025em] [font-variation-settings:'wdth'_108]">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-lg leading-relaxed text-ink/70">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
