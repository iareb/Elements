<!--
Testo italiano della lezione 0. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Dopo l'intestazione possono venire dei campi "nome: valore", poi una riga vuota e il testo in Markdown.
-->

# Che cos’è uno spazio

## entry metric-space
title: Spazio metrico
search: spazio; distanza; metrica; disuguaglianza triangolare

Un insieme non vuoto di punti con una distanza. La distanza è un numero per ogni coppia. Vale zero fra un punto e se stesso ed è positiva fra punti distinti. È la stessa nei due versi e passare per un terzo punto non accorcia la distanza.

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

Da casa vuoi andare in biblioteca. In linea d’aria sono 500 metri. Nel quartiere le strade formano una griglia di isolati da 100 metri. Il percorso più breve lungo le strade è di 700 metri. Se passi in panetteria ne percorri 900. Cambia la distanza fra casa e biblioteca?

### explain
La biblioteca è quattro isolati a destra e tre in alto. Ogni percorso lungo le strade deve coprire almeno quei quattro isolati in orizzontale e quei tre in verticale. Farli senza tornare indietro basta, per un totale di sette isolati.

Prima di rispondere, prova a dire a chi servirebbe il primo numero, e a chi il secondo.

## question which-distance
air: I 500 metri in linea d’aria
streets: I 700 metri lungo le strade
both: Tutte e due: dipende da come ci si può muovere

Qual è la distanza fra casa e biblioteca?

### answer
Vanno bene tutte e due. Il segmento dritto misura 500 m. Il percorso più breve lungo le strade misura 700 m. Passare in panetteria allunga il tuo giro a 900 m e lascia intatte entrambe le distanze. Quando dici «distanza» hai già scelto come misurare.

## section try-it
title: Provalo

Su un foglio a quadretti segna un punto dove si incrociano due righe. Spostati di 4 quadretti verso destra e di 3 verso l’alto, e segna il secondo punto. Poi unisci i due punti con il righello.

### explain
Lungo le righe contare è facile: ogni lato di quadretto vale 1. In diagonale no. La diagonale di un quadretto è più lunga del suo lato, quindi non puoi contare i quadretti che attraversi.

Se non conosci ancora il teorema di Pitagora usa la striscia di carta: segna la lunghezza e riportala lungo una riga.

## question squared-paper

Contando lungo le righe hai fatto 7 quadretti. Quanti lati di quadretto misura, invece, il segmento dritto fra i due punti?

### answer
Misura 5. I due spostamenti sono i lati corti di un triangolo rettangolo, e il segmento dritto è il lato lungo. Per il teorema di Pitagora il suo quadrato è 4 × 4 + 3 × 3 = 25, e 25 è 5 × 5. Puoi controllare con una striscia ritagliata dallo stesso foglio. Lo stesso conto, con due punti qualsiasi: [Quanto sono lontani](#/coordinates/distance).

## section distance
title: La distanza

Per andare da A a B puoi spostarti prima in orizzontale, fino ad H, e poi in verticale. Il segmento AB è la strada dritta. Trascina A e B e confronta le tre lunghezze: AB non supera mai AH e HB messi insieme.

### explain
Quando trascini B guarda il triangolo. Se B è quasi alla stessa altezza di A, il lato HB è corto, e la strada con la svolta è poco più lunga di quella dritta. Se i due spostamenti sono simili, la differenza è grande.

Le due strade hanno la stessa lunghezza se almeno uno spostamento è zero. Porta B alla stessa altezza di A, poi sulla stessa verticale. In entrambi i casi un tratto è lungo zero e la svolta scompare. Se A e B coincidono, tutte e tre le lunghezze valgono zero.

### more
Quando entrambi gli spostamenti hanno lunghezza positiva, il quadrato di AB è la somma dei quadrati di AH e HB per il [teorema di Pitagora](#/i47/statement), la I.47 di Euclide.

## section detour
title: Una deviazione

Da A a B puoi andare dritto oppure passare per M. Trascina M e confronta AM + MB con AB.

### explain
M è una tappa nel piano euclideo. Prova «Tappa a metà» e «Tappa appena fuori». In entrambi i casi puoi leggere 4,03, perché le misure della figura sono osservazioni arrotondate. In quale dei due la tappa è proprio sulla strada dritta?

Prova anche a portare M oltre A, o oltre B, senza uscire dalla linea dritta. È un caso facile da dimenticare.

## question when-equal
never: Mai: passare per M allunga sempre
between: Quando M sta sul segmento fra A e B
line: Quando M sta sulla retta per A e B, in qualunque posizione

Quando il percorso che passa per M è lungo esattamente come AB?

### answer
Nel piano euclideo l’uguaglianza vale se M è sul segmento AB, compresi gli estremi. Se M è sulla stessa retta oltre A o B, fai un tratto in più all’andata e al ritorno. Fuori dalla retta, AM e MB sono due lati di un triangolo e insieme superano AB per la I.20. Per decidere se i due percorsi sono esattamente uguali, guarda dove sta M.

## section statement
title: Spazio metrico

Uno spazio metrico è un insieme non vuoto di punti con una distanza: un numero per ogni coppia, con quattro regole.

**1.** Non è mai negativa. **2.** Vale zero fra un punto e se stesso ed è positiva fra punti distinti. **3.** Da A a B è la stessa che da B ad A.

**4.** Passare per un terzo punto M non accorcia: AM + MB non è mai minore di AB (disuguaglianza triangolare).

### explain
Le regole non dicono *come* si calcola la distanza. Dicono che cosa deve rispettare, qualunque essa sia. Ognuna esclude qualcosa.

**La seconda** dice sia che stare in A costa zero, sia che fra due punti diversi la distanza è positiva. **La terza** esclude le strade a senso unico quando all’andata e al ritorno servono percorsi minimi di lunghezza diversa.

**La quarta** lascia spazio a una sosta che non allunga il giro. Riprendi la griglia della biblioteca e fermati dopo i quattro isolati orizzontali. Nel piano euclideo i due tratti misurano insieme 700 m, più dei 500 m del segmento. Per il taxi quei 700 m sono già la distanza. La stessa sosta dà uguaglianza per il taxi anche se è fuori dal segmento euclideo.

### more
In uno spazio con tre punti puoi dare distanza 1 a ogni coppia di punti distinti e 0 a ogni punto da se stesso. Le quattro regole valgono. Passando per il terzo punto sommi 1 + 1 e ottieni 2, mentre la distanza diretta è 1. Le regole, da sole, non garantiscono che ci sia una tappa intermedia a costo zero in più.

## question all-ones
yes: Sì, perché tutti i numeri sono positivi
zero: No, perché la distanza da A ad A deve valere zero
order: No, perché la distanza cambia nei due versi

Immagina invece una tabella con 1 in ogni casella, anche fra A e A. Definisce una distanza?

### answer
No. Restare in A deve costare zero. Sostituisci con 0 le caselle da ogni punto a se stesso e ottieni la distanza dell’esempio.

## section plane
title: Piano euclideo

Il piano euclideo è l’insieme delle coppie di numeri (x, y), con la distanza data dal teorema di Pitagora: la radice quadrata della somma dei quadrati dei due spostamenti, uno in orizzontale e uno in verticale.

Parti dall’origine O e usa come unità il segmento OU. Leggi ogni coppia nell’ordine orizzontale, poi verticale. Un numero negativo indica sinistra oppure basso.

### explain
All’inizio A è in (−2, −1) e B in (2, 2). Per arrivare ad H fai il tratto orizzontale. H ha il primo numero di B e il secondo di A, quindi è in (2, −1). Per arrivare a B fai poi il tratto verticale.

Da A a B vai di 4 verso destra e di 3 verso l’alto. Quale lunghezza al quadrato dà 4² + 3² = 25? È 5. Questa operazione si chiama *radice quadrata*. Se torni da B ad A, gli spostamenti diventano −4 e −3. Le lunghezze dei due tratti restano 4 e 3.

### more
Chiamiamo x il primo numero e y il secondo. I pedici 1 e 2 indicano il punto di partenza e quello di arrivo. Le barre in |x₂ − x₁| e |y₂ − y₁| indicano di prendere la differenza senza segno. Per la distanza AB puoi scrivere √((x₂ − x₁)² + (y₂ − y₁)²), perché i quadrati di un numero e del suo opposto coincidono.

Prova a invertire i punti e controlla i segni. Puoi ritrovare il procedimento in [Quanto sono lontani](#/coordinates/distance).

## section taxicab
title: Distanza del taxi

In una città a isolati regolari un taxi segue le strade. La distanza del taxi è la somma degli spostamenti orizzontale e verticale presi senza segno. È la lunghezza minima di un percorso fatto di tratti in quelle due direzioni.

### explain
Prova a portare B a sinistra e più in basso di A. Ogni percorso deve coprire almeno la differenza orizzontale e quella verticale. Puoi fare proprio quelle due lunghezze andando solo verso sinistra e verso il basso. Se fai un tratto verso destra o verso l’alto, poi devi recuperarlo e il percorso si allunga. Lo stesso conto vale per qualunque posizione di B, scegliendo in ciascuna direzione il verso che ti avvicina.

### more
I punti sono quelli del piano euclideo, ma la distanza è un’altra: quindi è un altro spazio. Anche questa distanza rispetta le quattro regole.

Sul foglio quadrettato della biblioteca si può svoltare a un numero finito di incroci lungo un percorso minimo. Il modello del piano del taxi permette di svoltare a qualsiasi coordinata, anche fra due righe della griglia. Se entrambi gli spostamenti sono diversi da zero, questo dà infiniti percorsi minimi.

## question which-path
one-turn: Quello con una svolta sola
two-turns: Quello con due svolte
same: Sono lunghi uguali

Un taxi va da A a B, che è più a destra e più in alto. Può andare tutto a destra e poi tutto in su, con una svolta. Oppure a destra fino a metà, poi in su, poi di nuovo a destra, con due svolte. Quale percorso è più corto?

### answer
Sono lunghi uguali. Svoltare non cambia il conto: verso destra devi fare in tutto gli stessi metri, e così verso l’alto. Nella figura i percorsi sono tre: A–H–B, A–K–B e A–P–Q–B. Trascina A e B: restano lunghi uguali fra loro, e mai più corti del segmento AB.

## section taxicab-circle
title: La circonferenza del taxi

Una circonferenza raccoglie i punti alla stessa distanza dal centro. Nel piano euclideo è la curva rotonda che conosci. Se però cambia il modo di misurare, può cambiare anche la forma.

### explain
La definizione non è cambiata: tutti i punti alla stessa distanza da un centro. È cambiato il modo di contare la distanza, e la forma l’ha seguito.

Lungo un lato del quadrato ogni passo toglie da una parte quello che aggiunge dall’altra. Per questo i lati sono dritti.

Vista con gli occhi del piano euclideo la figura ha quattro punte. Per il taxi tutti i punti sul bordo sono alla stessa distanza da O.

## question what-shape
round: Una circonferenza rotonda, come sempre
flat: Un quadrato con i lati orizzontali e verticali
tilted: Un quadrato appoggiato su un vertice

Parti da O e puoi muoverti solo in orizzontale e in verticale. Che forma fanno tutti i punti a distanza 2, contando come il taxi?

### answer
Il bordo di un quadrato appoggiato su un vertice. Dai quattro punti a distanza 2 sugli assi partono i lati. Per esempio, andando da (2, 0) a (0, 2) quello che togli a uno spostamento lo aggiungi all’altro. La somma resta 2.

P si muove liberamente. Cerca un punto dentro, uno sul bordo e uno fuori. Prova anche passi frazionari, per esempio 1 e mezzo a destra e mezzo in alto. Confronta OH + HP con 2. All’interno è minore, sul bordo è uguale e all’esterno è maggiore. Come nel [cerchio euclideo](#/figures/circle), la circonferenza è il bordo della regione.

La linea tratteggiata è la circonferenza solita, di raggio 2. Il quadrato la tocca solo nei quattro vertici: lì ci si muove in una direzione sola, e le due distanze coincidono.

## section return
title: Dove lo ritrovi

Il navigatore conta i chilometri lungo le strade; per un elicottero conta la linea d’aria. Stessi luoghi, due distanze.

Anche la superficie della Terra, se la pensiamo come una sfera, è uno spazio. Se puoi muoverti in qualunque direzione restando sulla superficie, la distanza fra due città è la lunghezza dell’arco più corto che le unisce su un cerchio con lo stesso centro della Terra. Per città in punti opposti tutti gli archi di mezzo cerchio massimo hanno la stessa lunghezza. Il segmento dritto passerebbe sottoterra.

Prima di chiederti quanto è lontano un posto, chiediti come ci si può muovere.

### explain
Cambiare distanza può cambiare quali percorsi sono minimi e quali punti stanno su una circonferenza. Pensa al segmento e al giro del taxi. Ora esprimi la stessa distanza in centimetri anziché in metri. Tutte le lunghezze positive sono moltiplicate per 100. Quale percorso diventa più breve di un altro? Nessuno, perché l’ordine delle lunghezze si conserva. Anche gli angoli della figura restano gli stessi.

Le prossime lezioni ne visitano altri: la superficie di una sfera e il piano iperbolico.

## section euclids-road
title: La strada di Euclide

Qui la distanza è un numero, calcolato dalle coordinate. È un modo moderno di cominciare. Nel Libro I degli *Elementi* Euclide non misura i segmenti con i numeri: li confronta, e dice se sono uguali, maggiori o minori.

La proposizione I.20 di Euclide dice che in un triangolo vero e proprio due lati insieme superano il terzo. Nel piano, se i tre punti distinti sono in fila, puoi invece confrontare le lunghezze contando i tratti sulla stessa retta, come in [Una deviazione](#/space/detour).

### explain
La regola generale di uno spazio metrico ammette l’uguaglianza. La I.20 invece dimostra una disuguaglianza stretta sotto le ipotesi di Euclide. Le misure che hai osservato nella figura aiutano a trovare la differenza fra i casi. La ragione del risultato viene dalle ipotesi e dalla dimostrazione.
