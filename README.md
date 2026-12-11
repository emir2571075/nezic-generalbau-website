# Website – Nezic Generalbauunternehmen GmbH i. G.

Unternehmenswebsite für einen Generalunternehmer. Gebaut mit Next.js, React, TypeScript, Tailwind CSS und GSAP.

---

## 1. Vor der Veröffentlichung: Was noch ergänzt werden muss

Alle fehlenden Angaben stehen auf der Website in **eckigen Klammern**, z. B. `[Telefonnummer]`.
Fast alles wird an **einer einzigen Stelle** geändert: in der Datei `src/content/site.ts`.

| Was | Wo ändern |
|---|---|
| Registergericht, HRB-Nr., USt-IdNr. | `src/content/site.ts` |
| „i. G." entfernen (nach Eintragung ins Handelsregister) | `src/content/site.ts` → `LEGAL_FORM` |
| Foto des Geschäftsführers (Emir Nezic) | `src/components/sections/Company.tsx` (Abschnitt „Geschäftsführung", siehe Kommentar) |
| Persönliches Statement des Geschäftsführers | `src/components/sections/Company.tsx` |
| **Leistungen bestätigen** (sind nur Vorschläge) | `src/content/services.ts` |
| Vorteile für Nachunternehmer bestätigen | `src/components/sections/Partner.tsx` → `offers` |
| Hosting-Anbieter, E-Mail-Anbieter, Stand | `src/app/datenschutz/page.tsx` |
| Eigene Projektfotos statt Symbolbilder | `src/content/images.ts` und `src/content/services.ts` |

> ⚖️ **Impressum und Datenschutzerklärung** sind Muster, passend zur Technik dieser Website. Bitte vor dem Livegang rechtlich prüfen lassen.

> 📷 **Bilder:** Alle Fotos sind Symbolbilder von Unsplash (Unsplash-Lizenz, kommerziell nutzbar). Sie sind auf der Seite als „Symbolbild" gekennzeichnet. Bitte jedes Bild vor Veröffentlichung einmal ansehen und durch eigene Fotos ersetzen, sobald vorhanden.

---

## 2. ⚠ Funktionen, die Zugangsdaten benötigen

| Funktion | Was wird benötigt | Ohne Zugangsdaten |
|---|---|---|
| **Formulare** (Projektanfrage, Nachunternehmer) | nichts – laufen über **Netlify Forms** | Anfragen erscheinen im Netlify-Dashboard unter „Forms“; E-Mail-Benachrichtigung dort unter „Notifications“ einschalten |
| **Hosting / eigene Domain** | Server oder Hosting-Konto + Domain | Website ist nur lokal sichtbar |

Die SMTP-Daten (Server, Benutzername, Passwort) bekommen Sie von Ihrem E-Mail-Anbieter (z. B. IONOS, Strato, Microsoft 365, Google Workspace). Sie werden in eine Datei `.env.local` eingetragen – eine Vorlage liegt bei: `.env.example`.

---

## 3. Website auf dem eigenen Computer starten

Voraussetzung: **Node.js** (Version 20 oder neuer) – kostenlos auf https://nodejs.org

Im Projektordner nacheinander ausführen:

```bash
npm install
npm run dev
```

Dann im Browser öffnen: http://localhost:3000

Im Entwicklungsmodus werden Formulare **nicht** versendet, sondern im Terminal angezeigt.

---

## 4. Konfiguration (E-Mail-Versand)

1. Datei `.env.example` kopieren und die Kopie `.env.local` nennen.
2. Die Werte eintragen:

```
SITE_URL=https://www.ihre-domain.de
SMTP_HOST=smtp.ihr-anbieter.de
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=website@ihre-domain.de
SMTP_PASS=ihr-passwort
MAIL_FROM="Website <website@ihre-domain.de>"
MAIL_TO_PROJECTS=anfragen@ihre-domain.de
MAIL_TO_PARTNERS=partner@ihre-domain.de
```

Die Datei `.env.local` enthält Passwörter – **niemals** weitergeben oder hochladen.

---

## 5. Veröffentlichen

Die Website braucht einen Hoster, der **Node.js** unterstützt (wegen der Formulare).

**Variante A – Vercel (am einfachsten)**
1. Projekt bei GitHub hochladen.
2. Auf https://vercel.com mit GitHub anmelden → „New Project" → Projekt auswählen.
3. Unter „Environment Variables" die Werte aus Abschnitt 4 eintragen.
4. „Deploy" klicken. Danach unter „Domains" die eigene Domain verbinden.

> Hinweis Datenschutz: Bei Vercel (USA) ist ein Auftragsverarbeitungsvertrag nötig. Für Hosting in Deutschland eignet sich Variante B.

**Variante B – Eigener Server / VPS in Deutschland (z. B. Hetzner, IONOS)**
```bash
npm install
npm run build
npm run start        # startet auf Port 3000
```
Davor einen Webserver (z. B. Nginx oder Caddy) mit HTTPS-Zertifikat schalten und Anfragen an Port 3000 weiterleiten. Für Dauerbetrieb z. B. `pm2` verwenden.

---

## 6. Technische Übersicht

```
src/
├─ app/
│  ├─ page.tsx               Startseite (setzt die Sektionen zusammen)
│  ├─ layout.tsx             Grundgerüst, SEO, strukturierte Daten (JSON-LD)
│  ├─ template.tsx           Sanfte Seitenübergänge
│  ├─ impressum/ datenschutz/ Rechtsseiten
│  ├─ api/anfrage/           Formular-Endpunkt Projektanfrage
│  ├─ api/partner/           Formular-Endpunkt Nachunternehmer
│  └─ sitemap.ts robots.ts   Suchmaschinen
├─ components/
│  ├─ layout/                Header, Mobilmenü, Footer, Preloader, Scroll-Fortschritt, Smooth Scroll
│  ├─ sections/              Hero, Unternehmen, Leistungen, Projektablauf, Partner, Kontakt …
│  ├─ forms/                 Formularfelder, Upload, Versandlogik
│  └─ ui/                    Logo, Button (magnetisch), Bild-Enthüllung, Raster, Text-Animation
├─ content/                  ALLE Texte, Daten und Bilder (hier wird gepflegt)
└─ lib/                      GSAP-Setup, Validierung, Sicherheit, E-Mail-Versand
```

**Sicherheit & Datenschutz**
- Serverseitige Prüfung aller Formularfelder (zod), deutsche Fehlermeldungen
- Spam-Schutz ohne externe Dienste: Honeypot-Feld, Zeitfalle, Link-Spam-Filter, Rate-Limit pro IP
- Nur Anfragen von der eigenen Domain werden angenommen
- Datei-Uploads: max. 3 Dateien, je 10 MB; Prüfung des echten Dateiinhalts (PDF, JPG, PNG, DWG); Dateien werden **nicht** auf dem Server gespeichert, nur per E-Mail weitergeleitet
- Sicherheits-Header (CSP, HSTS, X-Frame-Options u. a.)
- Keine Cookies, keine Tracker, Schriften lokal eingebunden, Bilder werden über den eigenen Server ausgeliefert (der Browser kontaktiert keine Drittanbieter)

**Barrierearmut**
- „Zum Inhalt springen"-Link, Tastaturbedienung, sichtbarer Fokus
- Alle Animationen werden bei der Systemeinstellung „Bewegung reduzieren" abgeschaltet
- Formulare mit Beschriftungen, Fehlermeldungen werden vorgelesen

**Hinweis Rate-Limit:** Das Limit wird im Arbeitsspeicher gehalten. Das genügt für einen einzelnen Server. Bei Hosting auf mehreren Instanzen (z. B. Vercel bei viel Verkehr) wirkt es pro Instanz.

---

## 7. Befehle

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsmodus |
| `npm run build` | Produktionsversion erstellen |
| `npm run start` | Produktionsversion starten |
| `npm run typecheck` | TypeScript-Prüfung |
