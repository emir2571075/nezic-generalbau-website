"use client";

import { IMAGE_CAPTION } from "@/lib/imageCaption";
import Image from "next/image";
import { useRef } from "react";
import { images } from "@/content/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const words = ["Generalunternehmung", "Hochbau", "Gewerbebau", "Sanierung", "Innenausbau", "Baukoordination"];

/**
 * Horizontale Bewegung: Schriftband und Bildreihe laufen beim Scrollen
 * gegenläufig – wie ein Kameraschwenk über eine Baustelle.
 */
export function Marquee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 };
        gsap.fromTo("[data-row-a]", { xPercent: 0 }, { xPercent: -28, ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-row-b]", { xPercent: -22 }, { xPercent: 0, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-label="Leistungsfelder im Überblick" className="relative overflow-hidden bg-ink py-16 text-paper md:py-24">
      <div data-row-a className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform md:gap-12" aria-hidden>
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-8 md:gap-12">
            <span className={`display text-[clamp(3rem,9vw,8.5rem)] ${i % 2 ? "outline-text text-paper/60" : "text-paper"}`}>{w}</span>
            <span className="block h-3 w-3 bg-signal md:h-4 md:w-4" />
          </span>
        ))}
      </div>
      <p className="sr-only">{words.join(", ")}</p>

      <div data-row-b className="mt-10 flex w-max gap-4 will-change-transform md:mt-16 md:gap-6">
        {[...images.strip, ...images.strip].map((img, i) => (
          <figure
            key={i}
            className={`relative shrink-0 overflow-hidden bg-slate ${i % 3 === 1 ? "h-[42vw] w-[34vw] md:h-[24vw] md:w-[19vw]" : "h-[42vw] w-[58vw] md:h-[24vw] md:w-[34vw]"}`}
          >
            <Image src={img.src} alt={i < images.strip.length ? img.alt : ""} fill sizes="(min-width: 768px) 34vw, 58vw" className="object-cover grayscale-[35%] transition-[filter,transform] duration-700 hover:scale-105 hover:grayscale-0" />
            <figcaption className="label absolute bottom-2 left-2 !text-[0.55rem] text-paper/70">{IMAGE_CAPTION}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
