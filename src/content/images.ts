/**
 * BILDER
 * ─────────────────────────────────────────────────────────────
 * Alle Bilder sind SYMBOLBILDER von Unsplash (https://unsplash.com).
 * Sie stehen unter der Unsplash-Lizenz, die eine kostenlose, auch
 * kommerzielle Nutzung ohne Namensnennung erlaubt
 * (https://unsplash.com/license).
 *
 * Wichtig:
 * – Die Bilder zeigen KEINE Projekte des Unternehmens und sind auf der
 *   Website als „Symbolbild" gekennzeichnet.
 * – Sobald eigene Projektfotos vorliegen, hier einfach die Adresse
 *   austauschen (z. B. "/bilder/projekt-1.jpg" für Dateien im Ordner
 *   /public/bilder).
 * – Vor Veröffentlichung jedes Bild einmal auf Unsplash prüfen.
 */

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=2400`;

export type SiteImage = { src: string; alt: string };

export const images = {
  hero: {
    src: u("1527335988388-b40ee248d80c"),
    alt: "Stahlskelett eines Neubaus mit Turmdrehkran",
  },
  company: {
    src: u("1522743791393-522312deeebf"),
    alt: "Monolithischer Baukörper aus Sichtbeton",
  },
  companyDetail: {
    src: u("1520587393050-c5298e1a8486"),
    alt: "Treppenhaus aus Beton mit Lichteinfall",
  },
  statement: {
    src: u("1485083269755-a7b559a4fe5e"),
    alt: "Mehrere Turmdrehkräne über einer innerstädtischen Baustelle",
  },
  partner: {
    src: u("1600965581129-eef8a214ec9d"),
    alt: "Bauarbeiter mit Schutzhelm auf einem Rohbau",
  },
  contact: {
    src: u("1503387837-b154d5074bd2"),
    alt: "Hand mit Bleistift auf einer technischen Bauzeichnung",
  },
  strip: [
    { src: u("1535732759880-bbd5c7265e3f"), alt: "Turmdrehkran in Untersicht" },
    { src: u("1546414701-81cc6963c67f"), alt: "Gebäude aus grauem Beton" },
    { src: u("1621831337122-428c07cda1bf"), alt: "Stahlrahmenkonstruktion vor hellem Himmel" },
    { src: u("1565626424178-c699f6601afd"), alt: "Betonblöcke in Schwarz-Weiß" },
    { src: u("1497366754035-f200968a6e72"), alt: "Flur mit Glastrennwänden in einem Bürogebäude" },
  ],
} satisfies Record<string, SiteImage | SiteImage[]>;
