import { services } from "@/content/services";

const plain = (s: string) => s.replace(/­/g, "");

export function Services() {
  return (
    <section className="section band" id="leistungen" aria-labelledby="services-title">
      <div className="container grid12">
        <div className="services__head">
          <div>
            <h2 id="services-title">Vom ersten Plan bis zur Schlüssel{"­"}übergabe.</h2>
            <p className="lead">Unser Leistungsspektrum deckt die Realisierung von Bauvorhaben ganzheitlich ab. Jede Leistung ist einzeln beauftragbar. Ihre Stärke entfalten sie im Zusammenspiel.</p>
            <nav className="svc-index" aria-label="Leistungen im Überblick">
              <ul>
                {services.map((s) => (
                  <li key={s.no}>
                    <a href={`#svc-${s.no}`}>{plain(s.title)}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="services__list">
          {services.map((s) => (
            <article className="svc" id={`svc-${s.no}`} key={s.no}>
              <h3>{s.title}</h3>
              <div>
                <p>{s.lead}</p>
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
