"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1 });
}

/** Bedingungen für gsap.matchMedia() – respektiert prefers-reduced-motion */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 1024px)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/** Wartet, bis die Lade-Animation beendet ist (oder sofort, falls übersprungen) */
export function onIntroComplete(cb: () => void) {
  if (typeof document === "undefined") return () => {};
  const root = document.documentElement;
  if (root.dataset.intro === "done" || root.classList.contains("intro-skip")) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  document.addEventListener("intro:complete", handler, { once: true });
  return () => document.removeEventListener("intro:complete", handler);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
