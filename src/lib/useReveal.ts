"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Blendet alle Elemente mit [data-fade] innerhalb des Bereichs
 * beim Scrollen gestaffelt ein. Linien mit [data-draw] werden „gezeichnet".
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const fades = gsap.utils.toArray<HTMLElement>("[data-fade]", scope.current);
        if (fades.length) gsap.set(fades, { opacity: 0, y: 28 });
        const batch = !fades.length ? [] : ScrollTrigger.batch(fades, {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: "power3.out", overwrite: true }),
        });

        gsap.utils.toArray<HTMLElement>("[data-draw]", scope.current).forEach((line) => {
          const vertical = line.dataset.draw === "y";
          gsap.fromTo(
            line,
            vertical ? { scaleY: 0 } : { scaleX: 0 },
            {
              ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
              duration: 1.6,
              ease: "expo.inOut",
              scrollTrigger: { trigger: line, start: "top 92%" },
            }
          );
        });
        return () => batch.forEach((b) => b.kill());
      });
      return () => mm.revert();
    },
    { scope }
  );
}
