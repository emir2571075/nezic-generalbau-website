import { site } from "@/content/site";

/**
 * Logo: Bildmarke (abstrahierter Gebäudeschnitt, Kern in Orange) und Name.
 * Der Name kommt aus src/content/site.ts.
 */
export function Logo({ compact = false }: { compact?: boolean }) {
  const [first, ...others] = site.name.split(" ");
  const rest = others.join(" ");
  return (
    <>
      <svg viewBox="0 0 32 32" aria-hidden>
        <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M1 11.5h20M1 21h20" stroke="currentColor" strokeWidth="1.5" />
        <rect x="21" y="1" width="10" height="30" fill="var(--color-accent)" />
      </svg>
      <span>
        <span className="mark__name">{first}</span>
        {!compact && (
          <span className="mark__legal">
            {rest ? `${rest} ` : ""}
            {site.legalForm}
          </span>
        )}
      </span>
    </>
  );
}
