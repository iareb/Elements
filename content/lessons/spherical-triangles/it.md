<!--
Testo italiano della lezione sui triangoli della sfera. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
α, β e γ sono gli angoli in A, B e C; sA, sB e sC gli spicchi del triangolo nei suoi vertici, M mezza sfera; T il triangolo.
-->

# Triangoli sulla sfera

## entry girard
title: Formula di Girard
search: Girard; area del triangolo sferico; eccesso; eccesso sferico; triangolo sferico; somma degli angoli sulla sfera

Su una sfera la somma degli angoli di un triangolo supera sempre 180°. Quello che supera, diviso per 720°, dice che parte della sfera copre il triangolo.

## entry slice
title: Spicchio della sfera
search: spicchio; fuso sferico; luna; lune; spicchio d'arancia

La parte di sfera fra due mezzi cerchi massimi che vanno da un punto al punto opposto, come uno spicchio d'arancia. La sua area è proporzionale al suo angolo.

## given triangle
title: il triangolo

Un triangolo ABC sulla sfera, con i lati su tre cerchi massimi.

## assumption slices
title: l'area degli spicchi

Uno spicchio di angolo α copre α/360 della sfera: due spicchi uguali, affiancati, fanno uno spicchio con l'angolo doppio e l'area doppia.

## section situation
title: Situazione

Sbucci un'arancia e la dividi in spicchi. Uno spicchio va da un polo all'altro, largo in mezzo e stretto alle punte.

Quanto è grande uno spicchio, rispetto all'arancia intera?

## section try-it
title: Provalo

Qui gli spicchi partono dal Polo Nord e arrivano al Polo Sud, come quelli di un'arancia.

## question twice-as-wide
same: Uguale
twice: Il doppio
four-times: Quattro volte tanto

Uno spicchio ha l'angolo doppio di un altro. Quanta buccia ha?

### answer
Il doppio: è fatto di due spicchi uguali, uno accanto all'altro. I due spicchi segnati hanno lo stesso colore e lo stesso motivo, e insieme fanno lo spicchio largo.

## section slices
title: Uno spicchio che si apre

Trascina B lungo l'equatore e guarda α. Lo spicchio copre α/360 della sfera: con α = 90° un quarto, con α = 180° metà.

### more
Uno **spicchio** della sfera sta fra due mezzi cerchi massimi che vanno da un punto al suo opposto. Un giro intero intorno al polo, 360°, è tutta la sfera.

## section statement
title: La formula di Girard

Su una sfera, la somma degli angoli di un triangolo supera sempre 180°. Quello che supera, diviso per 720°, è la parte di sfera che il triangolo copre.

Muovi i vertici: più il triangolo è grande, più la somma supera 180°.

## question three-right
Un triangolo ha tre angoli retti. Che percentuale della sfera copre?

### answer
90 + 90 + 90 = 270°, cioè 90° più di 180°. 90/720 = 1/8: il 12,5% della sfera. È il triangolo che va dal polo all'equatore, poi lungo un quarto di equatore, e di nuovo al polo.

## section proof
title: Perché vale

Tre spicchi, uno per vertice, e un conto sulle aree. È il ragionamento di Petrunin.

## step slice
title: Lo spicchio di A

Prolunga i lati AB e AC fino al punto opposto ad A. Fra i due c'è lo spicchio sA, di angolo α: copre α/360 della sfera.

## step three
title: Tre spicchi

Fai lo stesso in B e in C. Ogni spicchio contiene il triangolo.

## step cover
title: Mezza sfera e due triangoli

Ogni spicchio ha, dall'altra parte della sfera, uno spicchio opposto con lo stesso angolo. Insieme, i sei spicchi coprono tutta la sfera una volta. Fanno eccezione il triangolo e la sua copia opposta, coperti tre volte. Allora i tre spicchi fanno mezza sfera, M, più due volte il triangolo T.

## step girard
title: La formula

I tre spicchi coprono (α + β + γ)/360 della sfera, e questo è 1/2 più due volte la parte coperta dal triangolo. Togli 1/2 e dividi per due: il triangolo copre (α + β + γ − 180°)/720 della sfera.

### more
Con il raggio uguale a 1 e gli angoli in radianti, la sfera ha area 4π e la formula diventa: area = α + β + γ − π.

## section small
title: Perché sulla Terra non si vede

Questo triangolo ha lati di circa 1.000 km. La somma dei suoi angoli supera 180° di meno di un grado. Trascina i vertici per farlo più grande o più piccolo.

## question one-km
much: Di molto
one-degree: Di circa un grado
tiny: Di una quantità minuscola

Disegni sulla Terra un triangolo con i lati di 1 km. Di quanto supera 180° la somma dei suoi angoli?

### answer
Di una quantità minuscola: circa due millesimi di secondo d'arco. Con i lati di 100 km sono 22 secondi. Per questo nei disegni sul quaderno, e anche sui campi, la geometria della sfera e quella del piano sembrano la stessa.

## section no-models
title: Niente modellini

I due triangoli hanno gli stessi angoli e la stessa area: il secondo è il primo girato sulla sfera. Due triangoli con gli stessi angoli hanno sempre la stessa area, perché la formula di Girard usa solo gli angoli.

## question double-copy
same-angles: Con gli stessi angoli
larger-angles: Con angoli più grandi
smaller-angles: Con angoli più piccoli

Se provassi a fare una copia del triangolo con tutti i lati doppi, come sarebbero i suoi angoli?

### answer
Più grandi. La copia sarebbe più grande, e sulla sfera un'area più grande vuol dire una somma più grande. Nel piano si possono fare modellini in scala con gli stessi angoli; sulla sfera no.

## section history
title: Una storia lunga

Menelao di Alessandria scrisse un libro sulla sfera, la *Sphaerica*. Tolomeo racconta di sue osservazioni a Roma nell'anno 98. È il testo più antico che conosciamo con la definizione del triangolo sferico. Nel primo libro Menelao dimostra per i triangoli della sfera proposizioni come quelle del primo libro di Euclide. Una di queste dice che i tre angoli insieme superano due retti. Il testo greco è perduto: è arrivato fino a noi tradotto in arabo, poi in latino e in ebraico.

### more
*Storia documentata.* Il primo a scrivere che l'area è proporzionale a quanto la somma supera 180° fu Albert Girard, in un libro di algebra del 1629. La sua dimostrazione non convinceva nemmeno lui; Cavalieri ne diede una migliore nel 1632. Thomas Harriot lo sapeva già da prima, ma non lo pubblicò.

## section octant
title: Un ottavo di Terra

Parti dal Polo Nord, scendi lungo il meridiano di Greenwich fino all'equatore. Percorri l'equatore verso est per un quarto di giro, poi risali al polo. Hai disegnato un triangolo con tre angoli retti.

## question how-many
Quanti triangoli come questo servono per coprire tutta la Terra?

### answer
8: la somma supera 180° di 90°, e 90/720 = 1/8. Su una Terra sferica sono circa 63,8 milioni di km² ciascuno, su 510 milioni in tutto.
