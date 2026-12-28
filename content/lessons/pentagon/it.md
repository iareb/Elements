<!--
Testo italiano della lezione sul pentagono regolare. Ogni blocco comincia con "## <tipo> <id>",
come in lesson.yaml.
-->

# Il pentagono e la sua stella

## entry extreme-and-mean
title: Media ed estrema ragione
search: sezione aurea; rapporto aureo; numero d’oro; phi; φ; proporzione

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

OA, OK e OU sono raggi del cerchio, lunghi 1. OK è perpendicolare ad AU, e M è a metà di OU.

## section situation
title: Situazione

Sai disegnare una stella a cinque punte senza staccare la penna dal foglio? Sono cinque tratti, e l’ultimo torna al punto di partenza.

A mano libera viene sempre un po’ storta. Come si fa a farla perfetta, con una riga e un compasso?

### explain
Un triangolo con i lati uguali si costruisce con [due cerchi](#/i1). Per il quadrato basta un angolo retto. Con cinque lati è molto più difficile.

La chiave è nella stella stessa. Prima la guardiamo bene, poi la costruiamo.

## section star
title: La stella nel pentagono

ABCDE è un **pentagono regolare**: cinque lati uguali e cinque angoli uguali. Le sue diagonali formano la stella. In mezzo, in viola, resta un altro pentagono, più piccolo e capovolto.

### explain
Trascina A per girarlo e ingrandirlo.

Anche il pentagono piccolo ha le sue diagonali, che formano un’altra stella, con un pentagono ancora più piccolo. Non si finisce mai. Tienilo a mente: tornerà utile.

Con dodici pentagoni regolari si può chiudere un solido, il dodecaedro: lo trovi in [Solo cinque](#/regular-solids).

## question corner

Le due diagonali che partono da A dividono il pentagono in tre triangoli. Quanti gradi misura ogni angolo del pentagono?

### answer
108°. Gli angoli di un triangolo fanno [180°](#/i32), quindi quelli del pentagono fanno 3 × 180° = 540°. Sono cinque e tutti uguali: 540° diviso 5.

## section statement
title: Come si tagliano le diagonali

Le diagonali AC ed EB si incrociano in P. Allora:

- la parte maggiore, PC, è **lunga quanto il lato**;
- AC sta a PC **come PC sta ad AP**.

### explain
In parole: tutta la diagonale sta alla parte grande come la parte grande sta alla piccola. È lo stesso rapporto, due volte.

Euclide chiama questo taglio **media ed estrema ragione**. Oggi si dice spesso sezione aurea.

## section proof
title: Perché

Bastano gli angoli del pentagono e due triangoli della stessa forma.

### explain
Tutti gli angoli della figura sono di 36°, di 72° o di 108°. È questo che fa funzionare le cose.

## step angles
title: Angoli di 36°

Il triangolo ABC ha due lati uguali, AB e BC, e in B un angolo di 108°. Restano 72° da dividere fra due angoli uguali: **36° ciascuno**.

Il triangolo EAB è uguale ad ABC, per la I.4. Quindi anche l’angolo in B fra AB ed EB è di 36°.

### explain
Ogni triangolo fatto da due lati vicini e da una diagonale ha questi angoli: 36°, 108°, 36°.

## step as-long-as-the-side
title: PC è lungo quanto il lato

Guarda il triangolo BCP. In B ci sono 108° − 36° = **72°**. In C ci sono 36°. Per arrivare a 180° ne mancano 72°, in P. Due angoli uguali, quindi due lati uguali: **PC = BC**.

### explain
È la I.6: se due angoli di un triangolo sono uguali, sono uguali i lati che hanno di fronte.

## step same-shape
title: Due triangoli della stessa forma

Il triangolo ABP ha due angoli di 36°, in A e in B. Anche il triangolo ABC ne ha due, in A e in C. Quindi hanno la stessa forma, e per la VI.4 i lati sono in proporzione: **AC sta ad AB come AB sta ad AP**.

### explain
In ognuno dei due c’è un lato lungo, di fronte ai 108°, e due corti uguali. Nel grande, ABC, sono AC e AB. Nel piccolo, che sta dentro il grande, sono AB e AP. Il lato corto del grande è il lato lungo del piccolo.

## step ratio
title: Il taglio

AB e PC hanno la stessa lunghezza. Metti PC al posto di AB nella proporzione: **AC sta a PC come PC sta ad AP**.

### explain
Vale per tutte le diagonali: in un pentagono regolare sono messe tutte nello stesso modo.

## section number
title: Che numero è?

Se il lato è lungo 1, quanto è lunga la diagonale? Chiamala d. La parte maggiore è lunga 1, quindi la minore è d − 1.

### explain
La proporzione dice che d sta a 1 come 1 sta a d − 1. Cioè d × (d − 1) = 1, oppure **d² = d + 1**.

Il numero che funziona è **(1 + √5)/2, circa 1,618**. Si scrive con la lettera greca φ, «fi».

Trascina A: la grandezza cambia, il rapporto no.

### more
Come si trova? d² − d = 1. Aggiungi 1/4 da tutte e due le parti: a sinistra c’è il quadrato di d − 1/2, a destra 5/4. Quindi d − 1/2 è la metà di √5.

Per avere d² basta aggiungere 1 a d. E 1/d si ottiene togliendo 1: circa 0,618.

## question ten

Un pentagono regolare ha il lato di 10 centimetri. Quanto è lunga la diagonale, arrotondata al centimetro?

### answer
16 centimetri: 10 × 1,618 fa 16,18.

## section no-measure
title: Nessun righello, un’altra volta

Il lato e la diagonale del quadrato [non hanno una misura comune](#/diagonal). Succede anche nel pentagono, e la figura lo mostra da sola.

### explain
La strada è la stessa: supporre che una misura comune ci sia, trovare una figura più piccola con lo stesso problema, e ricominciare. Qui la figura più piccola è già disegnata.

## step suppose
title: Supponiamo che ci sia

Una lunghezza u sta un numero intero di volte nel lato AB, e un numero intero di volte nella diagonale AC.

### explain
Ricorda la regola: se u misura due lunghezze, misura anche la loro differenza.

## step small-side
title: Misura il lato piccolo

PC è lungo quanto il lato, e la diagonale meno PC è AP. Quindi u misura **AP**.

Anche AQ è lungo quanto il lato, per lo stesso motivo. Togliendo AP resta PQ, il lato del pentagono piccolo. Quindi u misura **PQ**.

### explain
La diagonale è fatta di tre pezzi: uno viola in mezzo, e due oro uguali ai lati.

## step folded-tip
title: Misura la diagonale piccola

Piega la punta A lungo PT: arriva proprio in R. I triangoli APT e RPT hanno in comune PT, e tutti e due hanno su PT due angoli di 72°. Sono quindi uguali, e **RP = AP**. Ma RP è una diagonale del pentagono piccolo, e u la misura.

### explain
Il triangolo RPT nel pentagono piccolo è come ACD in quello grande: due diagonali e un lato.

Due triangoli con gli stessi angoli hanno i lati in proporzione. Se un lato è in comune, la proporzione è di uno a uno.

## step less-than-half
title: È meno della metà

In un pentagono regolare la diagonale è più lunga del lato. Nel piccolo la diagonale è lunga AP e il lato è PQ, quindi AP è più lungo di PQ. Insieme fanno un lato grande. Quindi **PQ è meno di mezzo lato**.

### explain
A ogni stella il lato si riduce di più della metà. È circa 0,38 volte quello di prima.

## step impossible
title: È impossibile

Il pentagono piccolo è nella stessa situazione di quello grande: u misura il suo lato e la sua diagonale. Lo stesso vale per quello dentro di lui, e così via. Ma i lati diventano corti quanto si vuole, anche più corti di u. **Una misura comune non c’è.**

### explain
Quindi φ non è una frazione. Si può scrivere 1,618, o 1,6180339, ma le cifre non finiscono, e non si ripetono.

## section build-it
title: Costruiscilo

Il cerchio c’è già, con il centro O e il vertice A. Trova gli altri quattro vertici del pentagono, B, C, D ed E. Hai anche due punti di aiuto: K, all’estremità di un raggio perpendicolare, e M, a metà del raggio in basso.

### explain
Se vuoi una traccia:

1. il cerchio con il centro in M che passa per K taglia OA in un punto, N;
2. trova la retta che taglia ON a metà ad angolo retto, con due cerchi: uno con il centro in O che passa per N, l’altro con il centro in N che passa per O;
3. quella retta taglia il cerchio grande in due vertici;
4. con il compasso puntato in ognuno dei due, e aperto fino ad A, trovi gli ultimi due.

## question five-corners

Trova B, C, D ed E, i vertici del pentagono regolare che ha un vertice in A.

### answer
Ecco il pentagono: i lati si disegnano da soli. Sei mosse in tutto, cinque con il compasso e una con la riga.

## section why-it-works
title: Perché viene giusto

La costruzione nasconde il triangolo della stella. Prendiamo il raggio come unità: OA è lungo 1.

### explain
Nella stella, il triangolo ACD ha due lati lunghi una diagonale e uno lungo un lato. I suoi angoli sono 36° in A, e 72° in C e in D. Cerchiamo un triangolo della stessa forma, con il vertice da 72° nel centro del cerchio.

## step golden-cut
title: Il taglio giusto

OM è 1/2 e OK è 1. Per la I.47 il quadrato di MK è 1 + 1/4 = 5/4. MN è un raggio dello stesso cerchio, quindi è lungo uguale. Chiama x la lunghezza di ON: è MN meno 1/2.

Allora (x + 1/2)² = 5/4, cioè x² + x = 1, o **x × (x + 1) = 1**.

### explain
Quindi 1 diviso x fa x + 1. È la regola del rapporto fra diagonale e lato: quel rapporto, meno 1, è uguale a 1 diviso se stesso. Ne segue che **il raggio sta a ON come la diagonale sta al lato**.

## step triangle
title: Un angolo di 72°

B sta sulla retta che taglia ON a metà, ad angolo retto: per la I.4 NB = OB, cioè 1. Il triangolo ONB ha due lati lunghi 1 e uno lungo ON. Sono in proporzione con due diagonali e un lato: per la VI.5 ha gli stessi angoli del triangolo ACD. L’angolo in O è di **72°**.

### explain
E 72° è un quinto di giro: 360° diviso 5. È quello che serve per andare da A al vertice accanto.

## step all-five
title: Cinque volte

Anche E è a 72° da A, dall’altra parte. Il compasso puntato in B con apertura BA trova C: BC = AB, quindi per la I.8 anche l’angolo fra B e C è di 72°. Lo stesso vale per D, da E.

Fra C e D restano 360° − 4 × 72° = **72°**. I cinque angoli in O sono uguali, e per la I.4 sono uguali i cinque lati.

### explain
Anche gli angoli del pentagono sono uguali: ognuno è fatto di due angoli alla base di questi cinque triangoli uguali. Il pentagono è regolare.

## section history
title: Un segno di riconoscimento

*Storia documentata.* Euclide costruisce il pentagono nel Libro IV. Parte da un triangolo con gli angoli alla base doppi del terzo: proprio quello della stella, con 72°, 72° e 36°.

Un’antica nota attribuisce il Libro IV ai pitagorici. Due fonti antiche raccontano che la stella a cinque punte era il loro segno di riconoscimento, e che la chiamavano «Salute».

### explain
Le due fonti sono Luciano e un commentatore di Aristofane. Le riporta Heath, che non ha dubbi: secondo lui la costruzione è dei pitagorici.

La nostra costruzione è diversa da quella di Euclide, ma usa lo stesso triangolo.

## section flowerbed
title: Un’aiuola a cinque lati

Hai piantato cinque paletti per un’aiuola a forma di pentagono, con i lati di 3 metri. Per controllare che sia regolare non serve misurare gli angoli: basta uno spago.

### explain
Se i cinque lati sono uguali e anche le cinque diagonali sono uguali, i triangoli fatti da due lati e da una diagonale hanno i lati uguali. Per la I.8 hanno anche gli angoli uguali, e il pentagono è regolare.

Solo i lati uguali non bastano: un pentagono di cinque aste si può schiacciare.

## question string

Il lato è di 3 metri. Quanto dev’essere lungo lo spago per le diagonali, in metri? Usa 1,618, e arrotonda al centimetro.

### answer
4,85 metri: 3 × 1,618 fa 4,854. Se tutte e cinque le diagonali sono lunghe così, l’aiuola è regolare.
