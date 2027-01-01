// All interface text lives here, never inline in components.
// Italian first; English arrives with M15 (see docs/roadmap.md).

import type { Language } from './engine/lesson/schema.ts'

/** The language the app is shown in: interface, lessons, citations and sources alike */
export const LANG: Language = 'it'

/** Kilometres on the Earth: whole, with a point between thousands */
const kilometres = new Intl.NumberFormat('it-IT', {
  maximumFractionDigits: 0,
  useGrouping: 'always',
})
const decimal = new Intl.NumberFormat('it-IT', {
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
})

const upToTwo = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 2 })
/** With its true minus, and not −0 for what is 0 but for rounding */
const signed = (n: number) => upToTwo.format(Math.abs(n) < 0.005 ? 0 : n).replace('-', '−')

/** A, B e C */
const listed = (names: string[]) => `${names.slice(0, -1).join(', ')} e ${names.at(-1)}`

export const strings = {
  appName: 'Elements',
  tagline:
    'Lezioni di geometria a passi, dalla realtà quotidiana alle dimostrazioni di Euclide e oltre.',
  version: (v: string) => `Versione ${v}`,
  status: 'Elements è in costruzione: le lezioni in arrivo si aggiungono una alla volta.',
  reportError: 'Segnala un errore',

  // Home
  emblem:
    'Un triangolo con i tre angoli colorati. Gli stessi tre angoli, affiancati al vertice in alto, formano mezzo giro.',
  beginFromZero: 'Parti da zero',
  beginNote:
    'Si comincia da figure, simmetrie e misure; le dimostrazioni vengono dopo. Se le basi le conosci già, apri la tappa che ti interessa.',
  resume: 'Riprendi',
  resumeAt: (title: string) => `Eri arrivato a «${title}».`,
  bookmarks: 'Segnalibri',
  levelsHeading: 'Un argomento, quattro livelli',
  levelsIntro: (title: string) =>
    `Le lezioni vanno dal concreto all’astratto, su quattro livelli. «${title}» li ha tutti: scegli da quale entrare.`,
  enterLevel: (title: string) => `Apri «${title}»`,
  levels: {
    1: {
      name: 'Guardare e riconoscere',
      what: 'Osservi, pieghi, misuri e scopri una proprietà con le mani.',
    },
    2: { name: 'Capire perché', what: 'Ragioni sul disegno, con parole di tutti i giorni.' },
    3: { name: 'Dimostrare', what: 'Segui una dimostrazione a passi, con la ragione di ognuno.' },
    4: {
      name: 'Rigore e oltre',
      what: 'Chiedi quando un risultato vale, e che cosa cambia in altri spazi.',
    },
  },
  /** On a lesson's tile: 1 · 1–4 · 2 e 4 */
  levelRange: (levels: readonly number[]) => {
    const [first, last] = [levels[0], levels.at(-1)]
    if (first === undefined || last === undefined) return ''
    if (first === last) return `Livello ${first}`
    const whole = levels.length > 2 && last - first === levels.length - 1
    return whole ? `Livelli ${first}–${last}` : `Livelli ${levels.join(' e ')}`
  },
  pathHeading: 'Il percorso',
  pathIntro:
    'Le lezioni sono raccolte in tappe. Puoi seguirle in ordine, oppure aprire quella che ti incuriosisce.',
  stageNumber: (n: number) => `Tappa ${n}`,
  stageOf: (n: number, total: number) => `Tappa ${n} di ${total}`,
  /** On the card of a stage: the first lesson not seen whole is in it */
  nextIsHere: 'Prossima lezione',
  lessonsSeen: (seen: number, total: number) =>
    seen === 0
      ? total === 1
        ? '1 lezione'
        : `${total} lezioni`
      : seen === total
        ? 'Vista tutta'
        : seen === 1
          ? `Vista 1 lezione su ${total}`
          : `Viste ${seen} lezioni su ${total}`,
  lessonsToCome: (n: number) => (n === 1 ? '1 lezione in arrivo' : `${n} lezioni in arrivo`),
  stagesBeside: 'Tappe vicine',
  stageBefore: '← Tappa precedente',
  stageAfter: 'Tappa successiva →',
  wholeStage: (title: string) => `Tutte le lezioni della tappa «${title}»`,
  stage: (n: number, title: string) => `Tappa ${n} · ${title}`,
  after: (numbers: number[]) =>
    `dopo ${numbers.length === 1 ? 'la' : 'le'} ${numbers.join(numbers.length === 2 ? ' e ' : ', ').replace(/, (\d+)$/, ' e $1')}`,
  nextOnPath: 'Prossima',

  // The list of topics
  topicsHeading: 'Argomenti',
  topicsFilter: 'Cerca una lezione',
  topicsFound: (n: number) =>
    n === 0 ? 'Nessuna lezione con questo nome.' : n === 1 ? '1 lezione' : `${n} lezioni`,
  searchInConsulta: (query: string) => `Cerca «${query}» in Consulta`,

  mapOpen: 'La mappa: che cosa viene prima di che cosa',
  mapExplain:
    'Ogni lezione sta sotto quelle che le servono: segui le linee verso l’alto per vedere da dove viene. Mancano le lezioni che non citano altre lezioni.',
  lessonSeen: 'vista tutta',
  /** What a lesson rests on and where it is used, read off the citations of the proofs */
  restsOnLessons: 'Si appoggia su',
  usedByLessons: 'Serve per',
  comingSoon: 'In arrivo',
  sectionsSeen: (seen: number, total: number) =>
    seen === 0
      ? `${total} sezioni`
      : seen === total
        ? 'Viste tutte le sezioni'
        : seen === 1
          ? `Vista 1 sezione su ${total}`
          : `Viste ${seen} sezioni su ${total}`,
  seen: 'già vista',

  // Progress
  progressHeading: 'I tuoi progressi',
  progressNote:
    'Sezioni viste, segnalibri e risposte restano solo su questo dispositivo. Per portarli altrove, o per metterli al sicuro, salvali in un file.',
  exportProgress: 'Salva in un file',
  importProgress: 'Carica da un file',
  exportName: (date: string) => `elements-progressi-${date}.json`,
  imported: 'Fatto: i progressi del file si sono aggiunti a quelli che avevi.',
  notProgress: 'Questo file non contiene progressi di Elements. Non è cambiato niente.',
  deleteProgress: 'Cancella tutto',
  deleteQuestion: 'Cancellare sezioni viste, segnalibri e risposte? Non si può annullare.',
  deleteConfirm: 'Sì, cancella',
  deleteCancel: 'No, tieni',
  deleted: 'Progressi cancellati.',

  // A lesson to come
  cardHow: 'Come sarà fatta',
  cardStart: 'Intanto puoi cominciare da qui',
  cardLevels: (levels: readonly number[]) =>
    levels.length === 1 ? `Livello ${levels[0]}` : `Livelli ${levels.join(' e ')}`,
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
  place: (n: number, total: number) => `${n} di ${total}`,
  previousSection: (title: string) => `Sezione precedente: ${title}`,
  nextSection: (title: string) => `Sezione successiva: ${title}`,
  level: (n: number) => `Livello ${n}`,
  layout: 'Disposizione',
  layouts: { side: 'Affiancata', top: 'Figura sopra', classic: 'Classica' },
  openProof: 'Segui la dimostrazione passo per passo',
  steps: 'Passi della dimostrazione',
  step: (n: number, total: number) => `Passo ${n} di ${total}`,
  previous: 'Indietro',
  next: 'Avanti',
  nextLesson: (title: string) => `Prossima lezione: ${title}`,
  addBookmark: 'Aggiungi ai segnalibri',
  removeBookmark: 'Togli dai segnalibri',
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
  globe: 'globo: si gira trascinandolo o con le frecce',
  bowl: 'superficie a ciotola: si gira trascinandola o con le frecce',
  solid: 'figura nello spazio: si gira trascinandola o con le frecce',
  /** In space: to the eye of the scene, and back */
  fromEye: 'Dall’occhio',
  fromOutside: 'Da fuori',
  replay: 'Rivedi',
  /** A step that unrolls: its button, its bar, and where the bar is */
  playActs: 'Riproduci',
  pauseActs: 'Ferma',
  acts: 'Svolgimento del passo',
  act: (n: number, of: number, line: string) => `${n} di ${of}: ${line}`,
  /** Something to touch, for who hears the page: shapes by their place in the list, not to give the answer away */
  target: (kind: string, name: string, n: number) =>
    kind === 'segment'
      ? `Lato ${name}`
      : kind === 'angle'
        ? `Angolo ${name}`
        : kind === 'point'
          ? `Punto ${name}`
          : `Figura ${n}`,
  movablePoint: (name: string) =>
    `Punto ${name}, si può spostare: trascinalo, oppure usa le frecce (con Maiuscole per passi piccoli)`,
  measures: 'Misure della figura',
  /** How many triangles are in a row: two buttons and the number */
  triangles: {
    name: 'Triangoli in fila',
    fewer: 'Un triangolo in meno',
    more: 'Un triangolo in più',
  },
  /** The same, for the faces around a corner */
  faces: {
    name: 'Facce',
    fewer: 'Una faccia in meno',
    more: 'Una faccia in più',
  },
  /** The sliders: how large the sphere is, how much of a tube the sheet makes, and the parts of a wave */
  sliders: {
    radius: { name: 'Raggio della sfera', value: (n: number) => String(n) },
    roll: { name: 'Foglio arrotolato', value: (n: number) => `${n}%` },
    angle: { name: 'Angolo girato', value: (n: number) => `${n}°` },
    mirrors: { name: 'Angolo fra gli specchi', value: (n: number) => `${n}°` },
    alpha: { name: 'Angolo α', value: (n: number) => `${n}°` },
    height: { name: 'Altezza', value: (n: number) => upToTwo.format(n / 10) },
    period: { name: 'Periodo', value: (n: number) => `${n}°` },
    shift: { name: 'Spostamento', value: (n: number) => `${n}°` },
    open: { name: 'Quanto è aperto', value: (n: number) => `${n}%` },
    fold: { name: 'Quanto è chiuso', value: (n: number) => `${n}%` },
    round: { name: 'Quanto è gonfio', value: (n: number) => `${n}%` },
    apart: { name: 'Quanto è smontato', value: (n: number) => `${n}%` },
    factor: { name: 'Ingrandimento', value: (n: number) => `× ${upToTwo.format(n / 10)}` },
  },
  /** A triangle, its area, how far its angles are from 180°, and the second for each unit of the first */
  excess: (value: number) => `somma − 180° = ${decimal.format(value).replace('-', '−')}°`,
  forEachUnit: (value: number) =>
    `(somma − 180°) : area = ${decimal.format(value).replace('-', '−')}°`,
  /** Where a point is, by its two numbers: a semicolon, since the comma is in the numbers */
  coordinates: (name: string, x: number, y: number) => `${name} (${signed(x)}; ${signed(y)})`,
  read: (name: string, value: number) => `${name} = ${signed(value)}`,
  /** Of a solid: vertices, sides, faces, and the first less the second plus the third */
  counted: [
    (n: number) => `vertici ${n}`,
    (n: number) => `spigoli ${n}`,
    (n: number) => `facce ${n}`,
  ],
  gives: (n: number) => ` = ${signed(n)}`,
  around: 'angoli attorno al vertice: ',
  anglesTimes: (count: number, angle: number) =>
    `${count} × ${upToTwo.format(angle)}° = ${upToTwo.format(count * angle)}°`,
  /** Said of points and of lines, on this figure and on any other */
  aligned: (names: string[]) => `${listed(names)}: sulla stessa retta`,
  concurrent: (names: string[]) => `${listed(names)}: per uno stesso punto`,
  measuresNote: 'Misurate su questa figura: non sono una prova.',
  /** Which space to draw, in a section that compares several */
  chooseScene: 'Spazio',
  figureExamples: 'Prova questi casi',
  figureExampleApplied: (label: string) => `Esempio selezionato. ${label}.`,
  resetPositions: 'Posizione iniziale',
  positionsReset: 'Figura riportata alla posizione iniziale.',
  threshold: (name: string, relation: string, value: number, degrees: boolean) =>
    `${name} ${relation} ${upToTwo.format(value)}${degrees ? '°' : ''}`,
  roundedThreshold: 'Il totale visualizzato è arrotondato.',
  roundedToThreshold: (value: number, threshold: number) =>
    decimal.format(value) === decimal.format(threshold),
  length: (name: string, value: number) => `${name} = ${decimal.format(value)}`,
  degrees: (name: string, value: number) => `${name} = ${decimal.format(value)}°`,
  kilometres: (name: string, value: number) => `${name} = ${kilometres.format(value)} km`,
  squareKilometres: (name: string, value: number) => `${name} = ${kilometres.format(value)} km²`,
  /** An area in the hyperbolic plane, as what the angles of a triangle lack */
  defect: (name: string, value: number) => `${name} = ${decimal.format(value)}° di difetto`,
  /** An area on the sphere, as a share of the whole sphere */
  shareOfSphere: (name: string, value: number) => `${name} = ${decimal.format(value)}% della sfera`,
  area: (name: string) => `area ${name}`,
  degenerateKept:
    'In questa posizione la figura si schiaccia o alcuni punti coincidono. Resta la figura di prima. Sposta il punto altrove.',
  oppositeSidesKept:
    'I due punti devono stare da parti opposte della retta. Resta la figura di prima.',
  outsideOpenCircle: 'Il punto deve stare all’interno del cerchio, escluso il bordo.',
  outsideOpenCircleKept:
    'Il punto deve stare all’interno del cerchio, escluso il bordo. Resta la figura di prima.',
  projectionKept:
    'Più punti della guida sono alla stessa distanza. Resta la posizione di prima. Sposta il punto altrove.',
  measuresSuspended:
    'Alcuni punti coincidono o sono allineati. Le misure di angoli e area sono sospese.',
  antipodalMeasuresSuspended:
    'Due punti sono antipodi. Fra loro l’arco minimo non è unico. Le misure di angoli e area sono sospese.',
  cannotConstruct: 'In questa posizione la costruzione non si può fare: resta la figura di prima.',

  // Questions
  predict: 'Prevedi',
  workItOut: 'Calcola',
  options: 'Risposte possibili',
  yourAnswer: 'La tua risposta',
  drawIt: 'Costruisci',
  drawHint:
    'Scegli la riga o il compasso sotto la figura, poi tocca due punti. Con la tastiera: Tab per scegliere un punto, Invio per prenderlo.',
  shownWay: 'Ecco un modo.',
  build: {
    tools: 'Strumenti',
    tool: { segment: 'Riga', line: 'Riga', circle: 'Compasso' },
    first: {
      segment: 'Riga: tocca il primo dei due punti da unire.',
      line: 'Riga: tocca il primo dei due punti per cui passa la retta.',
      circle: 'Compasso: tocca il punto dove metti il centro.',
    },
    second: {
      segment: (a: string) => `Parti da ${a}. Ora tocca il punto da unire.`,
      line: (a: string) => `La retta passa per ${a}. Ora tocca il secondo punto.`,
      circle: (a: string) => `Centro in ${a}. Ora tocca un punto per cui passa il cerchio.`,
    },
    drew: {
      segment: (a: string, b: string) => `Segmento ${a}${b}.`,
      line: (a: string, b: string) => `Retta per ${a} e ${b}.`,
      circle: (a: string, b: string) => `Cerchio di centro ${a} che passa per ${b}.`,
    },
    found: (points: readonly string[]) =>
      points.length === 0
        ? ''
        : points.length === 1
          ? `Nasce il punto ${points[0]}.`
          : `Nascono i punti ${points.slice(0, -1).join(', ')} e ${points.at(-1)}.`,
    /** How many sides of a triangle just closed are equal */
    closed: (name: string, equal: number) =>
      equal === 3
        ? `Il triangolo ${name} ha i tre lati uguali.`
        : equal === 2
          ? `Il triangolo ${name} ha due lati uguali, il terzo no.`
          : `Il triangolo ${name} ha i lati disuguali.`,
    done: (triangle?: { name: string; equal: number }) =>
      `${triangle?.equal === 3 ? `Il triangolo ${triangle.name} ha i tre lati uguali.` : 'La costruzione è finita.'} Trascina i punti di partenza: la costruzione resta giusta.`,
    again: 'Questo c’è già nella figura.',
    undo: 'Togli l’ultima mossa',
    restart: 'Ricomincia',
    show: 'Mostrami',
  },
  pickable: (name: string) => `Punto ${name}`,
  touchIt: 'Tocca nella figura',
  touchHint:
    'Tocca la risposta nella figura. Con la tastiera: Tab per scegliere, Invio per rispondere.',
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
  questionMeasure: (kind: 'angle' | 'segment' | 'polygon' | undefined, value: number, digits = 0) =>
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
  consultaLabel: 'Filtra per termine, sinonimo o proposizione',
  consultaPlaceholder: 'per esempio: equilatero, cerchio, I.1',
  lookupGroups: {
    definition: 'Definizioni',
    postulate: 'Postulati',
    'common-notion': 'Nozioni comuni',
    proposition: 'Proposizioni e teoremi',
  },
  /** How the definitions are sorted, and the headings of the first way */
  sortBy: 'Ordina le definizioni',
  sorts: { topic: 'Per argomento', name: 'Dalla A alla Z', euclid: 'Come in Euclide' },
  topics: {
    lines: 'Punti, linee e superfici',
    angles: 'Angoli',
    triangles: 'Triangoli',
    figures: 'Altre figure',
    circle: 'Cerchio',
    symmetry: 'Simmetrie',
    spaces: 'Spazi e distanze',
    reasoning: 'Ragionamento e dimostrazioni',
  },
  lookupCount: (n: number) => (n === 1 ? '1 voce' : `${n} voci`),
  noResults: 'Nessuna voce corrisponde. Prova con un’altra parola.',
  openCard: 'Lezione in arrivo: leggi la scheda',
  openSection: 'Apri la sezione',
} as const
