"use client";

import { IMAGE_CAPTION } from "@/lib/imageCaption";
import Image from "next/image";
import { useRef } from "react";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { gsap, SplitText, useGSAP, MOTION_OK, onIntroComplete } from "@/lib/gsap";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const split = SplitText.create(q("[data-hero-title] [data-line]"), { type: "chars", charsClass: "inline-block" });

        // Ausgangszustände
        gsap.set(q("[data-hero-media]"), { clipPath: "inset(14% 22% 14% 22%)" });
        gsap.set(q("[data-hero-media] img"), { scale: 1.45 });
        gsap.set(split.chars, { yPercent: 115, rotate: 7, transformOrigin: "0% 100%" });
        gsap.set(q("[data-hero-dot]"), { scale: 0 });
        gsap.set(q("[data-hero-fade]"), { opacity: 0, y: 24 });
        gsap.set(q("[data-hero-rule]"), { scaleX: 0 });
        gsap.set(q("[data-hero-vline]"), { scaleY: 0 });

        const play = () => {
          const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
          tl.to(q("[data-hero-media]"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" }, 0)
            .to(q("[data-hero-media] img"), { scale: 1.08, duration: 2.6, ease: "expo.out" }, 0.15)
            .to(q("[data-hero-vline]"), { scaleY: 1, duration: 1.6, stagger: 0.1, ease: "expo.inOut" }, 0.2)
            .to(split.chars, { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.022 }, 0.55)
            .to(q("[data-hero-dot]"), { scale: 1, duration: 0.8, stagger: 0.2, ease: "back.out(3)" }, 1.4)
            .to(q("[data-hero-rule]"), { scaleX: 1, duration: 1.4, ease: "expo.inOut" }, 1.1)
            .to(q("[data-hero-fade]"), { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 1.35);
        };
        const off = onIntroComplete(play);

        // Scroll: Bild wandert langsamer (Parallax), Inhalt hebt sich ab
        gsap.to(q("[data-hero-media] img"), {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(q("[data-hero-content]"), {
          yPercent: -18,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        return () => {
          off();
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const Dot = () => (
    <span data-hero-dot className="inline-block text-signal">
      .
    </span>
  );

  return (
    <section
      id="start"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex min-h-[640px] flex-col overflow-hidden bg-ink text-paper [height:100svh]"
    >
      {/* Bild */}
      <div data-hero-media className="absolute inset-0 bg-graphite">
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <span className="label absolute right-5 top-24 !text-[0.55rem] text-paper/50 md:right-10 md:top-28">{IMAGE_CAPTION}</span>
      </div>

      {/* Raster */}
      <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto flex max-w-[110rem] justify-between px-5 md:px-10">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} data-hero-vline className={`block h-full w-px origin-top bg-paper/[0.09] ${i % 2 === 1 ? "hidden md:block" : ""}`} />
        ))}
      </div>

      {/* Inhalt */}
      <div data-hero-content className="relative mx-auto flex w-full max-w-[110rem] flex-1 flex-col justify-end px-5 pb-8 pt-28 md:px-10 md:pb-12">
        <div data-hero-fade className="label mb-6 flex items-center gap-3 text-paper/70 md:mb-10">
          <span className="text-signal">N° 01</span>
          <span aria-hidden className="h-px w-10 bg-paper/40" />
          Generalunternehmung<span className="hidden sm:inline"> · Bauprojektmanagement</span>
        </div>

        <h1
          id="hero-title"
          data-hero-title
          className="text-[clamp(2.5rem,11vw,4.5rem)] font-[650] leading-[0.95] tracking-[-0.04em] [font-variation-settings:'wdth'_100] md:text-[clamp(4rem,7.6vw,9.6rem)] md:leading-[0.9]"
        >
          <span className="sr-only">Wir übernehmen Verantwortung. Wir realisieren Bauprojekte.</span>
          <span aria-hidden className="block">
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-line className="block">Wir übernehmen</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block">
                <span data-line>Verantwortung</span>
                <Dot />
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] md:pl-[22%]">
              <span data-line className="block text-paper/55">Wir realisieren</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] md:pl-[22%]">
              <span className="block">
                <span data-line>Bauprojekte</span>
                <Dot />
              </span>
            </span>
          </span>
        </h1>

        <div data-hero-rule className="mt-8 h-px origin-left bg-paper/25 md:mt-12" />

        <div className="mt-6 grid grid-cols-1 gap-8 md:mt-8 md:grid-cols-12 md:items-end">
          <p data-hero-fade className="lead max-w-xl text-paper/80 md:col-span-6 lg:col-span-5">
            Ihr Partner für die professionelle Koordination und Realisierung anspruchsvoller Bauvorhaben. Von der ersten Abstimmung bis zur
            Fertigstellung.
          </p>
          <div data-hero-fade className="flex flex-wrap gap-3 md:col-span-6 md:justify-end lg:col-span-7">
            <Button href="/#kontakt" variant="primary">Projekt anfragen</Button>
            <Button href="/#leistungen" variant="outline-light">Unsere Leistungen</Button>
          </div>
        </div>

        <div data-hero-fade className="mt-10 hidden items-center justify-between text-paper/50 md:flex">
          <span className="label">{site.address.street}</span>
          <a href="#unternehmen" className="label group flex items-center gap-3 text-paper/70">
            Scrollen
            <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-paper/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_cubic-bezier(0.76,0,0.24,1)_infinite] bg-signal" />
            </span>
          </a>
          <span className="label">Planung · Koordination · Ausführung</span>
        </div>
      </div>
    </section>
  );
}
