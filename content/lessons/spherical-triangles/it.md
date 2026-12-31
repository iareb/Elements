<!--
Testo italiano della lezione sui triangoli della sfera. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
α, β e γ sono gli angoli in A, B e C; sA, sB e sC gli spicchi del triangolo nei suoi vertici, M mezza sfera; T il triangolo.
-->

# Triangoli sulla sfera

## entry girard
title: Formula di Girard
search: Girard; area del triangolo sferico; eccesso; eccesso sferico; triangolo sferico; somma degli angoli sulla sfera

Scegli tre vertici distinti, senza coppie di antipodi e fuori da un solo cerchio massimo. Il triangolo sferico è la regione convessa delimitata dagli archi minori. L’**eccesso sferico** E è la somma degli angoli meno 180°. È positivo e il triangolo copre E/720° della sfera.

## entry slice
title: Spicchio della sfera
search: spicchio; fuso sferico; luna; lune; spicchio d'arancia

La parte di sfera fra due mezzi cerchi massimi che vanno da un punto al punto opposto, come uno spicchio d’arancia. La sua area è proporzionale al suo angolo.

## given triangle
title: il triangolo

Tre punti A, B, C distinti, non antipodali a coppie e fuori da un solo cerchio massimo. T è la regione convessa delimitata dai tre archi minori.

## assumption slices
title: l’area degli spicchi

Assumiamo che l’area del fuso sia proporzionale alla sua apertura anche per angoli arbitrari. Il giro intero di 360° dà l’intera sfera, quindi un fuso di angolo α ne copre α/360°.

## section situation
title: Situazione

Sbucci un’arancia e la dividi in spicchi. Uno spicchio va da un polo all’altro, largo in mezzo e stretto alle punte.

Quanto è grande uno spicchio, rispetto all’arancia intera?

### explain
Per dire a qualcuno quale spicchio hai in mano, quante misure servono?

Tutti gli spicchi vanno da un polo all’altro. Per distinguerli guarda dall’alto la punta dello spicchio. In quel punto le tracce dei due tagli indicano le direzioni di partenza. [Prova come si misura la svolta](#/great-circles/local-directions).

## section try-it
title: Provalo

Qui gli spicchi partono dal Polo Nord e arrivano al Polo Sud, come quelli di un’arancia.

### explain
Due spicchi di 45° affiancati danno un angolo di 90° e coprono un quarto della sfera. Se dividi la buccia in dieci spicchi uguali, ognuno misura 36° e ne copre un decimo. Tre insieme danno 108° e tre decimi. Per aperture qualsiasi assumiamo la stessa proporzionalità.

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

Il **fuso sferico** è la parte di sfera fra due semicerchi massimi che congiungono un punto al suo antipode. I due semicerchi qui sono meridiani da polo a polo. Trascina B sull’equatore: l’apertura α si misura al polo, fra le due direzioni di partenza.

### explain
Prima di premere 36°, 90° o 180°, prevedi la quota di sfera per ciascuna apertura. Ottieni un decimo, un quarto e metà. La figura sceglie l’apertura minore da 0° a 180°: a 270° di longitudine rispetto ad A ritrovi 90° dall’altra parte.

**L’errore da evitare.** Con α = 180° lo spicchio non è tutta la sfera, ma metà. Per averla tutta serve il giro intero.

Una figura così nel piano non c’è. Lì due rette che partono da un punto non si ritrovano più. Qui si ritrovano dall’altra parte, e chiudono una figura con due lati soltanto.

### more
Uno **spicchio** della sfera sta fra due mezzi cerchi massimi che vanno da un punto al suo opposto. Un giro intero intorno al polo, 360°, è tutta la sfera.

## section statement
title: La formula di Girard

Scegli tre vertici distinti, senza coppie di antipodi e fuori da un solo cerchio massimo. Il triangolo sferico è la regione convessa delimitata dagli archi minori. L’**eccesso sferico** E è la somma degli angoli meno 180°. È positivo e il triangolo copre E/720° della sfera.

### explain
**Leggila in due passi.** Somma gli angoli in gradi, sottrai 180° e dividi per 720°. Moltiplica la frazione ottenuta per 100 per esprimerla come percentuale.

Per un confronto controllato, vai all’[ottante](#/spherical-triangles/octant). Tieni fissi il polo e un punto dell’equatore. Sposta l’altro punto in longitudine: i due angoli all’equatore restano retti e cambia solo l’apertura al polo.

**La differenza con il piano.** Lì la somma è sempre la stessa, e non dice niente sulla grandezza del triangolo. Qui basta conoscere gli angoli.

Perché proprio 720, e non 360? Lo dice la dimostrazione.

## question three-right
Un triangolo sferico ha tre angoli retti. Qual è la percentuale esatta di sfera che copre?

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

Prolunga gli archi AB e AC fino ad A1, antipode di A. Scegli il fuso che contiene T. Per la proporzionalità delle aree, sA copre α/360° della sfera.

### explain
I lati AB e AC, prolungati, non si allontanano per sempre: si ritrovano nel punto opposto ad A.

sA contiene il triangolo e anche un altro pezzo, quello oltre il lato BC. Per sapere quanto copre serve solo α. Non importa quanto sono lunghi i lati.

## step three
title: Tre spicchi

Ripeti in B e C. Ogni fuso è l’intersezione delle due semisfere dei lati incidenti che contengono T. Le tre semisfere insieme individuano T.

### explain
Ogni spicchio parte da un vertice, attraversa il triangolo e va oltre il lato di fronte: sA oltre BC, sB oltre CA, sC oltre AB.

Il triangolo è l’unico pezzo che sta in tutti e tre. Se sommi le tre aree, quindi, lo conti tre volte. È questo di più che ci farà trovare la sua area.

## step cover
title: Mezza sfera e due triangoli

Abbina a ogni fuso il suo opposto di uguale area. I sei fusi coprono una volta i pezzi misti e tre volte T e T′. Dimezza il conto: i tre fusi di partenza coprono mezza sfera più due volte T.

### explain
È il passo più difficile: conviene contare i pezzi. I tre cerchi massimi tagliano la sfera in otto pezzi: il triangolo, la sua copia opposta e altri sei.

Per ogni lato segna + se il punto sta nella semisfera che contiene T, − se sta nell’altra. Una coppia di segni uguali vale una copertura: con ++ è un fuso iniziale, con −− il suo opposto. In T hai +++ e tre coppie uguali; in T′ hai −−− e altre tre. In un pezzo misto, per esempio −++, c’è una sola coppia uguale. I confini hanno area zero.

Se t è la frazione occupata da T, i sei fusi danno 1 + 4t, contando le coperture ripetute. Per simmetria i tre fusi iniziali ne danno la metà, 1/2 + 2t.

### acts
- In T i tre segni sono +. Contalo tre volte.
- Oltre BC, un segno cambia. Conta solo il fuso di A.
- In T′ i tre segni sono −. Contalo tre volte.
- Riunisci i pezzi, poi dividi per due per i tre fusi iniziali.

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
Per 1 km di lato l’eccesso è circa 0,0022″. Un secondo d’arco (1″) è 1/3600 di grado. Con 100 km di lato l’eccesso è circa 22″. Una lettura arrotondata a 180,00° può quindi nascondere un eccesso positivo.

## section no-models
title: Niente modellini

I due triangoli hanno gli stessi angoli e la stessa area: il secondo è il primo girato sulla sfera. Due triangoli con gli stessi angoli hanno sempre la stessa area, perché la formula di Girard usa solo gli angoli.

### explain
Trascina A: anche U cambia, perché è sempre la copia di T girata sulla sfera. Il posto è diverso, gli angoli e l’area no.

Nel piano due triangoli con gli stessi angoli possono essere uno piccolo e uno grande. È quello che fa un modellino: cambia la grandezza e tiene la forma.

Per rispondere usa Girard al contrario: parti dall’area della copia, e chiediti che cosa deve succedere agli angoli.

## question double-copy
same-angles: Lo stesso
larger-angles: Il doppio
smaller-angles: La metà

Se sulla stessa sfera un altro triangolo ha area doppia, quanto vale il suo eccesso rispetto al primo?

### answer
Il doppio: sulla stessa sfera l’area è proporzionale all’eccesso. Se conosci solo la somma degli angoli non puoi ricavare i singoli angoli. I due triangoli disegnati hanno la stessa area perché uno si ottiene dall’altro con una rotazione.

## section history
title: Una storia lunga

*Storia documentata.* Nel primo libro della *Sphaerica*, Menelao di Alessandria studia i triangoli sulla sfera con un impianto vicino al primo libro degli *Elementi*. Una proposizione sulla somma degli angoli afferma che supera due retti. La *Sphaerica* si è trasmessa attraverso traduzioni.

### explain
Fra Menelao e Girard passano più di quindici secoli. Eppure tutti e due guardano la stessa cosa: i tre angoli che superano due retti.

Sono due domande diverse. La prima è «la somma supera 180°?». La seconda è «che cosa ci dice quello che avanza?». Alla prima basta rispondere sì o no. Per la seconda bisogna accorgersi che quello che avanza è una misura.

### more
La domanda sull’area si può verificare nella [dimostrazione della formula di Girard](#/spherical-triangles/proof), confrontando un triangolo e i suoi fusi.

## section octant
title: Un ottavo di Terra

Parti dal Polo Nord, scendi lungo il meridiano di Greenwich fino all’equatore. Percorri l’equatore verso est per un quarto di giro, poi risali al polo. Hai disegnato un triangolo con tre angoli retti.

### explain
**Da dove vengono gli angoli retti.** Sul [foglio tangente all’equatore](#/great-circles/local-directions) la riflessione rispetto al piano del meridiano scambia est e ovest. Le due aperture uguali fanno 180°, quindi ciascuna vale 90°. Al polo la differenza di longitudine è un quarto di giro. Prima di scegliere 65°, prevedi quali angoli cambieranno.

Anche i tre lati sono uguali: ognuno è un quarto di giro della Terra. Nel piano un triangolo con i lati uguali ha sempre gli angoli di 60°, e nessun triangolo ha più di un angolo retto.

**Per vederlo.** Taglia un’arancia in due, poi in quattro, poi in otto, sempre passando per il centro e ad angolo retto: quattro pezzi stanno sopra l’equatore e quattro sotto.

## question how-many
Quanti triangoli come questo servono per coprire tutta la Terra?

### answer
8. La somma supera 180° di 90°, quindi 90/720 = 1/8. Con il raggio medio terrestre sono circa 63,8 milioni di km² su 510 milioni in tutto. Sposta ora I a 65°: gli angoli all’equatore restano retti, l’eccesso è 65° e il triangolo occupa 65/720 della sfera. L’equatore divide a metà il fuso fra i due meridiani.
