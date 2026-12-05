import Link from "next/link";
import { nav, site, isPlaceholder } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  const first = site.name.split(" ")[0];
  return (
    <footer className="foot">
      <div className="container">
        <p className="foot__mast" aria-hidden>{first}</p>
        <p className="foot__lede">Koordination und Realisierung anspruchsvoller Bauvorhaben. Ein Ansprechpartner, klare Verantwortung.</p>
        <div className="foot__cols">
          <div>
            <h2>Unternehmen</h2>
            <p>
              {site.name}
              <br />
              {site.legalForm}
              <br />
              Geschäftsführer: {site.ceo}
              <br />
              {site.address.street}
              <br />
              {site.address.zip} {site.address.city}
            </p>
          </div>
          <div>
            <h2>Kontakt</h2>
            <p>
              {isPlaceholder(site.phone) || !site.phoneHref ? site.phone : <a href={`tel:${site.phoneHref}`}>{site.phone}</a>}
              <br />
              {isPlaceholder(site.email) || !site.emailHref ? site.email : <a href={`mailto:${site.emailHref}`}>{site.email}</a>}
            </p>
          </div>
          <div>
            <h2>Navigation</h2>
            <nav aria-label="Fußnavigation">
              <ul>
                {nav
                  .filter((n) => n.href !== "/#start")
                  .map((n) => (
                    <li key={n.href}>
                      <Link href={n.href}>{n.label}</Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="foot__base">
          <p>
            © {year} {site.legalName}
          </p>
          <ul>
            <li><Link href="/impressum">Impressum</Link></li>
            <li><Link href="/datenschutz">Datenschutzerklärung</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
