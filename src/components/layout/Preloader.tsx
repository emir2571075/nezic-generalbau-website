"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";

const finish = () => {
  document.documentElement.dataset.intro = "done";
  document.dispatchEvent(new Event("intro:complete"));
};

/**
 * Cinematischer Seitenaufbau beim ersten Besuch:
 * Zähler 000 → 100, eine Linie zieht sich über die Fläche,
 * dann öffnen sich zwei Flächen wie ein Schnitt durch ein Gebäude.
 * Wird pro Browser-Sitzung nur einmal gezeigt.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (html.classList.contains("intro-skip")) {
        finish();
        return;
      }
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}

      const counter = { v: 0 };
      const num = root.current!.querySelector<HTMLElement>("[data-count]")!;
      const tl = gsap.timeline({
        defaults: { ease: "expo.inOut" },
        onComplete: () => {
          root.current?.remove();
        },
      });

      tl.from("[data-pre-fade]", { opacity: 0, y: 10, duration: 0.8, stagger: 0.08, ease: "power2.out" })
        .to(
          counter,
          {
            v: 100,
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: () => {
              num.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0.1
        )
        .fromTo("[data-pre-line]", { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0.1)
        .to("[data-pre-fade]", { opacity: 0, duration: 0.4, ease: "power2.in" }, ">-0.1")
        .add(finish, ">-0.05")
        .to("[data-pre-top]", { yPercent: -100, duration: 1.15 }, "<")
        .to("[data-pre-bottom]", { yPercent: 100, duration: 1.15 }, "<")
        .to("[data-pre-line]", { scaleX: 0, transformOrigin: "right center", duration: 0.8 }, "<");

      return () => tl.kill();
    },
    { scope: root }
  );

  return (
    <div ref={root} data-preloader aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <div data-pre-top className="absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div data-pre-bottom className="absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div data-pre-line className="absolute inset-x-0 top-1/2 h-px origin-left bg-signal" />

      <div className="absolute inset-0 flex flex-col justify-between p-5 text-paper md:p-10">
        <div className="flex justify-between">
          <span data-pre-fade className="label text-paper/60">{site.legalName}</span>
          <span data-pre-fade className="label hidden text-paper/60 md:inline">Generalunternehmung</span>
        </div>
        <div className="flex items-end justify-between">
          <span data-pre-fade className="label text-paper/60">{site.address.street}</span>
          <span data-pre-fade className="font-mono text-[clamp(3rem,10vw,8rem)] leading-none tracking-tighter text-paper">
            <span data-count>000</span>
          </span>
        </div>
      </div>
    </div>
  );
}
