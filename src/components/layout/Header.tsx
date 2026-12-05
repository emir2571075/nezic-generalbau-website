import Link from "next/link";
import { nav } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

/** Kopfzeile: schwarzer Balken, auf kleinen Bildschirmen ein Menü zum Aufklappen (funktioniert ohne JavaScript). */
export function Header() {
  const links = nav.filter((n) => n.href !== "/#start");
  return (
    <header className="nav">
      <div className="container nav__row">
        <Link className="mark" href="/#start" aria-label="Nezic Generalbauunternehmen, zur Startseite">
          <Logo />
        </Link>
        <nav className="nav__links" aria-label="Hauptnavigation">
          {links.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link className="btn btn--primary nav__cta" href="/#kontakt">
          Projekt anfragen
        </Link>
        <details className="menu">
          <summary>Menü</summary>
          <nav id="mobile-menu" aria-label="Mobile Navigation">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
