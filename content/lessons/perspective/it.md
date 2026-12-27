<!--
Testo italiano della lezione sulla prospettiva. Ogni blocco comincia con "## <tipo> <id>", come in
lesson.yaml. A′ è l'immagine di A sul vetro.
-->

# La finestra del pittore

## entry projection
title: Proiezione da un punto
search: proiezione centrale; prospettiva; proiettare; immagine; punto di vista

Da un punto O, l’occhio, si guarda una figura attraverso un foglio. L’immagine di un punto P è il punto Q in cui la retta OP attraversa il foglio.

## entry vanishing-point
title: Punto di fuga
search: prospettiva; binari; rette parallele; orizzonte; linea dell’orizzonte

Il punto del disegno verso cui vanno le immagini di tutte le rette parallele a una certa direzione. Si trova guardando dall’occhio proprio in quella direzione.

## given rails
title: due binari paralleli, un occhio e un vetro

I binari AB e CD sono paralleli e vanno via dritti sul terreno piano. Il vetro sta in piedi fra l’occhio O e la ferrovia.

## assumption sheets-share-a-line
title: due fogli che si tagliano hanno in comune una retta

Prendi due fogli piani, che continuano senza fine. Se si incontrano e non sono lo stesso foglio, i punti che hanno in comune formano una retta.

## section situation
title: Situazione

Sei in fondo a un binario dritto e guardi lontano. Le due rotaie sembrano avvicinarsi, e all’orizzonte si toccano.

Se ci cammini sopra, però, la distanza fra le rotaie è sempre la stessa. Il treno ci passa. Che cosa vedi, allora?

### explain
Non è un errore degli occhi. Anche una macchina fotografica disegna le rotaie che si avvicinano.

In questa lezione guardiamo da fuori come nasce quel disegno: dove sta l’occhio, dove sta il foglio, e quali linee li uniscono alla ferrovia.

## section glass
title: Una lastra di vetro

Metti una lastra di vetro fra l’occhio O e la ferrovia. Guardi il punto P di una rotaia: la linea dall’occhio a P attraversa il vetro in un punto, Q.

Con un pennarello segna Q sul vetro. È l’**immagine** di P.

### explain
La figura è nello spazio: trascinala con un dito per girarle intorno. P si può spostare lungo la rotaia, e Q lo segue.

Se segni così ogni punto, sul vetro resta un disegno. Chi guarda dal punto O vede le linee del disegno proprio sopra le cose vere.

Le linee punteggiate sono quelle che passano dietro qualcosa.

## question far-away
down: Scende verso il bordo in basso
up: Sale
still: Resta dov’è

P si allontana lungo la rotaia. Che cosa fa la sua immagine Q sul vetro?

### answer
Sale, ma sempre più piano. Sposta P e guarda: i primi passi muovono Q di molto, gli ultimi quasi per niente.

Per guardare un punto lontano per terra alzi un po’ lo sguardo. Più il punto è lontano, meno devi alzarlo ancora.

## section from-the-eye
title: Dall’occhio

Ora sei al posto di O. Vedi quello che vede il pittore: il bordo del vetro è la cornice, e le rotaie si avvicinano.

Con il pulsante «Da fuori» esci dall’occhio, con «Dall’occhio» ci torni.

### explain
Guarda bene il passaggio da una vista all’altra. Le rotaie non si muovono: cambia solo il posto da cui le guardi.

Da qui P e Q sono uno sopra l’altro. È giusto così, perché O, Q e P stanno sulla stessa linea.

Anche le traversine sono tutte lunghe uguali, eppure sul vetro si accorciano e si infittiscono.

## section statement
title: Che cosa cambia e che cosa resta

Nel disegno le lunghezze cambiano: AB e BC sono uguali, A′B′ e B′C′ no.

Una cosa però resta: **se tre punti sono in fila, anche le loro immagini sono in fila**. Una linea dritta resta dritta.

### explain
Sposta A e C sul terreno. B resta sempre a metà strada, ma la sua immagine B′ no.

Ecco che cosa si perde e che cosa si salva:

- **cambiano** le lunghezze, gli angoli, le metà, e il fatto di essere parallele;
- **restano** le linee dritte, i punti che ci stanno sopra, e i punti in cui due linee si incrociano.

Tutta la geometria di questa tappa parla solo di quello che resta. Si chiama **geometria proiettiva**.

### more
C’è un caso in cui il disegno non deforma: quando il foglio che guardi è parallelo al vetro. Allora l’immagine è soltanto [più piccola](#/similarity/similar), con gli stessi angoli.

## section proof
title: Perché i binari si incontrano

Le immagini di due rette parallele vanno verso uno stesso punto del vetro, V. È il loro **punto di fuga**.

Basta trovare il punto giusto da guardare: quello dritto davanti a te, nella direzione dei binari.

### explain
L’idea è di non ragionare su un punto alla volta. Prendiamo tutte insieme le linee che dall’occhio vanno a una rotaia: formano un foglio.

## step sheet
title: Tutti gli sguardi verso una rotaia

Guarda la rotaia AB da cima a fondo. Le linee dall’occhio ai suoi punti stanno tutte su un foglio piano: quello che passa per O e per la rotaia.

### explain
Il triangolo OAB ne mostra una parte. Il foglio continua oltre, come continua la rotaia.

È come un ventaglio: ogni stecca è uno sguardo, e il ventaglio aperto è piatto.

## step cut
title: Il foglio taglia il vetro

Quel foglio e il vetro si tagliano lungo una retta. Lì sopra cadono le immagini di tutti i punti della rotaia: AB′ è l’immagine di AB.

### explain
È per questo che una linea dritta resta dritta nel disegno. Non dipende dai binari: vale per ogni retta che non passa per l’occhio.

Il punto A sta già sul vetro, quindi è l’immagine di sé stesso.

## step both
title: Lo stesso per l’altra rotaia

Anche la rotaia CD ha il suo foglio, e il suo taglio sul vetro: CD′. I due fogli hanno in comune l’occhio O, quindi si tagliano anche loro lungo una retta che passa per O.

### explain
Quale retta è? Gira la figura e prova a indovinare. È la domanda che decide tutto, e il prossimo passo risponde.

## step ahead
title: Lo sguardo dritto davanti

Dall’occhio traccia la retta parallela ai binari. Attraversa il vetro in V.

Due rette parallele stanno su uno stesso foglio. Quindi questa retta sta nel foglio di AB, e sta anche in quello di CD: è proprio la retta che i due fogli hanno in comune.

### explain
Il foglio che contiene O e la rotaia AB è uno solo. La parallela ad AB per O sta su un foglio con AB, e quel foglio passa per O: è lo stesso.

Con CD il ragionamento non cambia, perché una parallela ad AB è parallela anche a CD.

## step meeting
title: Si incontrano in V

V sta sul vetro e sta nel foglio di AB. Quindi sta sulla retta che contiene l’immagine AB′. Per lo stesso motivo sta su quella che contiene CD′.

Le immagini dei due binari, prolungate, passano tutte e due per V.

### explain
Dei binari abbiamo usato una cosa sola: la direzione. Se ci fosse un terzo binario parallelo ai primi due, anche la sua immagine andrebbe verso V.

## step never
title: Un punto che non è di nessuno

Nessun punto dei binari si vede in V. Per vederlo lì dovrebbe stare sulla retta OV, che ai binari è parallela e non li incontra.

L’immagine di un punto che si allontana si avvicina a V quanto vuoi, senza arrivarci.

### explain
Nel disegno invece V c’è: è un punto del vetro come gli altri, e puoi segnarlo col pennarello.

È un fatto curioso. Il disegno ha un punto in più della ferrovia. La prossima lezione parte da qui.

## section horizon
title: Un punto per ogni direzione

Un pavimento di piastrelle quadrate, visto dall’occhio. Le righe che vanno dritte in avanti finiscono in V. Le diagonali delle piastrelle hanno un’altra direzione, e finiscono in U.

V e U stanno sulla stessa linea: è l’**orizzonte**.

### explain
Le diagonali sono parallele fra loro, quindi hanno il loro punto di fuga. Vale lo stesso ragionamento dei binari: si parte dall’occhio e si guarda in quella direzione.

Un pavimento disegnato bene si controlla così: le diagonali devono passare per gli angoli delle piastrelle, una dopo l’altra, senza piegarsi.

## question diagonals
same-point: Nello stesso punto delle righe dritte
on-horizon: In un altro punto, alla stessa altezza
nowhere: Da nessuna parte: restano parallele

Le righe del pavimento che vanno in avanti si incontrano, nel disegno, in un punto. E le diagonali delle piastrelle, che sono parallele fra loro?

### answer
Si incontrano anche loro, in un altro punto: ogni direzione ha il suo. Ma i due punti sono alla stessa altezza, e fra poco vediamo perché.

## section eye-level
title: L’altezza dell’occhio

Le direzioni di un pavimento sono tutte orizzontali. Se dall’occhio guardi lungo una qualunque di queste direzioni, lo sguardo resta alla tua altezza.

Tutti questi sguardi formano un foglio orizzontale, che taglia il vetro lungo una retta: l’orizzonte.

### explain
Per questo l’orizzonte del disegno sta sempre all’altezza dell’occhio di chi guarda. Se ti siedi, scende con te. Se sali su una scala, sale con te.

Le rette che non sono orizzontali, per esempio una strada in salita, hanno il punto di fuga fuori dall’orizzonte: più in alto, se salgono allontanandosi.

## section history
title: Chi lo capì

*Storia documentata.* La prima formulazione corretta della prospettiva è attribuita a Filippo Brunelleschi, a Firenze, intorno al 1413. Aveva capito che le rette parallele di un piano vanno verso un unico punto di fuga.

Lui però non lasciò una spiegazione scritta. La scrisse per primo Leon Battista Alberti, nel 1435, in latino: *De pictura*, «Della pittura».

### explain
Per la pittura era una tecnica. Per la geometria era una domanda nuova: quali proprietà di una figura sopravvivono a un cambio di punto di vista?

La risposta comincia ad arrivare due secoli dopo, con Girard Desargues. Anche lui aveva scritto di prospettiva, e nel 1639 pubblicò un libro di geometria su questa idea.

## section photo
title: In una foto

Tre pali su un terreno piano, fotografati con l’obiettivo a 1,60 m da terra. La riga è l’orizzonte. I pali sembrano di tre altezze diverse.

Uno solo è davvero più alto degli altri. Dall’immagine si può capire quale.

### explain
L’orizzonte segna, su ogni palo, il punto alla stessa altezza dell’obiettivo. È un metro già disegnato nella foto.

Provalo con una foto fatta in piedi, in una piazza o sulla spiaggia. Le teste degli adulti alti come te toccano tutte l’orizzonte, vicine o lontane che siano. I bambini restano sotto.

L’orizzonte dice le altezze. Per le distanze lungo una strada serve un’altra idea: [quattro punti in fila](#/cross-ratio/photo).

## question tallest

Quale dei tre pali è il più alto, nella realtà?

### answer
Quello di mezzo: è l’unico che supera l’orizzonte. È alto 2 metri. Gli altri due arrivano proprio all’orizzonte, quindi sono alti quanto l’obiettivo, 1,60 m.

Quello a sinistra sembra il più grande solo perché è il più vicino. Premi «Da fuori» per vederli tutti e tre di lato.
