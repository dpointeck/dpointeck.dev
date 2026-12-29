import flotti from './images/flotti.png'
import tika from './images/tika.png'

export const projects = [
  {
    id: 'flotti',
    name: 'Flotti',
    stack: ['Blood', 'SQLite', 'Astro'],
    url: 'https://www.useflotti.com',
    image: flotti,
    en: {
      tagline: 'Invoices for people who work alone',
      text: 'A Mac app for everyone who works alone or is just starting out. It writes invoices, keeps track of who still owes you money and knows the Austrian rules for small businesses. Your data stays on your Mac, and you pay once instead of every month.',
      alt: 'The list of invoices in Flotti, with open, overdue and paid ones',
    },
    de: {
      tagline: 'Rechnungen für alle, die allein arbeiten',
      text: 'Eine Mac-App für alle, die allein arbeiten oder gerade anfangen. Sie schreibt Rechnungen, merkt sich, wer dir noch Geld schuldet, und kennt die Kleinunternehmerregelung. Deine Daten bleiben auf deinem Mac, und du zahlst einmal statt jeden Monat.',
      alt: 'Die Rechnungsliste in Flotti mit offenen, überfälligen und bezahlten Rechnungen',
    },
  },
  {
    id: 'tika',
    name: 'Tika',
    stack: ['Kotlin', 'Ktor', 'PostgreSQL', 'SvelteKit'],
    image: tika,
    en: {
      tagline: 'The whole practice in one place',
      text: 'Practice software for physiotherapists who run their own practice: appointments, patients, treatment notes and invoices. Tika suggests a sensible way to work and gets out of the way when a practice does things differently.',
      alt: 'A week in the calendar of Tika, with the appointments of a practice',
    },
    de: {
      tagline: 'Die ganze Praxis an einem Ort',
      text: 'Praxissoftware für Physiotherapeutinnen und Physiotherapeuten mit eigener Praxis: Termine, Patienten, Behandlungsnotizen und Honorarnoten. Tika schlägt einen sinnvollen Ablauf vor und steht nicht im Weg, wenn eine Praxis es anders macht.',
      alt: 'Eine Woche im Kalender von Tika mit den Terminen einer Praxis',
    },
  },
]
