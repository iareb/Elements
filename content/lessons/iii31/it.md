<!--
Testo italiano della lezione III.31. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
BC è il diametro, E il centro, A il punto sulla circonferenza; α e β sono gli angoli in B e in C.
-->

# L’angolo nel semicerchio

## entry semicircle-angle
title: L’angolo nel semicerchio (III.31)
search: semicerchio; angolo retto; diametro; Talete; teorema di Talete; triangolo inscritto; III.31

Se unisci un punto di una circonferenza ai due estremi di un diametro, ottieni un angolo retto.

## given diameter
title: il diametro

Un cerchio di centro E, con un diametro BC e un punto A sulla circonferenza, diverso da B e da C.

## section situation
title: Situazione

Devi fare un buco proprio al centro di un tavolo rotondo, per infilarci l’ombrellone.

Il centro però non è segnato. Hai solo una matita, una riga e un foglio di carta.

## section try-it
title: Provalo

Prendi un piatto di carta. Appoggia un foglio in modo che un suo angolo stia proprio sul bordo.

I due lati del foglio attraversano il piatto e ne escono in due punti. Segnali, poi uniscili con la riga.

## question through-what
centre: Dal centro
edge: Vicino al bordo
anywhere: Ogni volta in un posto diverso

Da dove passa la linea che hai disegnato?

### answer
Dal centro, ogni volta. Quella linea è un diametro. Prova con un altro angolo del foglio, in un altro punto del bordo.

## section running-point
title: Un punto che corre

BC è un diametro del cerchio. Il punto A sta sulla circonferenza, unito a B e a C.

Trascina A lungo il bordo e guarda l’angolo.

### more
Il diametro divide il cerchio in due metà uguali: ognuna si chiama **semicerchio**. A può stare sull’una o sull’altra.

## question how-it-changes
narrower: Si stringe
never: Non cambia mai
wider: Si allarga

Come cambia l’angolo in A, quando A si avvicina a B?

### answer
Non cambia mai: misura sempre 90°. I due lati si inclinano, ma si inclinano insieme.

## section statement
title: Enunciato

Se unisci un punto di una circonferenza ai due estremi di un diametro, ottieni un angolo retto.

Si dice che l’angolo è **nel semicerchio**, perché il diametro e i due lati stanno in una delle due metà del cerchio.

### more
Euclide aggiunge che cosa succede se BC non è un diametro. Se A sta sull’arco più lungo l’angolo è acuto, se sta su quello più corto è ottuso.

## section why
title: Due triangoli isosceli

Unisci A con il centro E. I segmenti EA, EB ed EC sono raggi, quindi sono uguali.

Ci sono allora due triangoli isosceli, e in ciascuno gli angoli alla base sono uguali: due α e due β.

## question alpha-and-beta

I tre angoli del triangolo grande sono α, β e, in A, α + β. Insieme fanno 180°. Quanti gradi fa α + β?

### answer
Fa 90. Contando tutto ci sono due α e due β, che insieme fanno 180°. Quindi un α e un β ne fanno la metà, e quello è l’angolo in A.

## section proof
title: La dimostrazione di Euclide

Euclide parte dagli stessi due triangoli, ma non conta i gradi. Mostra che l’angolo in A è uguale a quello che gli sta accanto.

## step three-radii
title: Tre raggi

Unisci A con il centro E. EA, EB ed EC sono uguali: sono tutti raggi dello stesso cerchio.

## step two-pairs
title: Due coppie di angoli

I triangoli EAB ed EAC sono isosceli. Gli angoli alla base sono uguali: α nel primo, β nel secondo.

## step whole-angle
title: L’angolo intero

L’angolo BAC è fatto di un α e di un β. È quindi uguale agli angoli in B e in C, presi insieme.

## step outside
title: Fuori dal triangolo

Prolunga BA fino a F. FAC è un angolo esterno del triangolo ABC: anche lui è uguale agli angoli in B e in C, presi insieme.

## step so-right
title: Due angoli uguali

Gli angoli BAC e FAC sono uguali e stanno uno accanto all’altro, sulla retta BF. Per definizione sono retti.

## section inside-outside
title: Dentro e fuori

Sulla stessa linea che parte da B ci sono tre punti: G è dentro il cerchio, A è sul bordo, H è fuori. Trascina A.

### more
G sta fra B e A. L’angolo BGC è esterno al triangolo GAC, quindi è maggiore dell’angolo in A (I.16), che è retto. Per H è il contrario.

Quindi l’angolo è retto **solo** sul bordo. È per questo che l’angolo del foglio trova sempre un diametro.

## question obtuse-one

Uno di questi tre angoli è ottuso. Qual è?

### answer
Quello in G, dentro il cerchio. Quello in A è retto, e quello in H, fuori, è acuto.

## section whose
title: È di Talete?

*Tradizione.* Si racconta che il primo a scoprirlo sia stato Talete. Ma lo dice solo Panfila, circa 700 anni dopo di lui. Altri lo attribuivano a Pitagora, e per Heath il nome di Talete è più che dubbio.

### more
*Storia documentata.* Il teorema è più antico di Euclide: ne parla già Aristotele, che chiede due volte *perché* l’angolo nel semicerchio è retto.

## section other-spaces
title: In altri spazi

I primi tre passi della dimostrazione valgono anche su una sfera e nel piano iperbolico: l’angolo in A è uguale agli altri due, presi insieme.

### more
Il quarto passo usa la I.32, sull’angolo esterno, e quella vale solo nel piano. La somma dei tre angoli è due volte l’angolo in A. Sulla sfera supera 180°, quindi l’angolo in A supera 90°. Nel piano iperbolico non ci arriva.

Perché sulla sfera la somma supera 180°: [Triangoli sulla sfera](#/spherical-triangles/statement). Perché nel piano iperbolico non ci arriva: [Triangoli iperbolici](#/hyperbolic-triangles/statement).

## question on-a-ball
acute: Minore di 90°
still-right: Sempre di 90°
obtuse: Maggiore di 90°

Sulla sfera la somma degli angoli di un triangolo supera 180°. Com’è allora l’angolo in A?

### answer
Maggiore di 90°: è la metà della somma, che supera 180°. Trascina i punti e controlla. Poi guarda il disco, dove succede il contrario.

## scene sphere
title: Sfera

Il cerchio è disegnato sulla sfera, con il diametro lungo un cerchio massimo. α e β insieme superano 90°.

## scene disk
title: Disco

La mappa del piano iperbolico. Qui gli angoli in B e in C, presi insieme, non arrivano a 90°.

## section centre
title: Il centro del tavolo

L’angolo del foglio, appoggiato sul bordo, dà un diametro. Qui ci sono due fogli: trascina P e Q.

### more
Funziona con un piatto, un tavolo, un’aiuola rotonda. Se il cerchio è troppo grande per un foglio, l’angolo retto si può fare con la corda del 3, 4, 5.

## question how-many

Il centro sta su ogni diametro. Quanti diametri diversi devi disegnare, come minimo, per trovarlo?

### answer
Ne bastano 2: il centro è il punto in cui si incrociano.
