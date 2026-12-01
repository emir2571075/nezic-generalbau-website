"use client";

import { IMAGE_CAPTION } from "@/lib/imageCaption";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Richtung der Enthüllung */
  from?: "bottom" | "left" | "right" | "top";
  parallax?: number;
  caption?: string | false;
};

const clipFrom = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/**
 * Bild mit scrollbasierter Enthüllung (clip-path), sanftem Zoom und Parallax.
 * Standardmäßig als „Symbolbild" gekennzeichnet.
 */
export function RevealImage({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  from = "bottom",
  parallax = 10,
  caption = IMAGE_CAPTION,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const img = wrap.current!.querySelector("img");
        gsap.fromTo(
          wrap.current,
          { clipPath: clipFrom[from] },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.5,
            ease: "expo.inOut",
            scrollTrigger: { trigger: wrap.current, start: "top 85%" },
          }
        );
        if (img) {
          gsap.fromTo(img, { scale: 1.35 }, {
            scale: 1.1,
            duration: 2,
            ease: "expo.out",
            scrollTrigger: { trigger: wrap.current, start: "top 85%" },
          });
          if (parallax) {
            gsap.fromTo(img, { yPercent: -parallax / 2 }, {
              yPercent: parallax / 2,
              ease: "none",
              scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
            });
          }
        }
      });
      return () => mm.revert();
    },
    { scope: wrap }
  );

  return (
    <div ref={wrap} className={cn("relative overflow-hidden bg-slate", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      {caption && (
        <span className="label absolute bottom-3 right-3 bg-ink/70 px-2 py-1 !text-[0.55rem] text-paper/80">{caption}</span>
      )}
    </div>
  );
}
