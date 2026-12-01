"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { gsap, useGSAP, MOTION_OK, onIntroComplete } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [solid, setSolid] = useState(!isHome);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const toggleBtn = useRef<HTMLButtonElement>(null);

  // Kopfzeile: transparent über dem Hero, danach hell; blendet sich beim Runterscrollen aus
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const heroEnd = isHome ? window.innerHeight * 0.85 : 10;
      setSolid(!isHome || y > heroEnd);
      setHidden(y > last && y > window.innerHeight * 0.6);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // Eingangsanimation der Navigation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-head-item]", header.current);
        gsap.set(items, { yPercent: -120, opacity: 0 });
        return onIntroComplete(() => {
          gsap.to(items, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.06, ease: "expo.out", delay: 0.5 });
        });
      });
      return () => mm.revert();
    },
    { scope: header }
  );

  // Mobiles Menü: Timeline aufbauen
  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
        .set(menu.current, { visibility: "visible" })
        .fromTo(menu.current, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: reduced ? 0.01 : 0.9 })
        .fromTo(
          "[data-menu-link]",
          { yPercent: 110 },
          { yPercent: 0, duration: reduced ? 0.01 : 0.9, stagger: 0.05, ease: "expo.out" },
          reduced ? 0 : 0.35
        )
        .fromTo("[data-menu-meta]", { opacity: 0 }, { opacity: 1, duration: 0.6 }, reduced ? 0 : 0.6)
        .fromTo("[data-menu-line]", { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.01 : 1, stagger: 0.04, ease: "expo.out" }, reduced ? 0 : 0.3);
    },
    { scope: menu }
  );

  useEffect(() => {
    if (!tl.current) return;
    const lenis = getLenis();
    if (open) {
      tl.current.timeScale(1).play();
      lenis?.stop();
      document.body.style.overflow = "hidden";
      const first = menu.current?.querySelector<HTMLElement>("a");
      window.setTimeout(() => first?.focus(), 400);
    } else {
      tl.current.timeScale(1.6).reverse();
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleBtn.current?.focus();
      }
      // Einfache Fokusfalle
      if (e.key === "Tab" && menu.current) {
        const items = Array.from(menu.current.querySelectorAll<HTMLElement>("a, button"));
        const all = toggleBtn.current ? [toggleBtn.current, ...items] : items;
        const idx = all.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault();
          all[all.length - 1]?.focus();
        } else if (!e.shiftKey && idx === all.length - 1) {
          e.preventDefault();
          all[0]?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const dark = !solid && !open; // helle Schrift über dem Hero
  const textColor = open ? "text-paper" : dark ? "text-paper" : "text-ink";

  return (
    <>
      <header
        ref={header}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-700 ease-[var(--ease-arch)]",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          solid && !open ? "border-b border-ink/10 bg-paper/95 backdrop-blur-sm" : "border-b border-transparent bg-transparent"
        )}
      >
        <div className={cn("mx-auto flex h-[4.5rem] max-w-[110rem] items-center justify-between px-5 md:h-20 md:px-10", textColor)}>
          <Link href="/#start" aria-label={`${site.legalName} – zur Startseite`} className="relative z-10" data-head-item>
            <Logo />
          </Link>

          <nav aria-label="Hauptnavigation" className="hidden xl:block">
            <ul className="flex items-center gap-8">
              {nav.map((item, i) => (
                <li key={item.href} data-head-item>
                  <Link href={item.href} className="group flex items-baseline gap-1.5 text-[0.9rem]">
                    <span className="label !text-[0.6rem] opacity-50">0{i + 1}</span>
                    <span className="link-line pb-0.5">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block" data-head-item>
              <Button href="/#kontakt" variant={dark ? "light" : "primary"} className="!h-12 !px-5">
                Projekt anfragen
              </Button>
            </div>
            <button
              ref={toggleBtn}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Menü schließen" : "Menü öffnen"}
              className="relative z-10 flex h-12 w-12 items-center justify-center xl:hidden"
              data-head-item
            >
              <span className="relative block h-3 w-7" aria-hidden>
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-[var(--ease-arch)]",
                    open && "translate-y-[5px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 right-0 h-[1.5px] bg-current transition-all duration-500 ease-[var(--ease-arch)]",
                    open ? "w-full -translate-y-[5px] -rotate-45" : "w-2/3"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobiles Vollbild-Menü */}
      <div
        id="mobile-menu"
        ref={menu}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        aria-hidden={!open}
        inert={!open}
        className="invisible fixed inset-0 z-40 flex flex-col bg-ink text-paper xl:hidden"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        <div className="blueprint pointer-events-none absolute inset-0 text-paper" aria-hidden />
        <nav aria-label="Mobile Navigation" className="relative flex flex-1 flex-col justify-center px-5 pt-24 md:px-10">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} className="relative">
                <span data-menu-line aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-paper/15" />
                <div className="overflow-hidden">
                  <Link
                    href={item.href}
                    data-menu-link
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between py-3 md:py-4"
                  >
                    <span className="display text-[clamp(2.2rem,9vw,4.5rem)] transition-colors duration-300 group-hover:text-signal">
                      {item.label}
                    </span>
                    <span className="label text-paper/40">0{i + 1}</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </nav>
        <div data-menu-meta className="relative flex flex-col gap-6 px-5 pb-8 md:flex-row md:items-end md:justify-between md:px-10">
          <div className="label text-paper/50">
            {site.address.street}
            <br />
            {site.address.zip} {site.address.city}
          </div>
          <Button href="/#kontakt" variant="primary" onClick={() => setOpen(false)}>
            Projekt anfragen
          </Button>
        </div>
      </div>
    </>
  );
}
