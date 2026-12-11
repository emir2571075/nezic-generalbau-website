import type { CSSProperties } from "react";
import Link from "next/link";
import { site } from "@/content/site";

const trades = ["Rohbau", "Stahlbau", "Fassade", "Haustechnik", "Elektro", "Ausbau"];

export function Hero() {
  return (
    <section className="hero" id="start" aria-labelledby="hero-title">
      <div className="container grid12 hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title">Wir übernehmen Verantwortung. Wir realisieren Bauprojekte.</h1>
          <p className="lead">Ihr Partner für die professionelle Koordination und Realisierung anspruchsvoller Bauvorhaben.</p>
          <div className="hero__actions">
            <Link className="btn btn--primary" href="/#kontakt">
              Projekt anfragen
            </Link>
            <Link className="btn btn--secondary" href="/#leistungen">
              Unsere Leistungen
            </Link>
          </div>
        </div>
        <figure className="scheme plate" aria-describedby="schema-desc">
          <div className="scheme__box">
            <b>Bauherr</b>
            <span>Auftraggeber</span>
          </div>
          <div className="scheme__link">
            <i aria-hidden />
            <span>1 Vertrag</span>
          </div>
          <div className="scheme__box scheme__gu">
            <b>{site.name.replace("Generalbauunternehmen", "General\u00ADbau\u00ADunternehmen")}</b>
            <span>Generalunternehmer, Koordination</span>
          </div>
          <div className="scheme__fan" aria-hidden>
            <i />
            <i />
            <i />
          </div>
          <ul className="scheme__trades" aria-label="Beteiligte Fachunternehmen">
            {trades.map((t, i) => (
              <li key={t} style={{ "--i": i } as CSSProperties}>
                {t}
              </li>
            ))}
          </ul>
          <figcaption id="schema-desc">
            <strong>Das Prinzip Generalunternehmung.</strong> Der Auftraggeber hat mit dem Generalunternehmer einen Vertragspartner. Dieser beauftragt und koordiniert alle beteiligten Fachunternehmen.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
