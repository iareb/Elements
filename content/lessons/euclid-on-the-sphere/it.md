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

### explain
Che cosa vuol dire andare dritto, su un pallone? La formica non può uscire dalla superficie. Va dritta se le zampe di destra e quelle di sinistra fanno la stessa strada. Se da una parte ne facessero di più, starebbe girando.

Puoi provare con una striscia stretta di nastro adesivo. Attaccala a un pallone un poco alla volta: se non fa pieghe, sta andando dritta. Continua, e guarda dove ti porta.

### more
Torna al punto da cui è partita. Sulla sfera una retta è un cerchio massimo, e un cerchio massimo si chiude su se stesso.

## section try-it
title: Provalo

L’equatore è una retta della sfera. Le altre due rette lo tagliano ad angolo retto, in M e in Q.

### explain
**Che cosa succede.** Le due rette partono dall’equatore come due binari. Nel piano resterebbero sempre alla stessa distanza. Qui la distanza si stringe appena lasciano l’equatore.

Nessuna delle due ha girato. È la superficie che le porta a incontrarsi.

**Che cosa guardare.** Le due rette e l’equatore chiudono un triangolo con i vertici in M, in Q e in N. Ha già due angoli retti, e quello in N è tutto in più.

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

### explain
**Come si legge un postulato.** È una richiesta: Euclide elenca che cosa ti chiede di accettare prima di cominciare. Per leggerlo sulla sfera cambia una parola, «retta» diventa «cerchio massimo», e guarda se la richiesta si può ancora accettare.

**Che cosa provare.** Il raggio è AP. Allontana P piano: fino a 90° la circonferenza cresce, poi si stringe. Quando il raggio arriva a 180° si è chiusa in un punto solo.

**L’errore da evitare.** Pensare che, caduto un postulato, cada tutto. Restano vere le proposizioni che non hanno bisogno di lui.

### more
**1.** Fra due punti passa una retta. Sulla sfera ne passa una sola, tranne quando i due punti sono opposti: allora ne passano infinite.

**2.** Una retta si può prolungare. Sulla sfera si prolunga senza fine, ma si chiude dopo 360°.

**3.** Si può tracciare una circonferenza con qualunque centro e raggio. Qui il raggio arriva al massimo a 180°, e a 90° la circonferenza è un cerchio massimo.

**4.** Gli angoli retti sono tutti uguali. Vale perché la sfera si può girare e ribaltare senza deformarla, e ogni angolo retto si porta su ogni altro.

**5.** Euclide dice quando due rette tagliate da una terza si incontrano: se gli angoli interni da una parte fanno meno di due retti. Sulla sfera si incontrano anche quando fanno esattamente due retti, come i due meridiani di prima.

## section equilateral
title: Il primo triangolo di Euclide

È la costruzione della I.1: due circonferenze di raggio AB, una con centro in A e una con centro in B. Dove si incrociano c’è C, e ABC ha i lati uguali.

### explain
**Che cosa guardare.** Allontana B da A e tieni d’occhio AB sotto la figura. Vicino a 120° il triangolo si spalanca: i tre lati finiscono quasi sullo stesso cerchio massimo.

**Perché proprio 120°.** Tre lati uguali da 120° fanno 360°, un giro intero. Di più non ci sta.

La costruzione è la stessa di Euclide, riga per riga, e nessuna riga è sbagliata. Manca una cosa che lui non dice: che le due circonferenze si incontrino.

## question always-built
always: Sempre
not-too-far: Solo se A e B non sono troppo lontani
never: Mai

Sulla sfera, la costruzione funziona sempre?

### answer
Solo se A e B non sono troppo lontani: fino a 120°. Oltre, le due circonferenze non si incontrano più, e C non c’è. Prova ad allontanare A da B. Heath fa notare che Euclide dà per scontato che le due circonferenze si incontrino: sulla sfera questa ipotesi può fallire.

## section what-stays
title: Che cosa resta vero

Qui AB e AC sono uguali per costruzione. Muovi i punti: gli angoli alla base restano uguali, come nella I.5.

Restano vere anche la I.4, con due lati e l’angolo fra loro, e la I.15, sugli angoli opposti al vertice. Sulla sfera una figura si può spostare, girare e ribaltare senza deformarla, come nel piano: per questo valgono.

### explain
**Perché resta vera.** Immagina di ribaltare il triangolo, scambiando AB con AC. I due lati sono uguali, quindi il triangolo ricade su se stesso. L’angolo ABC finisce sull’angolo ACB: sono uguali.

In questo ragionamento non ci sono parallele, né rette lunghe quanto vuoi. Basta poter ribaltare la figura, e sulla sfera si può.

**L’errore da evitare.** Restano uguali fra loro, non uguali a quelli del piano: con gli stessi lati, sulla sfera, gli angoli misurano un’altra cosa.

## section what-falls
title: Che cosa cade

Le due rette tagliano l’equatore formando angoli alterni uguali, tutti e due retti. Per la I.27 dovrebbero essere parallele. Invece si incontrano: il globo si è girato per mostrarti dove, al Polo Nord.

### explain
**Cerca il passaggio, non solo il risultato.** Euclide ragiona così: se le due rette si incontrassero, formerebbero un triangolo con un angolo esterno uguale a un angolo interno opposto. La I.16 dice che è impossibile, quindi non si incontrano.

Qui quel triangolo c’è davvero, con i vertici in M, in Q e in N. L’angolo esterno in Q è retto, come quello interno in M.

La I.27 cade perché si appoggia alla I.16. Il resto del ragionamento va bene.

### more
La I.27 si dimostra con la I.16, sull’angolo esterno, che sulla sfera non vale sempre: nel triangolo con tre angoli retti l’angolo esterno è uguale agli interni opposti, non maggiore. Heath lo notava già: sulle superfici dove le rette tornano su se stesse, la I.16 può fallire.

## section changed
title: Che cosa cambia

Altre proposizioni non cadono del tutto, ma cambiano.

La somma degli angoli di un triangolo, la I.32, supera sempre 180°. Il teorema di Pitagora, la I.47, non vale: il triangolo con tre angoli retti ha tre lati uguali. Sulla sfera vale un’altra formula, con i coseni. L’angolo nel semicerchio, la III.31, è più grande di un retto.

### explain
**Cadere e cambiare non sono la stessa cosa.** Una proposizione cade quando non c’è niente da salvare. Cambia quando al suo posto ce n’è un’altra, che le somiglia.

Al posto di «180°» si dice «più di 180°», e quello che avanza misura l’area. Al posto di Pitagora c’è la [formula con i coseni](#/cosines/three-spaces).

**Perché Pitagora non può valere.** Se i tre lati sono uguali, i tre quadrati sono uguali. Nessuno dei tre può essere la somma degli altri due.

Nei triangoli piccoli le differenze quasi spariscono. In un cortile Pitagora funziona, anche se la Terra è rotonda.

## section history
title: Menelao

Verso l’anno 100 Menelao di Alessandria scrisse la *Sphaerica*: è il testo più antico che conosciamo con la definizione di triangolo sferico. Nel primo libro dimostra per i triangoli della sfera proposizioni come quelle del primo libro degli *Elementi*. In una di queste i tre angoli superano due retti, cosa che nel piano non succede.

### explain
I tre angoli che superano due retti non smentiscono Euclide. La I.32 parla di triangoli del piano, Menelao di triangoli della sfera: hanno ragione tutti e due, ognuno sulla sua superficie.

Quando un risultato sembra contraddirne un altro, la prima cosa da controllare è se parlano della stessa cosa.

## section ships
title: Due navi

Due navi partono dall’equatore, una lontana dall’altra, e puntano tutte e due verso nord. All’inizio le loro rotte sono perpendicolari all’equatore, come due binari.

### explain
**Che cosa inganna.** All’inizio le due rotte sembrano davvero due binari: vicino all’equatore si avvicinano pochissimo. Poi sempre di più. A 60° di latitudine, lungo il parallelo, la distanza è già la metà di quella di partenza.

Nessuno ha toccato il timone. Chi sta su una nave non si accorge di niente, finché non vede arrivare l’altra.

**Che cosa cambia con la distanza.** Se partono più lontane arrivano al polo da direzioni più diverse. Ma ci arrivano lo stesso, tutte e due.

## question where-meet
never: Non si incontrano mai
pole: Al Polo Nord
depends: Dipende da quanto sono lontane

Se navigano sempre dritte, si incontrano?

### answer
Al Polo Nord, comunque siano lontane all’inizio. Sulla Terra due rotte che partono come binari prima o poi si incontrano, come sulla sfera tutte le rette.

Si può fare in modo che si incontrino tutte anche nel piano: basta aggiungere [un punto per ogni direzione](#/points-at-infinity).
