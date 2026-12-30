<!--
Testo italiano della lezione sul pentagono regolare. Ogni blocco comincia con "## <tipo> <id>",
come in lesson.yaml.
-->

# Il pentagono e la sua stella

## entry extreme-and-mean
title: Media ed estrema ragione
search: sezione aurea; rapporto aureo; numero d’oro; phi; φ

Un segmento è diviso in media ed estrema ragione quando il tutto sta alla parte maggiore come la maggiore sta alla minore. Si chiama anche sezione aurea.

## entry diagonals-of-the-pentagon
title: Diagonali del pentagono regolare
search: pentagono; stella a cinque punte; pentagramma; sezione aurea; rapporto aureo; φ

In un pentagono regolare due diagonali che si incrociano si tagliano in media ed estrema ragione. La parte maggiore è lunga quanto il lato.

## given regular
title: il pentagono è regolare

I cinque lati di ABCDE sono uguali, e sono uguali i cinque angoli.

## given common-unit
title: per assurdo, c’è una misura comune

Supponiamo che una lunghezza u stia un numero intero di volte nel lato, e un numero intero di volte nella diagonale.

## given radius-one
title: il cerchio e il punto di mezzo

Prendiamo OA come unità. OA, OK e OU sono raggi del cerchio e misurano 1 in quella unità. OK è perpendicolare ad AU, e M è a metà di OU.

## section situation
title: Situazione

Sai disegnare una stella a cinque punte senza staccare la penna dal foglio? Sono cinque tratti, e l’ultimo torna al punto di partenza.

A mano libera viene sempre un po’ storta. Come si fa a farla perfetta, con una riga e un compasso?

### explain
Un triangolo con i lati uguali si costruisce con [due cerchi](#/i1). Per il quadrato basta un angolo retto. Con cinque lati è molto più difficile.

La chiave è nella stella stessa. Prima la guardiamo bene, poi la costruiamo.

## section star
title: La stella nel pentagono

ABCDE è un **pentagono regolare**: cinque lati uguali e cinque angoli uguali. Per tracciare la stella salta ogni volta un vertice: A, C, E, B, D, A. Il contorno esterno segue invece l’ordine ABCDE. Gli incroci delle diagonali delimitano il pentagono PQRST.

### explain
Trascina A per girarlo e ingrandirlo.

Nella dimostrazione vedrai perché PQRST è regolare e perché puoi ripetere la costruzione al suo interno.

Con dodici pentagoni regolari si può chiudere un solido, il dodecaedro: lo trovi in [Solo cinque](#/regular-solids).

## question corner

Segui AC e AD: dividono il pentagono nei triangoli ABC, ACD e ADE. Quanti gradi misura ogni angolo del pentagono?

### answer
108°. Gli angoli di un triangolo fanno [180°](#/i32), quindi quelli del pentagono fanno 3 × 180° = 540°. Sono cinque e tutti uguali: 540° diviso 5.

## section statement
title: Come si tagliano le diagonali

Le diagonali AC ed EB si incrociano in P. Allora:

- la parte maggiore, PC, è **lunga quanto il lato**;
- AC sta a PC **come PC sta ad AP**.

### explain
In parole: tutta la diagonale sta alla parte grande come la parte grande sta alla piccola. PC compare due volte: fa da riferimento nel primo rapporto, da parte confrontata nel secondo. Segui A, P, C lungo la diagonale.

Euclide chiama questo taglio **media ed estrema ragione**. Oggi si dice spesso sezione aurea.

## section proof
title: Perché

Bastano gli angoli del pentagono e due triangoli della stessa forma.

### explain
Segui le aperture di 36°, 72° e 108° nei triangoli usati nei prossimi passi.

## step angles
title: Angoli di 36°

Il triangolo ABC ha due lati uguali, AB e BC, e in B un angolo di 108°. Per I.5 e I.32 restano 72° da dividere fra due angoli uguali: **36° ciascuno**.

EAB e ABC sono congruenti per I.4: i lati del pentagono sono uguali e comprendono 108°. Quindi anche l’angolo in B fra AB ed EB è di 36°.

### explain
Ogni triangolo fatto da due lati vicini e da una diagonale ha questi angoli: 36°, 108°, 36°.

## step as-long-as-the-side
title: PC è lungo quanto il lato

Guarda il triangolo BCP. In B ci sono 108° − 36° = **72°**. In C ci sono 36°. Per arrivare a 180° ne mancano 72°, in P. Due angoli uguali, quindi due lati uguali: **PC = BC**.

### explain
È la I.6: se due angoli di un triangolo sono uguali, sono uguali i lati che hanno di fronte.

## step same-shape
title: Due triangoli della stessa forma

Il triangolo ABP ha due angoli di 36°, in A e in B. Anche il triangolo ABC ne ha due, in A e in C. In ordine corrispondente sono ABC e APB: i 108° sono in B e in P. Per la VI.4 i lati sono in proporzione: **AC sta ad AB come AB sta ad AP**.

### explain
In ognuno dei due c’è un lato lungo, di fronte ai 108°, e due corti uguali. Nel grande, ABC, sono AC e AB. Nel piccolo, che sta dentro il grande, sono AB e AP. Il lato corto del grande è il lato lungo del piccolo.

## step ratio
title: Il taglio

AB e PC hanno la stessa lunghezza. Metti PC al posto di AB nella proporzione: **AC sta a PC come PC sta ad AP**.

### explain
AC è maggiore di PC, quindi dalla proporzione PC è maggiore di AP. Cambia i nomi ciclicamente per le altre diagonali e leggi il pentagono nel verso opposto per l’altro incrocio di ciascuna diagonale.

## section number
title: Che numero è?

Usa AB come unità e chiama d il rapporto AC/AB. Poiché AC contiene una parte uguale al lato e un avanzo positivo, d > 1. La parte maggiore è lunga 1, quindi la minore è d − 1.

### explain
La proporzione dice che d sta a 1 come 1 sta a d − 1. Poiché d − 1 è positivo, puoi moltiplicare per d − 1 e ottenere d × (d − 1) = 1, oppure **d² = d + 1**.

Il numero che funziona è **(1 + √5)/2, circa 1,618**. Si scrive con la lettera greca φ, «fi».

Trascina A: la grandezza cambia, il rapporto no.

### more
Come si trova? d² − d = 1. Aggiungi 1/4 da tutte e due le parti: a sinistra c’è il quadrato di d − 1/2, a destra 5/4. Quindi (d − 1/2)² = 5/4. Poiché d > 1, scegli la radice positiva: d − 1/2 = √5/2.

Per avere d² basta aggiungere 1 a d. Dividi d(d − 1) = 1 per d: ottieni d − 1 = 1/d, circa 0,618.

## question ten

Un pentagono regolare ha il lato di 10 centimetri. Quanto è lunga la diagonale, arrotondata al centimetro?

### answer
16 centimetri. Moltiplica per il valore esatto φ: 10φ cm ≈ 16,18034 cm. Arrotonda una sola volta, alla fine.

## section no-measure
title: Nessun righello, un’altra volta

Il lato e la diagonale del quadrato [non hanno una misura comune](#/diagonal). Dimostriamo che succede anche nel pentagono usando quello interno.

### explain
La strada è la stessa: supporre che una misura comune ci sia, trovare una figura più piccola con lo stesso problema, e ricominciare. Qui la figura più piccola è già disegnata.

## step suppose
title: Supponiamo che ci sia

Fissa una sola unità positiva u. Supponi che misuri un numero intero di volte il lato AB, lungo s, e la diagonale AC, lunga d.

### explain
Ricorda la regola: se u misura due lunghezze, misura anche la loro differenza.

## step small-side
title: Misura il lato piccolo

Leggi A, P, Q, C in quest’ordine. PC e AQ valgono entrambi s. Quindi AP = d − s e PQ = AQ − AP = 2s − d. La stessa unità u misura AP e PQ.

### explain
Ripeti sulle cinque diagonali: i cinque segmenti centrali, come PQ, sono tutti lunghi 2s − d. L’angolo interno QPT è adiacente a BPC sulla retta BE, con B, P, T ed E in ordine e PQ nella direzione di PC. Poiché BPC è 72°, QPT misura 108°. La stessa coppia di angoli ricorre a ogni vertice interno. Quindi PQRST ha lati e angoli uguali ed è regolare.

## step folded-tip
title: Misura la diagonale piccola

Le punte APT e RPT hanno la stessa base PT e gli stessi angoli, 36° alla punta e 72° ai due estremi della base. Per la VI.4 il fattore fra i lati corrispondenti è 1. RP = AP, quindi u misura anche la diagonale interna RP.

### explain
Nella punta esterna PAT = 108° − 36° − 36° = 36°. AP e AT sono uguali perché sono avanzi di diagonali uguali dopo aver tolto un lato. Per I.5 e I.32 si ottengono due angoli di 72° sulla base.

In PQRST, già dimostrato regolare, RP e RT sono diagonali uguali. Sono i terzi lati di triangoli congruenti per I.4, costruiti su due lati consecutivi e l’angolo compreso di 108°. In R ciascuna diagonale lascia 36° vicino al lato adiacente, come nella figura esterna. Fra le diagonali restano 36°, quindi gli altri due angoli di RPT sono 72° ciascuno, per I.5 e I.32.

## step less-than-half
title: È meno della metà

In un pentagono regolare la diagonale è più lunga del lato. Nel piccolo la diagonale è lunga AP e il lato è PQ, quindi AP è più lungo di PQ. Insieme fanno un lato grande. Quindi **PQ è meno di mezzo lato**.

### explain
A ogni stella il lato si riduce di più della metà. È circa 0,38 volte quello di prima.

## step impossible
title: È impossibile

La stessa unità u misura lato e diagonale del pentagono interno, che è regolare. Puoi quindi ripetere il ragionamento. Il numero intero positivo di tacche del lato cala almeno di una a ogni ripetizione. Non può restare positivo indefinitamente.

### explain
Se φ fosse una frazione m/n di interi positivi, l’unità AB/n misurerebbe AB n volte e AC m volte. Il regresso lo esclude. Confronta il [conteggio nella diagonale del quadrato](#/diagonal/proof/impossible).

## section build-it
title: Costruiscilo

Il cerchio c’è già, con il centro O e il vertice A. Trova gli altri quattro vertici del pentagono, B, C, D ed E. Hai anche due punti di aiuto: K, all’estremità di un raggio perpendicolare, e M, a metà di OU, dalla parte opposta ad A. Il diametro e il raggio perpendicolare sono già tracciati.

### explain
Se vuoi una traccia:

1. il cerchio con il centro in M che passa per K taglia il segmento OA in un punto, N;
2. trova la retta che taglia ON a metà ad angolo retto, con due cerchi: uno con il centro in O che passa per N, l’altro con il centro in N che passa per O. Unisci i loro due incroci F e G;
3. quella retta taglia il cerchio grande in due vertici;
4. con il compasso puntato prima in B e poi in E, sempre aperto fino ad A, scegli ogni volta l’intersezione con il cerchio grande diversa da A. Sono C e D. Puoi anche scambiare l’ordine delle ultime due mosse.

## question five-corners

Trova B, C, D ed E, i vertici del pentagono regolare che ha un vertice in A.

### answer
Ecco il pentagono: i lati si disegnano da soli. Con le guide già date, questa procedura usa cinque cerchi e una retta. Il disegno di riferimento colloca C e D con rotazioni di 72°: sono gli stessi punti che trovi con le ultime due circonferenze.

## section why-it-works
title: Perché viene giusto

La costruzione nasconde il triangolo della stella. Prendiamo il raggio come unità: OA è lungo 1.

### explain
Nella stella regolare da cui siamo partiti, il triangolo ACD ha due lati lunghi una diagonale e uno lungo un lato. In A restano 108° − 2 × 36° = 36°. Le due diagonali sono uguali perché ciascuna chiude un triangolo con due lati del pentagono e 108° fra loro (I.4). In C e in D ci sono quindi due angoli di 72°. Cerchiamo un triangolo della stessa forma, con il vertice da 72° nel centro del cerchio.

## step golden-cut
title: Il taglio giusto

Misura in raggi: dividi ogni lunghezza per OA. Così OM vale 1/2 e OK vale 1. Per I.47, MK² vale 5/4 in queste unità quadrate, e MN = MK per la definizione di cerchio.

### explain
La distanza MN in raggi è fra 1/2 e 3/2: i quadrati di questi estremi delimitano 5/4. Quindi sul segmento MA il punto N è oltre O e prima di A. Chiama x il rapporto ON/OA. Allora (x + 1/2)² = 5/4 e x(x + 1) = 1.

Se cambi il raggio, le lunghezze cambiano e il rapporto x resta fisso. Da x > 0 segue 1/x = x + 1. Ponendo d = 1/x si ha d(d − 1) = 1 e d > 1, quindi è lo stesso rapporto φ trovato per diagonale e lato.

## step triangle
title: Un angolo di 72°

Le due intersezioni F e G dei cerchi di centri O e N determinano la perpendicolare a ON nel suo punto medio J. Per la I.4 i triangoli OJB e NJB sono congruenti, quindi OB = NB.

### explain
Ogni intersezione ha la stessa distanza da O e N. Per F, i triangoli OJF e NJF sono congruenti per la I.8: OF = NF, OJ = NJ e JF è comune. Gli angoli adiacenti in J sono uguali, dunque retti. Lo stesso vale per G. La retta FG è dunque la perpendicolare a ON in J.

Per la VI.5, ONB ha gli angoli di ACD: ON corrisponde al lato corto CD e OB e NB alle diagonali AC e AD, perché OA : ON = φ. L’angolo in O è opposto al lato lungo NB e corrisponde a un angolo di 72°. È un quinto di giro.

## step all-five
title: Cinque volte

Per riflessione anche AOE vale 72°. Le corde uguali fissano altri due settori di 72° (I.8). Fra C e D restano 72°. I cinque lati sono uguali per la I.4.

### explain
Da B scegli l’incrocio C diverso da A: BC = AB. I.8 uguaglia gli angoli centrali corrispondenti. Da E ripeti con D. L’ultimo settore è 360° − 4 × 72° = 72°.

Anche gli angoli del pentagono sono uguali: ognuno è la somma di due angoli alla base di triangoli centrali congruenti.

## section history
title: Due costruzioni

Nella IV.10 degli *Elementi* si costruisce un triangolo isoscele con gli angoli alla base doppi dell’angolo al vertice. La IV.11 lo usa per iscrivere il pentagono nel cerchio.

### explain
Nella costruzione di questa lezione il triangolo con angoli 36°, 72° e 72° serve a trovare subito l’angolo al centro tra due vertici consecutivi. Euclide iscrive prima un triangolo nel cerchio e ne biseca due angoli.

## section flowerbed
title: Un’aiuola a cinque lati

Hai piantato cinque paletti per un’aiuola a forma di pentagono convesso, con i lati di 3 metri. Per controllare che sia regolare non serve misurare gli angoli: basta uno spago.

### explain
Se i cinque lati sono uguali e anche le cinque diagonali sono uguali, i triangoli formati da tre vertici consecutivi hanno tre coppie di lati corrispondenti uguali. Per la I.8 hanno anche gli angoli uguali, e il pentagono è regolare.

Solo i lati uguali non bastano: un pentagono di cinque aste si può schiacciare.

## question string

Il lato è di 3 metri. Quanto dev’essere lungo lo spago per le diagonali, in metri? Usa 1,618, e arrotonda al centimetro.

### answer
4,85 metri: 3 × 1,618 fa 4,854. È una misura pratica al centimetro: la diagonale esatta sarebbe 3φ m. Uno spago arrotondato può aiutarti a rilevare errori visibili, mentre la regolarità esatta richiede uguaglianze esatte.
