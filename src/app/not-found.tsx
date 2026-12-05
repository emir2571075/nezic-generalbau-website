import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="missing">
      <div className="container">
        <p>Fehler 404</p>
        <h1>Diese Seite gibt es nicht.</h1>
        <Button href="/">Zur Startseite</Button>
      </div>
    </section>
  );
}
