"use client";

import { IMAGE_CAPTION } from "@/lib/imageCaption";
import Image from "next/image";
import { useRef } from "react";
import { services, type Service } from "@/content/services";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/ui/RevealText";
import { RevealImage } from "@/components/ui/RevealImage";
import { GridLines } from "@/components/ui/GridLines";
import { gsap, useGSAP, MOTION_OK, DESKTOP, type ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { useReveal } from "@/lib/useReveal";
import { cn } from "@/lib/cn";

function Points({ items, light = true }: { items: readonly string[]; light?: boolean }) {
  return (
    <ul className="mt-6">
      {items.map((p) => (
        <li key={p} data-fade className={cn("flex items-baseline gap-4 border-t py-3 text-[0.95rem]", light ? "border-paper/15 text-paper/80" : "border-ink/15 text-ink/75")}>
          <span aria-hidden className="block h-1.5 w-1.5 shrink-0 translate-y-[-2px] bg-signal" />
          {p}
        </li>
      ))}
    </ul>
  );
}

/* ── Variante 1: Breitformat ─────────────────────────────── */
function FeatureWide({ s }: { s: Service }) {
  return (
    <article className="relative" aria-labelledby={`svc-${s.no}`}>
      <div className="relative">
        <RevealImage src={s.image.src} alt={s.image.alt} sizes="100vw" className="aspect-[4/3] w-full md:aspect-[21/9]" parallax={14} />
        <span aria-hidden className="display pointer-events-none absolute -bottom-[0.18em] left-3 text-[clamp(6rem,20vw,20rem)] leading-none text-paper mix-blend-difference md:left-6">
          {s.no}
        </span>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-12">
        <h3 id={`svc-${s.no}`} data-fade className="display text-[clamp(2rem,4.4vw,4.4rem)] md:col-span-6">{s.title}</h3>
        <div className="md:col-span-5 md:col-start-8">
          <p data-fade className="lead text-paper/75">{s.lead}</p>
          <Points items={s.points} />
        </div>
      </div>
    </article>
  );
}

/* ── Variante 2: Text links, Hochformat rechts versetzt ───── */
function FeatureSplit({ s }: { s: Service }) {
  return (
    <article className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8" aria-labelledby={`svc-${s.no}`}>
      <div className="flex flex-col justify-between md:col-span-5 md:py-10">
        <span data-fade className="label text-signal">{s.no} / 09</span>
        <div className="mt-8 md:mt-0">
          <h3 id={`svc-${s.no}`} data-fade className="display text-[clamp(2rem,3.8vw,3.9rem)]">{s.title}</h3>
          <p data-fade className="lead mt-8 text-paper/75">{s.lead}</p>
          <Points items={s.points} />
        </div>
      </div>
      <div className="md:col-span-6 md:col-start-7 md:mt-32">
        <RevealImage src={s.image.src} alt={s.image.alt} from="right" className="aspect-[4/5] w-full" />
      </div>
    </article>
  );
}

/* ── Variante 3: schmales Bild, Titel überlappt ──────────── */
function FeatureOverlap({ s }: { s: Service }) {
  return (
    <article className="relative grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8" aria-labelledby={`svc-${s.no}`}>
      <div className="md:col-span-4">
        <RevealImage src={s.image.src} alt={s.image.alt} from="top" className="aspect-[3/4] w-full md:aspect-[2/3]" sizes="(min-width: 768px) 33vw, 100vw" />
      </div>
      <div className="flex flex-col justify-end md:col-span-8">
        <span data-fade className="label text-signal">{s.no} / 09</span>
        <h3 id={`svc-${s.no}`} data-fade className="display relative z-10 mt-6 text-[clamp(3rem,9vw,10rem)] md:-ml-[18%]">
          {s.title}
        </h3>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <p data-fade className="lead text-paper/75">{s.lead}</p>
          <Points items={s.points} />
        </div>
      </div>
    </article>
  );
}

/* ── Horizontale Galerie für die weiteren Leistungen ─────── */
function Panel({ s, index }: { s: Service; index: number }) {
  const imageTop = index % 2 === 0;
  return (
    <article
      aria-labelledby={`svc-${s.no}`}
      data-panel
      className={cn(
        "group relative flex flex-col",
        "group-data-[h=on]/track:h-[calc(100svh-10rem)] group-data-[h=on]/track:w-[min(34rem,36vw)] group-data-[h=on]/track:shrink-0 group-data-[h=on]/track:border-l group-data-[h=on]/track:border-paper/12 group-data-[h=on]/track:px-10",
        imageTop ? "group-data-[h=on]/track:justify-start" : "group-data-[h=on]/track:flex-col-reverse group-data-[h=on]/track:justify-end"
      )}
    >
      <div className={cn("relative w-full overflow-hidden bg-slate", index % 3 === 1 ? "aspect-[4/3]" : "aspect-[4/5] group-data-[h=on]/track:aspect-[5/4]")}>
        <Image
          src={s.image.src}
          alt={s.image.alt}
          fill
          sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover grayscale-[30%] transition-[transform,filter] duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06] group-hover:grayscale-0"
        />
        <span className="label absolute bottom-3 right-3 bg-ink/70 px-2 py-1 !text-[0.55rem] text-paper/80">{IMAGE_CAPTION}</span>
      </div>
      <div className={cn("py-8", !imageTop && "group-data-[h=on]/track:pt-0")}>
        <div className="flex items-baseline justify-between">
          <span className="label text-signal">{s.no}</span>
          <span aria-hidden className="h-px flex-1 origin-left scale-x-[0.15] bg-paper/30 transition-transform duration-700 ease-[var(--ease-arch)] group-hover:scale-x-100 mx-4" />
        </div>
        <h3 id={`svc-${s.no}`} className="mt-4 text-[clamp(1.6rem,2.2vw,2.3rem)] font-[640] leading-[1.05] tracking-[-0.025em] [font-variation-settings:'wdth'_108] hyphens-manual">
          {s.title}
        </h3>
        <p className="mt-4 leading-relaxed text-paper/65">{s.lead}</p>
        <Points items={s.points} />
      </div>
    </article>
  );
}

export function Services() {
  const root = useRef<HTMLElement>(null);
  const pinWrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  useReveal(root);

  // Index-Links zu Panels in der horizontalen Galerie korrekt anspringen
  const jumpTo = (e: React.MouseEvent, no: string) => {
    const el = track.current;
    const st = stRef.current;
    const panel = document.getElementById(`svc-${no}`)?.closest<HTMLElement>("[data-panel]");
    if (!el || el.dataset.h !== "on" || !st || !panel) return;
    e.preventDefault();
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const y = st.start + panel.offsetLeft - pad;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.6 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const [s1, s2, s3, ...rest] = services;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
        const el = track.current!;
        el.dataset.h = "on";
        const distance = () => el.scrollWidth - window.innerWidth;
        const progressBar = root.current!.querySelector<HTMLElement>("[data-h-progress]");
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinWrap.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBar) gsap.set(progressBar, { scaleX: self.progress });
            },
          },
        });
        stRef.current = tween.scrollTrigger ?? null;
        // Leichte Parallax der Bilder innerhalb der Panels
        gsap.utils.toArray<HTMLElement>("[data-panel] img").forEach((img) => {
          gsap.fromTo(img, { xPercent: -6, scale: 1.15 }, {
            xPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: img, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          });
        });
        return () => {
          stRef.current = null;
          delete el.dataset.h;
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="leistungen" ref={root} aria-labelledby="services-title" className="relative bg-graphite text-paper">
      <GridLines columns={4} tone="light" />

      <div className="relative mx-auto max-w-[110rem] px-5 pb-20 pt-24 md:px-10 md:pb-32 md:pt-40">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-3 md:pt-4">
            <SectionLabel no="02">Leistungen</SectionLabel>
          </div>
          <div className="md:col-span-9">
            <RevealText id="services-title" className="display text-[clamp(2.25rem,7vw,7.5rem)]">
              Vom ersten Plan bis&nbsp;zur <span className="text-concrete">Schlüssel&shy;übergabe.</span>
            </RevealText>
            <p data-fade className="lead mt-10 max-w-2xl text-paper/70">
              Unser Leistungsspektrum deckt die Realisierung von Bauvorhaben ganzheitlich ab. Jede Leistung ist einzeln beauftragbar – ihre
              Stärke entfalten sie im Zusammenspiel.
            </p>
          </div>
        </div>

        {/* Index */}
        <nav aria-label="Leistungsübersicht" className="mt-16 md:mt-24">
          <ol className="grid grid-cols-1 border-t border-paper/15 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.no} data-fade className="border-b border-paper/15 sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0">
                <a href={`#svc-${s.no}`} onClick={(e) => jumpTo(e, s.no)} className="group flex items-baseline gap-4 px-0 py-4 transition-colors hover:text-signal sm:px-5">
                  <span className="label text-paper/40 transition-colors group-hover:text-signal">{s.no}</span>
                  <span className="text-[1.05rem]">{s.title.replace("­", "")}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-28 space-y-32 md:mt-40 md:space-y-48">
          <FeatureWide s={s1} />
          <FeatureSplit s={s2} />
          <FeatureOverlap s={s3} />
        </div>
      </div>

      {/* Horizontale Galerie (Desktop: angepinnt, Mobil: untereinander) */}
      <div ref={pinWrap} className="relative overflow-hidden border-t border-paper/12">
        <div className="mx-auto flex max-w-[110rem] items-center justify-between px-5 pt-10 md:px-10">
          <span className="label text-paper/50">Weitere Leistungen · 04 – 09</span>
          <span aria-hidden className="relative hidden h-px w-48 bg-paper/15 lg:block">
            <span data-h-progress className="absolute inset-0 origin-left scale-x-0 bg-signal" />
          </span>
        </div>
        <div
          ref={track}
          className="group/track mx-auto grid grid-cols-1 max-w-[110rem] gap-16 px-5 py-12 md:grid-cols-2 md:gap-x-8 md:px-10 data-[h=on]:flex data-[h=on]:w-max data-[h=on]:max-w-none data-[h=on]:items-center data-[h=on]:gap-0 data-[h=on]:py-8 data-[h=on]:pl-[max(2.5rem,calc((100vw-110rem)/2+2.5rem))] data-[h=on]:pr-[20vw]"
        >
          {rest.map((s, i) => (
            <Panel key={s.no} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
