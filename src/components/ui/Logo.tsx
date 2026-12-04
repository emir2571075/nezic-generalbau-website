import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Typografisches Logo.
 * Bildmarke: abstrahierter Gebäudeschnitt (Geschosse + Kern in Signalorange).
 * Der Name kommt aus src/content/site.ts.
 */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  // Erster Teil des Namens groß (z. B. „Nezic“), der Rest klein darunter
  const [first, ...others] = site.name.split(" ");
  const rest = others.join(" ");
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden>
        <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M1 11.5h20M1 21h20" stroke="currentColor" strokeWidth="1.5" />
        <rect x="21" y="1" width="10" height="30" fill="var(--color-signal)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-[680] uppercase tracking-[-0.01em] [font-variation-settings:'wdth'_115]">
          {first}
        </span>
        {!compact && (
          <span className="label mt-1 !text-[0.58rem] opacity-60">
            {rest ? `${rest} ` : ""}
            {site.legalForm}
          </span>
        )}
      </span>
    </span>
  );
}
