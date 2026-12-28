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

La parte di sfera fra due mezzi cerchi massimi che vanno da un punto al punto opposto, come uno spicchio d’arancia. La sua area è proporzionale al suo angolo.

## given triangle
title: il triangolo

Un triangolo ABC sulla sfera, con i lati su tre cerchi massimi.

## assumption slices
title: l’area degli spicchi

Uno spicchio di angolo α copre α/360 della sfera: due spicchi uguali, affiancati, fanno uno spicchio con l’angolo doppio e l’area doppia.

## section situation
title: Situazione

Sbucci un’arancia e la dividi in spicchi. Uno spicchio va da un polo all’altro, largo in mezzo e stretto alle punte.

Quanto è grande uno spicchio, rispetto all’arancia intera?

### explain
Per dire a qualcuno quale spicchio hai in mano, quante misure servono?

La lunghezza non aiuta: tutti gli spicchi vanno da un polo all’altro, quelli sottili e quelli larghi. Cambia solo quanto sono aperti. Guarda l’arancia dall’alto: i tagli partono dal centro, e fra uno e l’altro c’è un angolo.

## section try-it
title: Provalo

Qui gli spicchi partono dal Polo Nord e arrivano al Polo Sud, come quelli di un’arancia.

### explain
**Perché funziona sempre.** Dividi l’arancia in dieci spicchi uguali: ognuno ha un angolo di 36° e un decimo della buccia. Tre spicchi vicini hanno un angolo di 108° e tre decimi della buccia. Angolo e buccia crescono insieme.

**Il dubbio che può venire.** Uno spicchio è largo in mezzo e stretto alle punte: non conterà di più il mezzo? No, perché tutti gli spicchi sono fatti allo stesso modo. s₁ e s₂ si possono portare uno sull’altro.

## question twice-as-wide
same: Uguale
twice: Il doppio
four-times: Quattro volte tanto

Uno spicchio ha l’angolo doppio di un altro. Quanta buccia ha?

### answer
Il doppio: è fatto di due spicchi uguali, uno accanto all’altro. I due spicchi segnati hanno lo stesso colore e lo stesso motivo, e insieme fanno lo spicchio largo.

## section slices
title: Uno spicchio che si apre

Trascina B lungo l’equatore e guarda α. Lo spicchio copre α/360 della sfera: con α = 90° un quarto, con α = 180° metà.

### explain
Parti con α piccolo: lo spicchio è una fessura. Poi allargalo, e fermati sui valori che sai controllare a mente. Con 36° deve venire un decimo della sfera.

**L’errore da evitare.** Con α = 180° lo spicchio non è tutta la sfera, ma metà. Per averla tutta serve il giro intero.

Una figura così nel piano non c’è. Lì due rette che partono da un punto non si ritrovano più. Qui si ritrovano dall’altra parte, e chiudono una figura con due lati soltanto.

### more
Uno **spicchio** della sfera sta fra due mezzi cerchi massimi che vanno da un punto al suo opposto. Un giro intero intorno al polo, 360°, è tutta la sfera.

## section statement
title: La formula di Girard

Su una sfera, la somma degli angoli di un triangolo supera sempre 180°. Quello che supera, diviso per 720°, è la parte di sfera che il triangolo copre.

Muovi i vertici: più il triangolo è grande, più la somma supera 180°.

### explain
**Leggila in due passi.** Prima somma i tre angoli e togli 180°. Poi dividi quello che resta per 720.

**Che cosa provare.** Avvicina i tre vertici: la somma scende verso 180°, e T copre quasi niente. Allontanali: crescono tutte e due le cose.

**La differenza con il piano.** Lì la somma è sempre la stessa, e non dice niente sulla grandezza del triangolo. Qui basta conoscere gli angoli.

Perché proprio 720, e non 360? Lo dice la dimostrazione.

## question three-right
Un triangolo ha tre angoli retti. Che percentuale della sfera copre?

### answer
90 + 90 + 90 = 270°, cioè 90° più di 180°. 90/720 = 1/8: il 12,5% della sfera. È il triangolo che va dal polo all’equatore, poi lungo un quarto di equatore, e di nuovo al polo.

## section proof
title: Perché vale

Tre spicchi, uno per vertice, e un conto sulle aree. È il ragionamento di Petrunin.

### explain
**L’idea.** Non sappiamo ancora misurare un triangolo, ma uno spicchio sì: basta il suo angolo. Allora copriamo la sfera con spicchi che partono dai vertici del triangolo, e contiamo quante volte viene coperto ogni pezzo.

È lo stesso trucco di quando appoggi dei fogli su un tavolo: dove si sovrappongono li conti più volte, e poi devi togliere quello che hai contato in più.

Questa formula serve anche dove la sfera non si vede: con lei si dimostra un fatto sui solidi, in [Vertici, spigoli, facce](#/euler-formula/proof).

## step slice
title: Lo spicchio di A

Prolunga i lati AB e AC fino al punto opposto ad A. Fra i due c’è lo spicchio sA, di angolo α: copre α/360 della sfera.

### explain
I lati AB e AC, prolungati, non si allontanano per sempre: si ritrovano nel punto opposto ad A.

sA contiene il triangolo e anche un altro pezzo, quello oltre il lato BC. Per sapere quanto copre serve solo α. Non importa quanto sono lunghi i lati.

## step three
title: Tre spicchi

Fai lo stesso in B e in C. Ogni spicchio contiene il triangolo.

### explain
Ogni spicchio parte da un vertice, attraversa il triangolo e va oltre il lato di fronte: sA oltre BC, sB oltre CA, sC oltre AB.

Il triangolo è l’unico pezzo che sta in tutti e tre. Se sommi le tre aree, quindi, lo conti tre volte. È questo di più che ci farà trovare la sua area.

## step cover
title: Mezza sfera e due triangoli

Ogni spicchio ha, dall’altra parte della sfera, uno spicchio opposto con lo stesso angolo. Insieme, i sei spicchi coprono tutta la sfera una volta. Fanno eccezione il triangolo e la sua copia opposta, coperti tre volte. Allora i tre spicchi fanno mezza sfera, M, più due volte il triangolo T.

### explain
È il passo più difficile: conviene contare i pezzi. I tre cerchi massimi tagliano la sfera in otto pezzi: il triangolo, la sua copia opposta e altri sei.

**Quante volte è coperto ognuno.** I sei pezzi, una volta sola. Il triangolo tre volte, dai tre spicchi. La copia opposta tre volte, dagli altri tre.

**Il conto.** I sei spicchi fanno tutta la sfera, più due triangoli in più e due copie in più: in tutto quattro volte T. I tre spicchi sono la metà di tutto questo, cioè M più due volte T.

## step girard
title: La formula

I tre spicchi coprono (α + β + γ)/360 della sfera, e questo è 1/2 più due volte la parte coperta dal triangolo. Togli 1/2 e dividi per due: il triangolo copre (α + β + γ − 180°)/720 della sfera.

### explain
**Da dove viene 720.** Mezza sfera è 180/360. Se la togli da (α + β + γ)/360, resta (α + β + γ − 180°)/360. Ma questo vale per due triangoli. Per uno solo si divide ancora a metà, e 360 diventa 720.

**Un controllo.** Se la somma fosse proprio 180°, il triangolo coprirebbe zero. Un triangolo vero copre sempre qualcosa: per questo sulla sfera la somma è sempre di più.

### more
Con il raggio uguale a 1 e gli angoli in radianti, la sfera ha area 4π e la formula diventa: area = α + β + γ − π.

## section small
title: Perché sulla Terra non si vede

Questo triangolo ha lati di circa 1.000 km. La somma dei suoi angoli supera 180° di meno di un grado. Trascina i vertici per farlo più grande o più piccolo.

### explain
Sotto la figura ci sono gli angoli, con la loro somma, e le lunghezze dei lati. Guardali insieme mentre trascini un vertice.

Quello che supera 180° segue l’area, non la lunghezza dei lati. In un triangolo piccolo, se tutti i lati diventano la metà, l’area diventa circa un quarto.

Si può anche fare il contrario: tenere fermo il triangolo e [far crescere la sfera](#/curvature/growing).

Prima di rispondere, chiediti quanto è più piccola l’area, non quanto sono più corti i lati.

## question one-km
much: Di molto
one-degree: Di circa un grado
tiny: Di una quantità minuscola

Disegni sulla Terra un triangolo con i lati di 1 km. Di quanto supera 180° la somma dei suoi angoli?

### answer
Di una quantità minuscola: circa due millesimi di secondo d’arco. Con i lati di 100 km sono 22 secondi. Per questo nei disegni sul quaderno, e anche sui campi, la geometria della sfera e quella del piano sembrano la stessa.

## section no-models
title: Niente modellini

I due triangoli hanno gli stessi angoli e la stessa area: il secondo è il primo girato sulla sfera. Due triangoli con gli stessi angoli hanno sempre la stessa area, perché la formula di Girard usa solo gli angoli.

### explain
Trascina A: anche U cambia, perché è sempre la copia di T girata sulla sfera. Il posto è diverso, gli angoli e l’area no.

Nel piano due triangoli con gli stessi angoli possono essere uno piccolo e uno grande. È quello che fa un modellino: cambia la grandezza e tiene la forma.

Per rispondere usa Girard al contrario: parti dall’area della copia, e chiediti che cosa deve succedere agli angoli.

## question double-copy
same-angles: Con gli stessi angoli
larger-angles: Con angoli più grandi
smaller-angles: Con angoli più piccoli

Se provassi a fare una copia del triangolo con tutti i lati doppi, come sarebbero i suoi angoli?

### answer
Più grandi. La copia sarebbe più grande, e sulla sfera un’area più grande vuol dire una somma più grande. Nel piano si possono fare modellini in scala con gli stessi angoli; sulla sfera no.

## section history
title: Una storia lunga

Menelao di Alessandria scrisse un libro sulla sfera, la *Sphaerica*. Tolomeo racconta di sue osservazioni a Roma nell’anno 98. È il testo più antico che conosciamo con la definizione del triangolo sferico. Nel primo libro Menelao dimostra per i triangoli della sfera proposizioni come quelle del primo libro di Euclide. Una di queste dice che i tre angoli insieme superano due retti. Il testo greco è perduto: è arrivato fino a noi tradotto in arabo, poi in latino e in ebraico.

### explain
Fra Menelao e Girard passano più di quindici secoli. Eppure tutti e due guardano la stessa cosa: i tre angoli che superano due retti.

Sono due domande diverse. La prima è «la somma supera 180°?». La seconda è «che cosa ci dice quello che avanza?». Alla prima basta rispondere sì o no. Per la seconda bisogna accorgersi che quello che avanza è una misura.

### more
*Storia documentata.* Il primo a scrivere che l’area è proporzionale a quanto la somma supera 180° fu Albert Girard, in un libro di algebra del 1629. La sua dimostrazione non convinceva nemmeno lui; Cavalieri ne diede una migliore nel 1632. Thomas Harriot lo sapeva già da prima, ma non lo pubblicò.

## section octant
title: Un ottavo di Terra

Parti dal Polo Nord, scendi lungo il meridiano di Greenwich fino all’equatore. Percorri l’equatore verso est per un quarto di giro, poi risali al polo. Hai disegnato un triangolo con tre angoli retti.

### explain
**Da dove vengono i tre angoli retti.** Al polo, fra i due meridiani, c’è un quarto di giro. All’equatore ogni meridiano arriva dritto, ad angolo retto.

Anche i tre lati sono uguali: ognuno è un quarto di giro della Terra. Nel piano un triangolo con i lati uguali ha sempre gli angoli di 60°, e nessun triangolo ha più di un angolo retto.

**Per vederlo.** Taglia un’arancia in due, poi in quattro, poi in otto, sempre passando per il centro e ad angolo retto: quattro pezzi stanno sopra l’equatore e quattro sotto.

## question how-many
Quanti triangoli come questo servono per coprire tutta la Terra?

### answer
8: la somma supera 180° di 90°, e 90/720 = 1/8. Su una Terra sferica sono circa 63,8 milioni di km² ciascuno, su 510 milioni in tutto.
