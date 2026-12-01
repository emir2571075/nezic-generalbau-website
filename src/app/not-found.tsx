import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="blueprint relative flex min-h-[80svh] items-end bg-paper pb-20 pt-40 text-ink">
      <div className="mx-auto w-full max-w-[110rem] px-5 md:px-10">
        <p className="label text-signal">Fehler 404</p>
        <h1 className="display mt-6 text-[clamp(3rem,10vw,10rem)]">Diese Seite<br />gibt es nicht.</h1>
        <div className="mt-12">
          <Button href="/">Zur Startseite</Button>
        </div>
      </div>
    </section>
  );
}
