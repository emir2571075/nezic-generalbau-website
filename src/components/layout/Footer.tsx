"use client";

import Link from "next/link";
import { useRef } from "react";
import { nav, site, isPlaceholder } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-foot-word]", {
          yPercent: 100,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
        gsap.from("[data-foot-line]", {
          scaleX: 0,
          duration: 1.6,
          ease: "expo.inOut",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 85%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const year = new Date().getFullYear();
  const wordmark = site.name.replace(/[[\]]/g, "");

  return (
    <footer ref={root} className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[110rem] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-8 max-w-sm text-paper/60">
              Koordination und Realisierung anspruchsvoller Bauvorhaben. Ein Ansprechpartner, klare Verantwortung.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="label mb-5 text-paper/40">Unternehmen</h2>
            <address className="not-italic leading-relaxed text-paper/80">
              {site.name}
              <br />
              {site.legalForm}
              <br />
              Geschäftsführer: {site.ceo}
              <br />
              {site.address.street}
              <br />
              {site.address.zip} {site.address.city}
            </address>
          </div>

          <div className="md:col-span-2">
            <h2 className="label mb-5 text-paper/40">Kontakt</h2>
            <ul className="space-y-1 text-paper/80">
              <li>
                {isPlaceholder(site.phone) || !site.phoneHref ? (
                  site.phone
                ) : (
                  <a className="link-line" href={`tel:${site.phoneHref}`}>{site.phone}</a>
                )}
              </li>
              <li>
                {isPlaceholder(site.email) || !site.emailHref ? (
                  site.email
                ) : (
                  <a className="link-line" href={`mailto:${site.emailHref}`}>{site.email}</a>
                )}
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="label mb-5 text-paper/40">Navigation</h2>
            <ul className="space-y-1 text-paper/80">
              {nav.slice(1).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-line">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-foot-line className="mt-20 h-px origin-left bg-paper/15" />

        <div className="overflow-hidden py-6 [container-type:inline-size] md:py-10" aria-hidden>
          <div
            data-foot-word
            className="display select-none whitespace-nowrap text-paper/[0.07]"
            style={{ fontSize: `min(16rem, calc(100cqw / ${(wordmark.length * 0.66).toFixed(2)}))` }}
          >
            {wordmark}
          </div>
        </div>

        <div data-foot-line className="h-px origin-left bg-paper/15" />
        <div className="flex flex-col gap-4 py-8 text-sm text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.legalName}</p>
          <ul className="flex gap-8">
            <li><Link href="/impressum" className="link-line">Impressum</Link></li>
            <li><Link href="/datenschutz" className="link-line">Datenschutzerklärung</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
