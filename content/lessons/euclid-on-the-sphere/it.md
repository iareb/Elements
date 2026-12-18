<!--
Testo italiano della lezione su Euclide sulla sfera. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
N e S sono i poli; M e Q stanno sull'equatore.
-->

# Euclide sulla sfera

## entry spherical-geometry
title: Geometria sulla sfera
search: geometria sferica; sfera; rette sulla sfera; cerchi massimi; Euclide sulla sfera; niente parallele

Sulla sfera le rette sono i cerchi massimi. Alcune proposizioni di Euclide restano vere, altre no: per esempio non esistono parallele, e la somma degli angoli di un triangolo supera 180°.

## section situation
title: Situazione

Una formica cammina su un pallone, sempre dritta, senza mai girare né a destra né a sinistra.

Che cosa le succede, prima o poi?

### more
Torna al punto da cui è partita. Sulla sfera una retta è un cerchio massimo, e un cerchio massimo si chiude su se stesso.

## section try-it
title: Provalo

L'equatore è una retta della sfera. Le altre due rette lo tagliano ad angolo retto, in M e in Q.

## question do-they-meet
never: Mai
once: In un punto
twice: In due punti

Due rette tagliano la stessa retta ad angolo retto. Si incontrano?

### answer
Sì, in due punti: N e S, i due poli. Sono due meridiani. Nel piano due rette perpendicolari alla stessa retta non si incontrano mai. Trascina M e Q: si incontrano sempre lì.

## section postulates
title: I postulati, letti sulla sfera

Sul globo il primo postulato vale, tranne fra punti opposti. Il secondo dà rette lunghe 360°, il terzo raggi fino a 180°. Il quarto resta vero. Il quinto cade: non ci sono parallele.

Trascina P: oltre 90° la circonferenza si stringe attorno al punto opposto ad A.

### more
**1.** Fra due punti passa una retta. Sulla sfera ne passa una sola, tranne quando i due punti sono opposti: allora ne passano infinite.

**2.** Una retta si può prolungare. Sulla sfera si prolunga senza fine, ma si chiude dopo 360°.

**3.** Si può tracciare una circonferenza con qualunque centro e raggio. Qui il raggio arriva al massimo a 180°, e a 90° la circonferenza è un cerchio massimo.

**4.** Gli angoli retti sono tutti uguali. Vale perché la sfera si può girare e ribaltare senza deformarla, e ogni angolo retto si porta su ogni altro.

**5.** Euclide dice quando due rette tagliate da una terza si incontrano: se gli angoli interni da una parte fanno meno di due retti. Sulla sfera si incontrano anche quando fanno esattamente due retti, come i due meridiani di prima.

## section equilateral
title: Il primo triangolo di Euclide

È la costruzione della I.1: due circonferenze di raggio AB, una con centro in A e una con centro in B. Dove si incrociano c'è C, e ABC ha i lati uguali.

## question always-built
always: Sempre
not-too-far: Solo se A e B non sono troppo lontani
never: Mai

Sulla sfera, la costruzione funziona sempre?

### answer
Solo se A e B non sono troppo lontani: fino a 120°. Oltre, le due circonferenze non si incontrano più, e C non c'è. Prova ad allontanare A da B. Heath fa notare che Euclide dà per scontato che le due circonferenze si incontrino: sulla sfera questa ipotesi può fallire.

## section what-stays
title: Che cosa resta vero

Qui AB e AC sono uguali per costruzione. Muovi i punti: gli angoli alla base restano uguali, come nella I.5.

Restano vere anche la I.4, con due lati e l'angolo fra loro, e la I.15, sugli angoli opposti al vertice. Sulla sfera una figura si può spostare, girare e ribaltare senza deformarla, come nel piano: per questo valgono.

## section what-falls
title: Che cosa cade

Le due rette tagliano l'equatore formando angoli alterni uguali, tutti e due retti. Per la I.27 dovrebbero essere parallele. Invece si incontrano: il globo si è girato per mostrarti dove, al Polo Nord.

### more
La I.27 si dimostra con la I.16, sull'angolo esterno, che sulla sfera non vale sempre: nel triangolo con tre angoli retti l'angolo esterno è uguale agli interni opposti, non maggiore. Heath lo notava già: sulle superfici dove le rette tornano su se stesse, la I.16 può fallire.

## section changed
title: Che cosa cambia

Altre proposizioni non cadono del tutto, ma cambiano.

La somma degli angoli di un triangolo, la I.32, supera sempre 180°. Il teorema di Pitagora, la I.47, non vale: il triangolo con tre angoli retti ha tre lati uguali. Sulla sfera vale un'altra formula, con i coseni. L'angolo nel semicerchio, la III.31, è più grande di un retto.

## section history
title: Menelao

Verso l'anno 100 Menelao di Alessandria scrisse la *Sphaerica*: è il testo più antico che conosciamo con la definizione di triangolo sferico. Nel primo libro dimostra per i triangoli della sfera proposizioni come quelle del primo libro degli *Elementi*. In una di queste i tre angoli superano due retti, cosa che nel piano non succede.

## section ships
title: Due navi

Due navi partono dall'equatore, una lontana dall'altra, e puntano tutte e due verso nord. All'inizio le loro rotte sono perpendicolari all'equatore, come due binari.

## question where-meet
never: Non si incontrano mai
pole: Al Polo Nord
depends: Dipende da quanto sono lontane

Se navigano sempre dritte, si incontrano?

### answer
Al Polo Nord, comunque siano lontane all'inizio. Sulla Terra due rotte che partono come binari prima o poi si incontrano, come sulla sfera tutte le rette.
