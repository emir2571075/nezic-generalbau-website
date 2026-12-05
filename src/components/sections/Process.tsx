import { process } from "@/content/services";

export function Process() {
  return (
    <section className="section" id="projektablauf" aria-labelledby="process-title">
      <div className="container">
        <div className="grid12 process__head">
          <h2 id="process-title">Sechs Schritte. Ein klarer Weg.</h2>
          <p className="lead">
            Jedes Bauvorhaben folgt einem nachvollziehbaren Ablauf, von der ersten Abstimmung bis zur Fertigstellung. Sie wissen jederzeit, wo Ihr Projekt steht und was als Nächstes passiert.
          </p>
        </div>
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.no}>
              <span className="steps__n" aria-hidden>
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
