<!--
Testo italiano della lezione sui due specchi. Ogni blocco comincia con "## <tipo> <id>", come in
lesson.yaml. Viola è la figura con la sua seconda immagine, oro la prima, che è ribaltata.
-->

# Due specchi

## entry rotation
title: Rotazione
search: girare; giro; centro di rotazione; movimento; isometria; due specchi

Il movimento che gira tutte le figure intorno a un punto fermo, dello stesso angolo. Si ottiene con due specchi che si incrociano in quel punto.

## entry translation
title: Traslazione
search: scorrere; scorrimento; spostamento; movimento; isometria; due specchi

Il movimento che fa scorrere tutte le figure nella stessa direzione, della stessa lunghezza. Si ottiene con due specchi paralleli.

## given two-images
title: due immagini, una dopo l’altra

P′ è l’immagine di P nel primo specchio, e P′′ è l’immagine di P′ nel secondo. Uno specchio taglia a metà, ad angolo retto, il segmento fra un punto e la sua immagine.

## section situation
title: Situazione

In un camerino ci sono due specchi che si toccano in un angolo. Guardi dritto nell’angolo e alzi la mano destra. Anche la persona nello specchio alza la destra.

In uno specchio normale non succede. Che cosa fanno due specchi che uno solo non fa?

### explain
Davanti a uno specchio solo, se alzi la destra, si alza la mano che hai di fronte. Per la persona nello specchio, però, quella è la sinistra.

Nell’angolo la luce rimbalza due volte, una per specchio. Quello che vedi è l’immagine di un’immagine. Proviamo a seguirla con una figura.

## section one-mirror
title: Uno specchio

La retta r è uno specchio visto dall’alto. A sinistra c’è una L, a destra la sua immagine.

Trascina R1 e R2 per spostare lo specchio.

### explain
Per trovare l’immagine di un punto vai dritto verso lo specchio, attraversalo, e prosegui di altrettanto. È la [piega del foglio](#/symmetries/fold): lo specchio è la piega.

L’immagine ha gli stessi lati e gli stessi angoli della L. Eppure qualcosa è cambiato.

## question slide-it-back
can: Sì, basta girarla nel modo giusto
cannot: No, in nessun modo

Ritagli la L e la fai scivolare e girare sul tavolo, senza sollevarla. Puoi farla coincidere con la sua immagine?

### answer
No. L’immagine è ribaltata: per coprirla devi sollevare la L e voltarla dall’altra parte. Succede lo stesso con una mano destra e una sinistra.

## section crossing
title: Due specchi che si incrociano

Adesso gli specchi sono due, r e s, e si incrociano in O. La L si riflette prima in r. Poi quella immagine si riflette in s.

### explain
Prova prima con la carta: disegna una L, piega e ricalca, poi piega lungo un’altra linea e ricalca di nuovo.

La domanda è come sta l’ultima L rispetto alla prima. Uno specchio ribalta. Due specchi ribaltano due volte.

## question what-happens
flipped: È ribaltata
turned: È girata
slid: È scivolata senza girare

Dopo i due specchi, com’è l’ultima L rispetto alla prima?

### answer
È **girata** intorno a O. Il secondo ribaltamento annulla il primo, e la L torna dritta: puoi coprirla senza sollevare il foglio. Un movimento così si chiama **rotazione**, e O è il suo centro.

La L in oro è quella di mezzo, ribaltata. Ecco perché nell’angolo del camerino la mano è quella giusta.

## section how-much
title: Di quanto gira?

Con il cursore apri e chiudi l’angolo fra gli specchi, in oro. In viola c’è l’angolo di cui è girata la L.

### explain
Il viola è sempre **il doppio** dell’oro. Con gli specchi a 30° la L gira di 60°.

Adesso trascina R: i due specchi girano insieme, con lo stesso angolo fra loro. L’ultima L resta ferma! Conta solo l’angolo fra gli specchi, non come sono messi. Ci servirà nella [prossima lezione](#/three-mirrors).

### more
Se lo specchio s viene prima di r, la L gira dello stesso angolo, ma dall’altra parte. L’ordine conta.

## question quarter-turn

Vuoi girare una figura di un quarto di giro, cioè 90°. Quanti gradi devono esserci fra i due specchi?

### answer
45, la metà di 90. Con gli specchi ad angolo retto la figura fa mezzo giro: è il caso del camerino.

## section proof
title: Perché proprio il doppio

Seguiamo un punto solo, P. Gli altri fanno la stessa cosa.

### explain
Il primo cursore cambia l’angolo fra gli specchi, il secondo sposta P. Guarda come si dividono gli angoli in O.

## step first-mirror
title: Il primo specchio

Lo specchio r taglia PP′ a metà in H, ad angolo retto. I triangoli OHP e OHP′ hanno OH in comune, HP uguale a HP′, e l’angolo retto fra i due lati. Per la I.4 sono uguali: **OP′ = OP**, e i due angoli α sono uguali.

### explain
Da P a P′ si gira intorno a O di due volte α: una per arrivare allo specchio, l’altra per allontanarsene.

## step second-mirror
title: Il secondo specchio

Con s succede la stessa cosa. Taglia P′P′′ a metà in K, ad angolo retto. Quindi **OP′′ = OP′**, e i due angoli β sono uguali.

### explain
Da P′ a P′′ si gira ancora, di due volte β.

## step twice
title: Due volte tutto

P′′ è lontano da O quanto P. E da P a P′′ si gira di α + α + β + β. L’angolo fra gli specchi è α + β. Quindi P gira **del doppio dell’angolo fra gli specchi**.

### explain
Dove sta P non conta: α cambia, β cambia, ma la loro somma è sempre l’angolo fra gli specchi. Per questo tutti i punti girano insieme, e la figura non si deforma.

### more
Se P sta da un’altra parte, può succedere che un angolo si tolga invece di aggiungersi. Contando con il segno meno gli angoli che tornano indietro, il risultato è lo stesso.

La dimostrazione non parla mai di parallele. Vale anche sulla sfera e nel piano iperbolico.

## section parallel
title: Due specchi paralleli

E se gli specchi non si incrociano mai? Qui r e s sono paralleli, a distanza d. Trascina K per spostare il secondo.

### explain
La L non gira più: scorre. Un movimento così si chiama **traslazione**. Va dritta, perpendicolare agli specchi, e fa una strada lunga **due volte d**.

Il conto è quello di prima, con le lunghezze al posto degli angoli. Da P al primo specchio e altrettanto oltre. Poi fino al secondo specchio, e altrettanto oltre.

### more
Si può pensare a due specchi paralleli come a due specchi che si incrociano lontanissimo. L’angolo è quasi zero, il centro è quasi irraggiungibile, e girare diventa scorrere.

## question other-order
same: Nello stesso posto
back: Dall’altra parte, alla stessa distanza
flipped: Nello stesso posto, ma ribaltata

Se la L si riflette prima in s e poi in r, dove va a finire?

### answer
Dall’altra parte. Si va sempre dal primo specchio verso il secondo: cambiando l’ordine la strada è la stessa, percorsa al contrario.

## section kaleidoscope
title: Il caleidoscopio

Gli specchi sono a 60°. Le immagini si riflettono a loro volta, e il triangolo si ripete tutto intorno. Trascina A, B o C.

### explain
I triangoli viola sono dritti: sono passati per due specchi, o per nessuno. Gli oro sono ribaltati: sono passati per uno specchio, o per tre.

Con gli specchi a 60°, due specchi girano di 120°. Dopo tre volte si è fatto un giro intero, e le immagini tornano al punto di partenza. In tutto i triangoli sono 6: tre dritti e tre ribaltati.

## question at-45

Con gli specchi a 45°, quanti triangoli vedresti in tutto, contando anche quello vero?

### answer
8. Due specchi a 45° girano di 90°, quindi ci vogliono quattro volte per un giro intero: quattro triangoli dritti e quattro ribaltati.

## section three-spaces
title: In altri spazi

Prendiamo una retta e due specchi perpendicolari a lei, in H e in K. È sempre lo stesso disegno, in tre spazi diversi. Trascina K e guarda dove va il triangolo.

### explain
In tutti e tre gli spazi il punto H scorre lungo la retta, di due volte HK. È il segmento rosa. Gli altri punti però si comportano in modo diverso: confronta il viola, che è la strada di A in linea retta.

## scene plane
title: Piano

I due specchi sono paralleli. A e H si spostano della stessa lunghezza: è uno scorrimento uguale per tutti.

## scene disk
title: Disco

È una mappa del piano iperbolico. I due specchi non si incontrano, e il triangolo scorre. Ma chi è lontano dalla retta fa **più strada** di chi ci sta sopra.

## scene sphere
title: Sfera

Gli specchi sono due cerchi massimi, e si incrociano ai poli: due cerchi massimi si incrociano sempre. Quindi il triangolo **gira** intorno al polo. Chi è lontano dall’equatore fa **meno strada**.

## section at-infinity
title: Specchi che si incontrano all’infinito

Nel piano iperbolico c’è un terzo caso. Le rette r e s si avvicinano sempre di più verso I, ma I è un [punto all’infinito](#/hyperbolic-parallels): non si raggiunge.

### explain
Se le rette si incontrassero in I, i punti girerebbero su un cerchio con il centro in I. Quel centro però è all’infinito. A, A′ e A′′ stanno su una curva speciale, l’oriciclo: un cerchio con il centro all’infinito, disegnato con la linea sottile.

Non è una rotazione, perché non c’è un centro. E non è nemmeno uno scorrimento lungo una retta.

## question which-stays
centre: Il centro del disco
line: Tutti i punti di una retta
none: Nessuno

Quale punto del piano iperbolico resta fermo dopo i due specchi?

### answer
Nessuno. L’unico che starebbe fermo è I, ma non fa parte del piano. Sul piano di Euclide i casi sono due, girare e scorrere. Sulla sfera uno solo, girare. Nel piano iperbolico sono tre.

## section lift
title: Fra due specchi

In certi ascensori ci sono specchi su due pareti opposte. Vedi una fila di te stesso che non finisce mai: uno ribaltato, uno dritto, uno ribaltato, e così via.

### explain
Le immagini dritte sono passate per due specchi. I due specchi sono paralleli, quindi ogni immagine dritta è spostata del doppio della distanza fra le pareti.

## question next-one

Le due pareti sono distanti 2 metri. A quanti metri da te appare la prima immagine non ribaltata?

### answer
A 4 metri, il doppio di 2. Non dipende da dove stai: se ti sposti fra le pareti, l’immagine dritta si sposta con te.
