"use client";

import { IMAGE_CAPTION } from "@/lib/imageCaption";
import Image from "next/image";
import { useRef } from "react";
import { images } from "@/content/images";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const words = ["Termine", "Kosten", "Qualität"];

export function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo("[data-st-img]", { yPercent: -12, scale: 1.2 }, { yPercent: 12, scale: 1.05, ease: "none", scrollTrigger: st });
        gsap.utils.toArray<HTMLElement>("[data-st-word]").forEach((w, i) => {
          gsap.fromTo(w, { xPercent: i % 2 ? 18 : -18 }, { xPercent: i % 2 ? -6 : 6, ease: "none", scrollTrigger: st });
        });
        gsap.from("[data-st-fade]", { opacity: 0, y: 20, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 60%" } });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-labelledby="statement-title" className="relative overflow-hidden bg-ink py-28 text-paper md:py-48">
      <div className="absolute inset-0">
        <Image data-st-img src={images.statement.src} alt="" fill sizes="100vw" className="object-cover opacity-45 grayscale" />
        <div className="absolute inset-0 bg-ink/40" />
      </div>
      <span className="label absolute bottom-4 right-5 !text-[0.55rem] text-paper/45 md:right-10">{IMAGE_CAPTION}</span>

      <div className="relative mx-auto max-w-[110rem] px-5 md:px-10">
        <h2 id="statement-title" className="display text-[clamp(3.4rem,13vw,14rem)]">
          {words.map((w, i) => (
            <span key={w} data-st-word className={`block will-change-transform ${i === 1 ? "pl-[12%] text-paper/55" : ""} ${i === 2 ? "pl-[4%]" : ""}`}>
              {w}
              <span className="text-signal">.</span>
            </span>
          ))}
        </h2>
        <p data-st-fade className="lead mt-12 max-w-lg text-paper/75 md:ml-auto md:mt-0 md:-translate-y-full">
          Drei Größen, für die wir als Generalunternehmer gegenüber unseren Auftraggebern einstehen – vertraglich klar geregelt und
          laufend kontrolliert.
        </p>
      </div>
    </section>
  );
}
