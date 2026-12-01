import { cn } from "@/lib/cn";

/** Redaktionelle Kennzeichnung einer Sektion: "01 — Unternehmen" */
export function SectionLabel({ no, children, className }: { no: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("label flex items-center gap-3", className)} data-reveal-fade>
      <span className="text-signal">{no}</span>
      <span aria-hidden className="h-px w-10 bg-current opacity-40" />
      <span className="opacity-70">{children}</span>
    </div>
  );
}
