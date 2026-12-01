"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * Überschrift, deren Zeilen beim Scrollen aus einer Maske nach oben gleiten.
 */
export function RevealText({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
  start = "top 85%",
  id,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  start?: string;
  id?: string;
}) {
  const el = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let split: SplitText | null = null;
        document.fonts.ready.then(() => {
          if (!el.current) return;
          split = SplitText.create(el.current, {
            type: "lines",
            mask: "lines",
            linesClass: "reveal-line",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 105,
                duration: 1.3,
                stagger: 0.09,
                delay,
                ease: "expo.out",
                scrollTrigger: { trigger: el.current, start },
              });
            },
          });
        });
        return () => split?.revert();
      });
      return () => mm.revert();
    },
    { scope: el }
  );

  return (
    <Tag ref={el} id={id} className={cn(className)}>
      {children}
    </Tag>
  );
}
