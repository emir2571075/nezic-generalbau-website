"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Sanfter Seitenübergang: Beim Wechsel zwischen Seiten
 * gleitet eine Fläche nach oben und gibt den Inhalt frei.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const firstLoadWithIntro = !html.classList.contains("intro-skip") && html.dataset.intro !== "done";
    if (reduced || firstLoadWithIntro || !html.dataset.navigated) {
      html.dataset.navigated = "1";
      gsap.set(curtain.current, { display: "none" });
      return;
    }
    gsap
      .timeline()
      .set(curtain.current, { display: "block", yPercent: 0 })
      .to(curtain.current, { yPercent: -100, duration: 1, ease: "expo.inOut" })
      .from(content.current, { y: 60, opacity: 0, duration: 1, ease: "expo.out" }, 0.35)
      .set(curtain.current, { display: "none" });
  });

  return (
    <>
      <div ref={curtain} aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden bg-ink">
        <span className="absolute inset-x-0 bottom-0 h-[3px] bg-signal" />
      </div>
      <div ref={content}>{children}</div>
    </>
  );
}
