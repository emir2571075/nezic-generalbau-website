"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * Dezentes technisches Raster: vertikale Linien, die sich beim Eintritt
 * in den Viewport von oben nach unten „zeichnen".
 */
export function GridLines({ columns = 4, className, tone = "dark" }: { columns?: number; className?: string; tone?: "dark" | "light" }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          root.current!.children,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.8,
            stagger: 0.12,
            ease: "expo.inOut",
            scrollTrigger: { trigger: root.current, start: "top 90%" },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 mx-auto flex max-w-[110rem] justify-between px-5 md:px-10", className)}
    >
      {Array.from({ length: columns + 1 }).map((_, i) => (
        <span
          key={i}
          className={cn("block h-full w-px origin-top", tone === "dark" ? "bg-ink/[0.07]" : "bg-paper/[0.08]", i > 0 && i < columns && i % 2 === 1 && "hidden md:block")}
        />
      ))}
    </div>
  );
}
