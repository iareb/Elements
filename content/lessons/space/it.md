<!--
Testo italiano della lezione 0. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Dopo l'intestazione possono venire dei campi "nome: valore", poi una riga vuota e il testo in Markdown.
-->

# Che cos’è uno spazio

## entry metric-space
title: Spazio metrico
search: spazio; distanza; metrica; disuguaglianza triangolare

Un insieme non vuoto di punti con una distanza: un numero per ogni coppia di punti, mai negativo, che vale zero solo fra un punto e se stesso, che è lo stesso nei due versi e che non diventa più corto passando per un terzo punto.

## entry euclidean-plane
title: Piano euclideo
search: piano; piano cartesiano; distanza euclidea; coordinate; distanza fra due punti

L’insieme delle coppie di numeri (x, y), con la distanza data dal teorema di Pitagora: la radice quadrata della somma dei quadrati dei due spostamenti, uno in orizzontale e uno in verticale.

## entry taxicab
title: Distanza del taxi
search: taxi; geometria del taxi; distanza di Manhattan; isolati

La somma dei due spostamenti, uno in orizzontale e uno in verticale, presi senza segno. È la lunghezza minima di un percorso per chi può muoversi solo in quelle due direzioni.

## section situation
title: Situazione

Da casa vuoi andare in biblioteca. Con il righello, sulla mappa, la distanza è di 500 metri. A piedi, seguendo le strade, ne fai 700.

## question which-distance
air: I 500 metri in linea d’aria
streets: I 700 metri lungo le strade
both: Tutte e due: dipende da come ci si può muovere

Qual è la distanza fra casa e biblioteca?

### answer
Vanno bene tutte e due. Un uccello usa la prima, tu la seconda. Quando dici «distanza» hai già scelto un modo di misurare. Uno spazio, in questa lezione, è proprio questo: dei punti e un modo di misurare quanto sono lontani.

## section try-it
title: Provalo

Su un foglio a quadretti segna un punto dove si incrociano due righe. Spostati di 4 quadretti verso destra e di 3 verso l’alto, e segna il secondo punto. Poi unisci i due punti con il righello.

## question squared-paper

Contando lungo le righe hai fatto 7 quadretti. Quanti lati di quadretto misura, invece, il segmento dritto fra i due punti?

### answer
Misura 5. I due spostamenti sono i lati corti di un triangolo rettangolo, e il segmento dritto è il lato lungo. Per il teorema di Pitagora il suo quadrato è 4 × 4 + 3 × 3 = 25, e 25 è 5 × 5. Puoi controllare con una striscia ritagliata dallo stesso foglio.

## section distance
title: La distanza

Per andare da A a B puoi spostarti prima in orizzontale, fino ad H, e poi in verticale. Il segmento AB è la strada dritta. Trascina A e B e confronta le tre lunghezze: AB non supera mai AH e HB messi insieme.

### more
Il teorema di Pitagora dà AB a partire dagli altri due: il quadrato di AB è la somma dei quadrati di AH e HB. Qui lo usiamo per misurare. La sua dimostrazione è la proposizione I.47 di Euclide.

## section detour
title: Una deviazione

Da A a B puoi andare dritto oppure passare per M. Trascina M e confronta AM + MB con AB.

## question when-equal
never: Mai: passare per M allunga sempre
between: Quando M sta sul segmento fra A e B
line: Quando M sta sulla retta per A e B, in qualunque posizione

Quando il percorso che passa per M è lungo esattamente come AB?

### answer
Quando M sta sul segmento AB: ci passi comunque, e non allunghi. Se M sta sulla stessa retta, ma oltre A oppure oltre B, devi tornare indietro, quindi allunghi. In tutte le altre posizioni fai due lati di un triangolo, e due lati insieme superano sempre il terzo.

## section statement
title: Spazio metrico

Uno spazio metrico è un insieme non vuoto di punti con una distanza: a ogni coppia di punti è associato un numero, con quattro regole.

**Mai negativa.** La distanza è zero oppure un numero positivo.

**Zero solo da fermi.** È zero fra un punto e se stesso, e solo in quel caso.

**Uguale nei due versi.** Da A a B è la stessa che da B ad A.

**Nessuna scorciatoia.** Passare per un terzo punto M non accorcia: AM + MB non è mai minore di AB. Si chiama disuguaglianza triangolare.

### more
Quattro regole sono poche, e lasciano entrare anche spazi strani. Per esempio, puoi dire che due punti diversi distano sempre 1: le regole valgono tutte, ma fra un punto e l’altro non c’è nessun punto intermedio da cui passare. Per parlare di percorsi più brevi e di angoli servono altre condizioni, che il piano euclideo rispetta.

## section plane
title: Piano euclideo

Il piano euclideo è l’insieme delle coppie di numeri (x, y), con la distanza data dal teorema di Pitagora: la radice quadrata della somma dei quadrati dei due spostamenti, uno in orizzontale e uno in verticale.

Nella figura H ha la stessa x di B e la stessa y di A. Quindi AH misura quanto cambia la x, x₂ − x₁, e HB quanto cambia la y, y₂ − y₁. Le barre tolgono il segno, perché una lunghezza non è mai negativa. La distanza è AB.

### more
La distanza è √((x₂ − x₁)² + (y₂ − y₁)²). Qui le barre non servono: un numero e il suo opposto hanno lo stesso quadrato.

Prova a trascinare B a sinistra di A: x₂ − x₁ diventa negativo, ma la lunghezza di AH resta positiva.

In questo piano si disegnano le figure di Euclide.

## section taxicab
title: Distanza del taxi

In una città a isolati regolari un taxi non può tagliare in diagonale. La distanza del taxi è la somma dei due spostamenti, uno in orizzontale e uno in verticale.

### more
I punti sono quelli del piano euclideo, ma la distanza è un’altra: quindi è un altro spazio. Anche questa distanza rispetta le quattro regole.

Cambia però la strada più breve. Nel piano euclideo fra due punti ce n’è una sola, il segmento. Qui, se i due punti non stanno sulla stessa strada, ce ne sono infinite: basta muoversi sempre verso B, svoltando dove si vuole. In una città vera, dove si svolta solo agli incroci, sono in numero finito.

## question which-path
one-turn: Quello con una svolta sola
two-turns: Quello con due svolte
same: Sono lunghi uguali

Un taxi va da A a B, che è più a destra e più in alto. Può andare tutto a destra e poi tutto in su, con una svolta. Oppure a destra fino a metà, poi in su, poi di nuovo a destra, con due svolte. Quale percorso è più corto?

### answer
Sono lunghi uguali. Svoltare non cambia il conto: verso destra devi fare in tutto gli stessi metri, e così verso l’alto. Nella figura i percorsi sono tre: A–H–B, A–K–B e A–P–Q–B. Trascina A e B: restano lunghi uguali fra loro, e mai più corti del segmento AB.

## section taxicab-circle
title: Il cerchio del taxi

Una circonferenza raccoglie i punti alla stessa distanza dal centro. Nel piano euclideo è la curva rotonda che conosci. Se però cambia il modo di misurare, può cambiare anche la forma.

## question what-shape
round: Una circonferenza rotonda, come sempre
flat: Un quadrato con i lati orizzontali e verticali
tilted: Un quadrato appoggiato su un vertice

Parti da O e puoi muoverti solo in orizzontale e in verticale. Che forma fanno tutti i punti a distanza 2, contando come il taxi?

### answer
Un quadrato appoggiato su un vertice. Con 2 passi a destra arrivi a un vertice, con 2 in su a un altro. Con 1 a destra e 1 in su arrivi a metà del lato che li unisce: quello che guadagni in orizzontale lo perdi in verticale, e la somma resta 2. Trascina P sul quadrato e somma OH e HP.

La linea tratteggiata è la circonferenza solita, di raggio 2. Il quadrato la tocca solo nei quattro vertici: lì ci si muove in una direzione sola, e le due distanze coincidono.

## section return
title: Dove lo ritrovi

Il navigatore conta i chilometri lungo le strade; per un elicottero conta la linea d’aria. Stessi luoghi, due distanze.

Anche la superficie della Terra, se la pensiamo come una sfera, è uno spazio. Fra due città la distanza è la lunghezza dell’arco più corto che le unisce, preso su un cerchio che ha lo stesso centro della Terra. Il segmento dritto passerebbe sottoterra.

Prima di chiederti quanto è lontano un posto, chiediti come ci si può muovere.

## section euclids-road
title: La strada di Euclide

Qui la distanza è un numero, calcolato dalle coordinate. È un modo moderno di cominciare. Nel Libro I degli *Elementi* Euclide non misura i segmenti con i numeri: li confronta, e dice se sono uguali, maggiori o minori.

Anche la disuguaglianza triangolare cambia posto. Qui è una regola che chiediamo alla distanza; per Euclide è un teorema, la proposizione I.20.

### more
*Storia documentata.* Proclo, un commentatore antico, racconta che gli epicurei ridevano della I.20: la sa anche un asino, che per arrivare al fieno va dritto e non fa il giro di due lati. Proclo risponde che accorgersi che una cosa è vera non è ancora sapere perché lo è.
