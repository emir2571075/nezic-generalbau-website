import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";

type Props = {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
};

/** Knopf im Formwork-Stil: orange und erhaben (primär) oder eingedrückt (sekundär). */
export function Button({ children, variant = "primary", href, type = "button", disabled, className, onClick }: Props) {
  const cls = cn("btn", variant === "primary" ? "btn--primary" : "btn--secondary", className);
  if (href) {
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} disabled={disabled} aria-busy={disabled ? true : undefined} onClick={onClick}>
      {children}
    </button>
  );
}
