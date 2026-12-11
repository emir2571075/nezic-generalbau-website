"use client";

import { useEffect } from "react";

/**
 * Sorgt dafür, dass Anker-Links wie „/#kontakt" auf der Startseite immer
 * zur richtigen Stelle scrollen – auch wenn die Adresse den Anker schon
 * enthält (dann macht Next.js von sich aus nichts).
 * Schließt außerdem das mobile Menü nach dem Antippen eines Eintrags.
 */
export function AnchorLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const match = (a.getAttribute("href") || "").match(/^\/?#([\w-]+)$/);
      if (!match || window.location.pathname !== "/") return;
      const target = document.getElementById(match[1]);
      if (!target) return;

      e.preventDefault();
      e.stopPropagation();
      a.closest("details")?.removeAttribute("open");

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${match[1]}`);
      // Fokus für Tastatur- und Screenreader-Nutzer mitnehmen
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    // Capture-Phase: läuft vor dem Klick-Handler von Next.js <Link>
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
