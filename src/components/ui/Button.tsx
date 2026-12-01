"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, FINE_POINTER, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Variant = "primary" | "light" | "outline" | "outline-light";

const styles: Record<Variant, { base: string; fill: string }> = {
  primary: { base: "bg-signal text-paper", fill: "bg-ink" },
  light: { base: "bg-paper text-ink", fill: "bg-signal" },
  outline: { base: "border border-ink/30 text-ink", fill: "bg-ink" },
  "outline-light": { base: "border border-paper/35 text-paper", fill: "bg-paper" },
};
const hoverText: Record<Variant, string> = {
  primary: "group-hover:text-paper",
  light: "group-hover:text-paper",
  outline: "group-hover:text-paper",
  "outline-light": "group-hover:text-ink",
};

type Props = {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  magnetic?: boolean;
  icon?: boolean;
  className?: string;
  onClick?: () => void;
};

/**
 * Button mit Füll-Animation beim Hover und magnetischem Effekt (nur Desktop/Maus).
 */
export function Button({
  children,
  variant = "primary",
  href,
  type = "button",
  disabled,
  magnetic = true,
  icon = true,
  className,
  onClick,
}: Props) {
  const wrap = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!magnetic || !wrap.current) return;
      const mm = gsap.matchMedia();
      mm.add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
        const el = wrap.current!;
        const inner = el.querySelector<HTMLElement>("[data-mag-inner]");
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const ixTo = inner ? gsap.quickTo(inner, "x", { duration: 0.6, ease: "power3.out" }) : null;
        const iyTo = inner ? gsap.quickTo(inner, "y", { duration: 0.6, ease: "power3.out" }) : null;
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          xTo(dx * 0.28);
          yTo(dy * 0.38);
          ixTo?.(dx * 0.12);
          iyTo?.(dy * 0.16);
        };
        const leave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" });
          if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" });
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: wrap, dependencies: [magnetic] }
  );

  const s = styles[variant];
  const classes = cn(
    "group relative inline-flex h-14 items-center gap-3 overflow-hidden px-7 text-[0.95rem] font-medium tracking-[-0.005em] transition-colors duration-500",
    "disabled:cursor-not-allowed disabled:opacity-60",
    s.base,
    className
  );

  const content = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 translate-y-[101%] transition-transform duration-[650ms] ease-[var(--ease-arch)] group-hover:translate-y-0",
          s.fill
        )}
      />
      <span data-mag-inner className={cn("relative z-10 flex items-center gap-3 transition-colors duration-500", hoverText[variant])}>
        {children}
        {icon && (
          <ArrowUpRight
            aria-hidden
            className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-arch)] group-hover:rotate-45"
            strokeWidth={1.75}
          />
        )}
      </span>
    </>
  );

  return (
    <span ref={wrap} className="inline-block will-change-transform">
      {href ? (
        <Link href={href} className={classes} onClick={onClick}>
          {content}
        </Link>
      ) : (
        <button type={type} disabled={disabled} className={classes} onClick={onClick}>
          {content}
        </button>
      )}
    </span>
  );
}
