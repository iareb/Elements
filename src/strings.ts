// All interface text lives here, never inline in components.
// Italian first; English arrives with M7 (see docs/roadmap.md).

import type { Language } from './engine/lesson/schema.ts'

/** The language the app is shown in: interface, lessons, citations and sources alike */
export const LANG: Language = 'it'

const decimal = new Intl.NumberFormat('it-IT', {
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
})

export const strings = {
  appName: 'Elements',
  tagline:
    'Lezioni di geometria a passi, dalla realtà quotidiana alle dimostrazioni di Euclide e oltre.',
  status:
    'Elements è in costruzione: ci sono le due lezioni di partenza e due proposizioni di Euclide. Le altre arrivano con le prossime tappe.',
  lessonsHeading: 'Lezioni',
  sourceLink: 'Codice sorgente',
  roadmapLink: 'Piano di lavoro',
  home: 'Inizio',
  notFound: 'Questa pagina non esiste',
  notFoundAddress: (address: string) =>
    `Nessuna lezione, sezione o passo all’indirizzo «${address}».`,
  backHome: 'Torna all’inizio',
  switchTheme: { light: 'Passa al tema chiaro', dark: 'Passa al tema scuro' },

  // Reader
  sections: 'Sezioni della lezione',
  level: (n: number) => `Livello ${n}`,
  layout: 'Disposizione',
  layouts: { side: 'Affiancata', top: 'Figura sopra', classic: 'Classica' },
  openProof: 'Segui la dimostrazione passo per passo',
  steps: 'Passi della dimostrazione',
  step: (n: number, total: number) => `Passo ${n} di ${total}`,
  previous: 'Indietro',
  next: 'Avanti',
  nextSection: (title: string) => `Prosegui: ${title}`,
  restsOn: 'Si basa su',
  more: 'Approfondisci',
  close: 'Chiudi',
  /** What a cited result rests on: the parts worth naming, not all of them */
  uses: 'Fra l’altro usa',
  openCitedLesson: 'Apri la lezione',
  given: (title: string) => `Dato: ${title}`,
  assumption: (title: string) => `Ipotesi: ${title}`,
  choice: (title: string) => `Scelta: ${title}`,
  earlierStep: (n: number) => `Passo ${n}`,

  // Figure
  viewControls: 'Vista della figura',
  zoomIn: 'Ingrandisci',
  zoomOut: 'Rimpicciolisci',
  fit: 'Adatta',
  movablePoint: (name: string) =>
    `Punto ${name}, si può spostare: trascinalo, oppure usa le frecce (con Maiuscole per passi piccoli)`,
  measures: 'Misure della figura',
  measuresNote: 'Misurate su questa figura: mostrano un caso, non dimostrano.',
  /** Which space to draw, in a section that compares several */
  chooseScene: 'Spazio',
  length: (name: string, value: number) => `${name} = ${decimal.format(value)}`,
  degrees: (name: string, value: number) => `${name} = ${decimal.format(value)}°`,
  degenerateKept:
    'Così i punti coincidono e la costruzione non si può fare: resta la figura di prima. Sposta il punto altrove.',
  measuresSuspended:
    'I punti sono allineati: il triangolo è degenere, e le misure di angoli e area sono sospese.',
  cannotConstruct: 'In questa posizione la costruzione non si può fare: resta la figura di prima.',

  // Questions
  predict: 'Prevedi',
  workItOut: 'Calcola',
  options: 'Risposte possibili',
  yourAnswer: 'La tua risposta',
  check: 'Controlla',
  notANumber: 'Scrivi un numero, per esempio 65 oppure 65,5.',
  right: 'Giusto.',
  notQuite: 'Non proprio.',
  replyAndAnswer: (reply: string, expected: string) =>
    `Hai scritto ${reply}; la risposta è ${expected}.`,
  tryAgain: 'Riprova da capo',
  questionSuspended:
    'Con il triangolo degenere gli angoli non si possono misurare: sposta un punto per riavere la domanda.',
  questionNoFigure: 'Questa domanda si fa sulla figura, che ora non c’è.',
  /** A measure or a number in a question: up to `digits` decimals, with ° for an angle */
  questionMeasure: (kind: 'angle' | 'segment' | undefined, value: number, digits = 0) =>
    `${new Intl.NumberFormat('it-IT', { maximumFractionDigits: digits }).format(value)}${kind === 'angle' ? '°' : ''}`,

  // Sources and checks
  sourcesAndChecks: 'Fonti e verifiche',
  noFacts: 'Questa sezione non riporta fatti da verificare.',
  checksIntro: 'Voci del registro delle verifiche:',
  checkStatus: {
    checked: 'verificata',
    'checked-with-reserve': 'verificata con riserva',
    'to-check': 'da verificare',
  },
  measuredClaims: (n: number) =>
    n === 1
      ? 'L’affermazione misurata in questa sezione è controllata su 1.000 figure casuali a ogni modifica dei contenuti.'
      : `Le ${n} affermazioni misurate in questa sezione sono controllate su 1.000 figure casuali a ogni modifica dei contenuti.`,
  openSource: 'apri la fonte',

  // Consulta
  consulta: 'Consulta',
  consultaLabel: 'Cerca un termine, un sinonimo o una proposizione',
  consultaPlaceholder: 'per esempio: equilatero, cerchio, I.1',
  noResults: 'Nessun risultato.',
  openSection: 'Apri la sezione',
  noLessonYet: 'Non ha ancora una lezione.',
} as const
