<!--
Testo italiano della lezione I.5. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
β sono i due angoli alla base, δ i due angoli sotto la base.
-->

# Gli angoli alla base

## entry base-angles
title: Angoli alla base (I.5)
search: triangolo isoscele; teorema del triangolo isoscele; ponte degli asini; pons asinorum; I.5

In un triangolo isoscele i due angoli alla base sono uguali.

## given equal-sides
title: i lati uguali

AB = AC.

## section situation
title: Situazione

Un tetto ha due travi lunghe uguali. In cima si toccano, in basso poggiano su una trave orizzontale.

Misuri la pendenza della trave di sinistra: 35°. Per sapere quella di destra devi spostare la scala e misurare di nuovo?

## section try-it
title: Provalo

Disegna un angolo su un cartoncino. Sui due lati segna due punti alla stessa distanza dal vertice, e uniscili: hai un triangolo isoscele.

Ritaglialo e ripassa il suo contorno su un foglio. Poi ribalta il cartoncino, come si gira una pagina.

## question turned-over
always: Sì, sempre
equilateral-only: Solo se i tre lati sono uguali
never: No

Il triangolo ribaltato entra nel suo contorno?

### answer
Sì, sempre: i due lati uguali si scambiano di posto. L’angolo di sinistra finisce dove stava quello di destra, quindi i due angoli sono uguali.

La dimostrazione più breve nasce proprio da qui.

## section statement
title: Enunciato

In un triangolo isoscele i due angoli alla base sono uguali: nella figura AB = AC, quindi i due angoli β sono uguali.

Se si prolungano i lati uguali, sono uguali anche i due angoli sotto la base, δ.

### more
Vale anche il contrario: se in un triangolo due angoli sono uguali, sono uguali i lati di fronte a loro. È la I.6 di Euclide.

Trascina i punti. C resta alla stessa distanza da A di B: è l’unica cosa che abbiamo imposto.

## section pappus
title: La strada breve

Una dimostrazione in tre passi, senza disegnare niente di nuovo. Proclo la attribuisce a Pappo di Alessandria.

## step twice
title: Guardalo due volte

Guarda il triangolo ABC di fronte. Poi immagina di guardarlo da dietro, come su un foglio trasparente: adesso leggi ACB. È lo stesso triangolo, ma lo contiamo come due.

### more
Heath suggerisce questa immagine per chi comincia: uno è il triangolo visto davanti, l’altro è lo stesso visto da dietro.

## step same-parts
title: Che cosa è uguale

Confronta ABC con ACB. AB è uguale ad AC, e AC è uguale ad AB. L’angolo fra i due lati è α in tutti e due: è proprio lo stesso angolo.

## step base-angles
title: Lato, angolo, lato

Due lati uguali e l’angolo compreso uguale: per la I.4 i due triangoli sono uguali in tutto. L’angolo in B del primo corrisponde all’angolo in C del secondo. Quindi sono uguali.

## section euclid
title: La strada di Euclide

Euclide prende una strada più lunga. Prolunga i due lati uguali e confronta due coppie di triangoli. In cambio dimostra anche la parte sugli angoli sotto la base.

### more
A che cosa serve quella seconda parte? Negli Elementi quasi a niente. Secondo Proclo, Euclide l’ha messa per rispondere in anticipo a un’obiezione contro la I.7, e Heath pensa che abbia ragione.

## step produce
title: Prolunga i lati

Prolunga AB oltre B fino a un punto F, scelto a piacere. Poi prolunga AC e prendi G in modo che AG = AF.

## step cross
title: Unisci in croce

Unisci F con C e G con B.

## step wide-pair
title: La prima coppia

Guarda AFC e AGB: AF = AG, AC = AB, e l’angolo in A è lo stesso. Per la I.4 sono uguali in tutto, anche in FC = GB.

### more
Il secondo triangolo è il primo ribaltato: premi «Rivedi» per vederlo arrivare.

## step what-is-left
title: Quello che avanza

Da AF togli AB, da AG togli AC. Hai tolto parti uguali da segmenti uguali, quindi i resti sono uguali: BF = CG.

## step narrow-pair
title: La seconda coppia

Confronta i triangoli BFC e CGB. BF = CG, FC = GB, e gli angoli in F e in G sono uguali. Di nuovo per la I.4 sono uguali in tutto. Così sono uguali anche i due angoli sotto la base, FBC e GCB.

## step subtract
title: Togli e confronta

ABG = ACF, per la prima coppia. Togli CBG dall’uno e BCF dall’altro, uguali per la seconda: restano i due angoli β, uguali.

## section who-proved-it
title: Chi l’ha dimostrato

*Tradizione.* Secondo Proclo il primo a scoprirlo fu Talete, che però chiamava gli angoli «simili», non «uguali».

*Storia documentata.* Prima di Euclide circolava un’altra dimostrazione. La ricorda Aristotele, e usava angoli fra un segmento e un cerchio. Per questo Heath pensa che quella degli Elementi sia di Euclide.

### more
In inglese e in altre lingue questa proposizione ha un soprannome latino, *pons asinorum*, il ponte degli asini. Perché si chiami così non è chiaro. Forse la figura di Euclide sembra un ponte, forse chi comincia a studiare si fermava qui.

## section other-spaces
title: In altri spazi

La dimostrazione breve usa solo la I.4. Il quinto postulato non serve.

### more
Dove vale «lato, angolo, lato», valgono anche gli angoli alla base: basta guardare lo stesso triangolo due volte.

Nel disco i due lati uguali possono sembrare diversi, perché la mappa rimpicciolisce verso il bordo. Gli angoli invece si vedono come sono.

Che cosa resta vero sulla sfera, e che cosa no: [Euclide sulla sfera](#/euclid-on-the-sphere/what-stays); nel piano iperbolico: [Euclide nel piano iperbolico](#/euclid-in-the-hyperbolic-plane/up-to-28).

## scene disk
title: Disco

Nel piano iperbolico AB e AC sono uguali, anche se nel disegno non sembra. I due angoli alla base sono uguali.

## scene sphere
title: Sfera

Anche qui i due angoli alla base sono uguali. Trascina A, B o C e controlla.

## question where-it-holds
everywhere: Sì, in tutti e due
plane-only: No, solo nel piano
not-sphere: Nel piano iperbolico sì, sulla sfera no

Gli angoli alla base sono uguali anche nel piano iperbolico e sulla sfera?

### answer
Sì, in tutti e due, perché in tutti e due vale «lato, angolo, lato». Scegli lo spazio qui sopra e controlla.

## section taxicab
title: Con la distanza del taxi

Nella città a isolati si conta solo quanto ti sposti in orizzontale e in verticale, e «lato, angolo, lato» non vale.

### more
AB è lungo 4: quattro passi in orizzontale. AC è lungo 2 + 2, e anche BC.

Nel piano euclideo un triangolo con tre lati uguali ha tre angoli uguali. Qui no.

## question three-equal-sides
equal: Per forza uguali
different: Possono essere diversi

In questa città un triangolo ha i tre lati lunghi uguali, 4 isolati ciascuno. Come sono i suoi angoli?

### answer
Possono essere diversi: questo triangolo ha due angoli di 45° e uno di 90°, anche se i tre lati sono lunghi uguali.

## section again
title: Dove lo ritrovi

Torna al tetto. Le due travi sono lunghe uguali e poggiano sulla stessa trave orizzontale: anche a destra la pendenza è 35°, e la scala resta dov’è.

## question equilateral
all-equal: Sono tutti e tre uguali
two-equal: Due sono uguali, il terzo no
unknown: Non si può sapere

Un triangolo ha i tre lati uguali. Come sono i suoi angoli?

### answer
Tutti e tre uguali. Prendi come base prima un lato e poi un altro: ogni volta i due angoli alla base sono uguali, quindi lo sono tutti e tre.
