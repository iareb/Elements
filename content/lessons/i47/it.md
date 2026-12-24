<!--
Testo italiano della lezione I.47. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Con la carta a e b sono i cateti e c l’ipotenusa; nella dimostrazione le lettere sono di Euclide.
-->

# Il teorema di Pitagora

## entry pythagoras
title: Teorema di Pitagora (I.47)
search: Pitagora; quadrato; ipotenusa; cateti; triangolo rettangolo; I.47

In un triangolo rettangolo il quadrato sull’ipotenusa è uguale ai quadrati sui due cateti, presi insieme.

## entry hypotenuse
title: Ipotenusa e cateti
search: cateto; triangolo rettangolo; lato lungo

In un triangolo rettangolo l’ipotenusa è il lato di fronte all’angolo retto. I cateti sono gli altri due lati, quelli che lo formano.

## given triangle
title: il triangolo

Un triangolo ABC, con l’angolo retto in A.

## section situation
title: Situazione

Una finestra è a 4 metri da terra. Sotto c’è un’aiuola larga 3 metri, e la scala va appoggiata al di là dei fiori.

Quanto deve essere lunga?

## section try-it
title: Provalo

Ritaglia quattro triangoli rettangoli uguali. Poi disegna una cornice quadrata: il suo lato è lungo quanto i due lati corti del triangolo, messi in fila.

Metti un triangolo in ogni angolo della cornice, sempre girato nello stesso verso.

## question what-hole
triangle: Un triangolo
oblong: Un rettangolo lungo
square: Un quadrato

In mezzo resta un buco. Che forma ha?

### answer
Un quadrato: i suoi lati sono i lati lunghi dei quattro triangoli, quindi sono uguali. Che anche gli angoli siano retti lo vediamo adesso.

## section one-hole
title: Un buco

I triangoli hanno i lati corti a e b e il lato lungo c. Il buco ha quattro lati lunghi c.

Trascina P: cambia il triangolo, ma la figura resta fatta così.

### more
Se anche gli angoli del buco sono retti, il buco è il quadrato di lato c. La sua area si scrive c², che vuol dire c × c.

## question hole-angle

In P tre angoli stanno in fila su una linea dritta: i due angoli stretti del triangolo, che insieme fanno 90°, e quello del buco. Quanti gradi ha l’angolo del buco?

### answer
Ne ha 90: una linea dritta vale 180°, e 180 − 90 = 90. I due angoli stretti fanno 90° perché i tre angoli di un triangolo fanno 180°, e uno è retto.

## section two-holes
title: Gli stessi triangoli, spostati

La cornice è quella di prima, e i triangoli anche. Adesso li facciamo scivolare, senza girarli, finché due a due formano un rettangolo.

### more
I due buchi sono i quadrati di lato a e di lato b. Prima restava scoperto c², adesso a² e b²: quindi a² + b² = c².

Trascina P: succede con ogni triangolo rettangolo.

## question uncovered
more: Di più
the-same: Tanto quanto prima
less: Di meno

Quanta cornice resta scoperta, dopo lo spostamento?

### answer
Tanta quanta prima: la cornice è la stessa, e i triangoli coprono sempre la stessa area. Ma adesso i buchi sono due.

## section statement
title: Enunciato

In un triangolo rettangolo il quadrato sul lato più lungo è grande quanto i quadrati sugli altri due, presi insieme.

Il lato più lungo sta di fronte all’angolo retto e si chiama **ipotenusa**. Gli altri due sono i **cateti**.

### more
Con i cateti di 3 e 4 si può contare: 9 quadretti e 16 quadretti fanno 25. Trascina B e C: vale sempre a² + b² = c².

Se conosci due lati trovi il terzo. Per questo il teorema serve ogni volta che c’è da calcolare una distanza.

## section proof
title: La dimostrazione di Euclide

Euclide non sposta i pezzi. Taglia in due il quadrato grande, e mostra che ogni parte è uguale a uno dei quadrati piccoli.

## step squares
title: Tre quadrati

Su ogni lato del triangolo costruisci un quadrato, verso l’esterno.

## step one-line
title: Una retta sola

In A ci sono due angoli retti, uno accanto all’altro: BAG e BAC. Quindi G, A e C stanno su una sola retta.

## step parallel
title: Il quadrato in due parti

Da A traccia la parallela a BD. Taglia BC in M e DE in L, e divide il quadrato grande in due rettangoli.

## step two-triangles
title: Un quarto di giro

Gira ABD di un quarto di giro intorno a B: va su FBC. Infatti BA = BF, BD = BC, e in B hanno tutti e due un retto più ABC.

## step two-halves
title: Due metà

ABD ha la base BD del rettangolo BDLM, fra le stesse parallele: ne è la metà. Allo stesso modo FBC è la metà del quadrato ABFG, con la base FB.

## step left-side
title: Il primo quadrato

Anche i doppi dei due triangoli sono uguali: il quadrato su AB è grande quanto BDLM.

## step right-side
title: Il secondo quadrato

Dall’altra parte è lo stesso, con i triangoli ACE e KCB: il quadrato su AC è grande quanto il rettangolo CELM.

## step together
title: Insieme

I due rettangoli formano il quadrato su BC, che quindi è uguale agli altri due insieme.

## section two-roads
title: Due strade

Con la carta si fa prima. Ma anche lì ogni passo va giustificato: perché il buco è un quadrato, perché spostare un pezzo non ne cambia l’area.

La strada di Euclide è più lunga, e dice una cosa in più: quale parte del quadrato grande spetta a ciascuno dei piccoli.

### more
C’è una terza strada, quella dei triangoli simili, cioè con gli stessi angoli. Nel Libro I Euclide non la può usare: la teoria delle proporzioni arriva nei libri V e VI. Qui gli bastano le aree.

Euclide ha bisogno anche del quinto postulato, già per costruire i quadrati e per confrontare le aree fra due parallele.

## section whose
title: Di chi è il teorema?

*Storia documentata.* Molto prima di Pitagora i Babilonesi conoscevano la regola e la usavano nei calcoli. Lo mostrano tavolette di più di 3.600 anni fa.

*Tradizione.* Si racconta che Pitagora, per la scoperta, abbia sacrificato un bue. Non c’è però nessuna prova che l’abbia dimostrata.

### more
Il racconto viene da autori vissuti molti secoli dopo di lui. Uno è Proclo, che aggiunge: ammira chi vide per primo che il teorema è vero, ma ancora di più chi scrisse gli *Elementi*, per la sua dimostrazione.

## section on-the-sphere
title: Su una palla

Parti dal polo, scendi fino all’equatore, percorrine un quarto e risali al polo. Hai disegnato un triangolo con tre angoli retti.

### more
Su una sfera non esistono nemmeno i quadrati: nessuna figura ha quattro lati uguali e quattro angoli retti. Al posto del teorema c’è un’altra formula, e così nel piano iperbolico.

Se il triangolo è piccolo rispetto alla sfera, però, la differenza quasi non si vede. Per questo in giardino il teorema funziona.

Questo triangolo è un ottavo della sfera: [Un ottavo di Terra](#/spherical-triangles/octant). Nel piano iperbolico, che cosa succede alla corda da 3, 4 e 5: [Euclide nel piano iperbolico](#/euclid-in-the-hyperbolic-plane/rope).

## question still-true
it-holds: Sì
it-fails: No

Moltiplica ogni lato per se stesso. Uno dei tre risultati è la somma degli altri due?

### answer
No. I tre lati sono lunghi uguali, quindi i tre risultati sono uguali: uno non può essere la somma degli altri due.

## section again
title: La scala

Torna alla finestra. Il muro, il terreno e la scala formano un triangolo rettangolo, e la scala è l’ipotenusa.

### more
Allo stesso modo si trovano la diagonale di uno schermo, la lunghezza di una rampa, la strada più corta attraverso un campo.

## question ladder

La finestra è a 4 metri di altezza e il piede della scala a 3 metri dal muro. Quanti metri è lunga la scala?

### answer
È lunga 5 metri: 3 × 3 + 4 × 4 = 9 + 16 = 25, e 25 = 5 × 5.
