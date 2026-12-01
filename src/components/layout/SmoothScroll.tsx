"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToTarget, setLenis } from "@/lib/lenis";

/**
 * Sanftes Scrollen (Lenis) + Synchronisierung mit GSAP ScrollTrigger.
 * Wird bei prefers-reduced-motion automatisch deaktiviert.
 * Fängt Anker-Links ("/#leistungen") ab und scrollt weich dorthin.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const match = href.match(/^\/?#([\w-]+)$/);
      if (!match || window.location.pathname !== "/") return;
      const target = document.getElementById(match[1]);
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target);
      history.replaceState(null, "", `#${match[1]}`);
      // Fokus für Tastatur- und Screenreader-Nutzer verschieben
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  // Nach Seitenwechsel nach oben bzw. zum Anker
  useEffect(() => {
    const hash = window.location.hash;
    const t = window.setTimeout(() => {
      if (hash && document.querySelector(hash)) scrollToTarget(hash, true);
      ScrollTrigger.refresh();
    }, 60);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}
