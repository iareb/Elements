<!--
Testo italiano della lezione sul teorema del coseno. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Le lettere dei quadrati sono quelle di Heath, nel commento a II.12 e II.13.
-->

# Pitagora corretto

## entry not-right
title: Il quadrato su un lato, se l’angolo non è retto
search: II.12; II.13; Pitagora; acuto; ottuso; rettangolo; correzione

Se l’angolo di fronte è acuto, il quadrato su un lato è più piccolo della somma degli altri due quadrati. Se è ottuso è più grande. La differenza sono due rettangoli uguali.

## entry law-of-cosines
title: Teorema del coseno
search: teorema del coseno; legge del coseno; Carnot; teorema di Carnot; triangolo qualunque; trigonometria

In ogni triangolo BC² = AB² + AC² − 2 · AB · AC · cos α, dove α è l’angolo in A. Se α è retto, è il teorema di Pitagora.

## given acute-triangle
title: i tre angoli sono acuti

ABC è un triangolo con tutti e tre gli angoli più piccoli di un angolo retto.

## given any-triangle
title: un triangolo qualunque, con A nell’origine

A è il punto (0, 0), B sta sull’asse orizzontale, a destra, e C sta dove vuoi. α è l’angolo in A.

## section situation
title: Situazione

Due strade dritte partono dallo stesso incrocio e si allontanano di 60° l’una dall’altra. Un paese è sulla prima, a 5 chilometri. Un altro è sulla seconda, a 8 chilometri.

Quanto sono lontani i due paesi, in linea d’aria?

### explain
Se le strade facessero un angolo retto basterebbe [Pitagora](#/i47/statement): 25 + 64 fa 89, e la radice è circa 9,4. Ma l’angolo è più stretto, quindi i paesi sono più vicini.

Pitagora dà un numero sbagliato, ma non a caso. In questa lezione troviamo la correzione.

## section hinge
title: Una cerniera

Due aste, AB e AC, sono unite in A da una cerniera. Le loro lunghezze non cambiano: cambia l’angolo, e con lui la distanza BC fra le due punte.

### explain
Trascina C e guarda i due numeri. AB² + AC² è sempre lo stesso, perché le aste sono sempre quelle. BC² invece si muove. A 90° i due numeri coincidono: è Pitagora.

## question opened
less: BC² è più piccolo
equal: Sono uguali
more: BC² è più grande

Se apri la cerniera oltre i 90°, che cosa succede a BC² rispetto ad AB² + AC²?

### answer
Diventa più grande. Aprendo la cerniera i due estremi si allontanano, e BC [cresce sempre](#/i48/open-and-close). Sotto i 90° invece è più piccolo.

Ora la domanda è: **di quanto**?

## section acute
title: Se l’angolo è acuto

La dimostrazione somiglia a quella che Euclide dà per Pitagora. Si disegnano i quadrati sui tre lati, e si tagliano con le altezze.

### explain
In Pitagora c’era [un taglio solo](#/i47/proof/together): divideva il quadrato grande in due fette, e ciascuna era uguale a uno dei quadrati piccoli. Qui l’angolo in A non è retto, e le fette sono uguali solo a un pezzo dei quadrati piccoli. Avanza qualcosa. Quello che avanza è la correzione.

## step squares
title: Tre quadrati, tre altezze

Costruisci il quadrato su ogni lato. Poi traccia le tre altezze del triangolo e prolungale: ognuna taglia un quadrato in due rettangoli.

### explain
L’altezza che parte da A è perpendicolare a BC, quindi taglia il quadrato su BC parallelamente ai suoi lati. Succede lo stesso con le altre due.

Le altezze restano dentro il triangolo perché i tre angoli sono acuti. A si muove solo dove questo è vero.

### acts
- Un triangolo con tre angoli acuti.
- Il quadrato su ogni lato.
- Le tre altezze tagliano ogni quadrato in due rettangoli.

## step first-pair
title: I due rettangoli vicino a B

Il rettangolo BLPD e il rettangolo BNRF hanno la stessa area.

Il triangolo ABD è metà del primo, per la I.41. Fagli fare un quarto di giro attorno a B: diventa il triangolo FBC, che è metà del secondo. Per la I.4 i due triangoli sono uguali.

### explain
È la stessa mossa di [Pitagora](#/i47/proof/two-triangles). I due triangoli hanno due lati uguali, che sono lati di quadrati: BD è uguale a BC, e BA è uguale a BF. L’angolo fra loro è l’angolo in B più un angolo retto, in tutti e due.

La I.41 dice che un triangolo è metà del rettangolo che ha la stessa base e la stessa altezza.

### acts
- ABD ha la base BD, come il rettangolo sotto: è la sua metà.
- Un quarto di giro attorno a B: ora la base è BF, ed è metà dell’altro rettangolo.
- Quindi i due rettangoli hanno la stessa area.

## step other-pairs
title: E gli altri

Lo stesso vale attorno a C e attorno ad A. I sei rettangoli sono uguali **a due a due**: ogni coppia si tocca in un vertice del triangolo.

### explain
Non serve una dimostrazione nuova. Si gira il libro e si ripete il ragionamento, prima con C al posto di B, poi con A.

Nota la coppia attorno ad A. I suoi due rettangoli stanno tutti e due nei quadrati piccoli. Nessuno dei due è nel quadrato su BC.

### acts
- La coppia attorno a B.
- La coppia attorno a C.
- La coppia attorno ad A: tutte e due nei quadrati piccoli.

## step what-is-left
title: Quello che avanza

Il quadrato su BC è fatto di due rettangoli, uno per ciascuna delle prime due coppie. I quadrati su AB e su AC contengono gli stessi due, e in più la coppia attorno ad A.

Quindi il **quadrato su BC è la somma degli altri due, meno due rettangoli uguali**.

### explain
Se l’angolo in A si allarga verso i 90°, la coppia attorno ad A diventa sempre più sottile. A 90° sparisce, e resta Pitagora.

## section obtuse
title: Se l’angolo è ottuso

Ora l’angolo in A è più grande di un angolo retto. L’altezza che parte da B cade **fuori** dal triangolo, in M, sul prolungamento di CA.

Sotto c’è il quadrato su CM, tagliato in quattro: un quadrato grande come quello su AC, uno come quello su AM, e **due rettangoli uguali**.

### explain
Usa Pitagora due volte. Nel triangolo BMC il quadrato su BC è il quadrato su CM più quello su BM. Nel triangolo BMA il quadrato su AB è quello su AM più quello su BM.

Togli una cosa dall’altra: fra BC² e AB² + AC² la differenza sono proprio i due rettangoli. Trascina B verso destra: l’angolo si apre, e i rettangoli crescono.

## question add-or-take
add: Si aggiungono
take: Si tolgono

Per avere il quadrato su BC, i due rettangoli si aggiungono ai quadrati su AB e su AC, o si tolgono?

### answer
Si aggiungono. BC è di fronte a un angolo largo, quindi il suo quadrato è più grande degli altri due messi insieme.

Hanno i lati lunghi AC e AM. AM è il pezzo che va da A al piede dell’altezza, come nel caso di prima. Solo che adesso sta dall’altra parte di A.

## section statement
title: Una formula sola

Nella figura con i tre angoli acuti, il rettangolo che avanza ha un lato lungo AB. L’altro è il pezzo che l’altezza stacca vicino ad A, ed è lungo AC × cos α. Quindi

**BC² = AB² + AC² − 2 · AB · AC · cos α**

Si chiama **teorema del coseno**.

### explain
Il pezzo è il lato vicino ad α in un [triangolo rettangolo](#/right-triangle/statement) che ha AC come ipotenusa. Per questo è AC × cos α.

E l’angolo ottuso? Non serve un’altra formula. Oltre i 90° [il coseno è negativo](#/unit-circle/signs), e togliere un numero negativo vuol dire aggiungere. Il segno del coseno decide da solo se i rettangoli si tolgono o si aggiungono.

Trascina C, anche a sinistra di A: i due numeri sotto la figura restano uguali.

## question at-ninety

Quando α è di 90°, quanto vale la correzione 2 · AB · AC · cos α?

### answer
0, perché cos 90° = 0. Resta BC² = AB² + AC². Pitagora è il caso in cui non c’è niente da correggere.

## section with-numbers
title: Tutti i casi insieme

Con le aree abbiamo dovuto distinguere l’angolo acuto da quello ottuso. Con le [coordinate](#/coordinates/distance) basta un ragionamento solo.

### explain
Metti il triangolo sugli assi, con A nell’origine e B sull’asse orizzontale. Poi calcola la distanza fra B e C.

## step place
title: Dove sta C

C è a distanza AC da A, nella direzione α. Quindi le sue coordinate sono (AC · cos α, AC · sin α). B è il punto (AB, 0).

### explain
Sul cerchio di raggio 1 il punto sarebbe (cos α, sin α). C è lontano AC invece di 1, quindi tutte e due le coordinate si moltiplicano per AC.

Se α è ottuso, la prima coordinata è negativa. Non c’è bisogno di farci caso: la formula lo sa già.

## step distance
title: La distanza da B

Per la I.47 BC² è la somma di due quadrati: la differenza in orizzontale e quella in verticale. Quindi BC² = (AC · cos α − AB)² + (AC · sin α)².

### explain
È Pitagora nel triangolo CSB, che ha l’angolo retto in S. Il teorema del coseno si dimostra con Pitagora, e poi lo contiene come caso particolare.

## step open-squares
title: Si aprono i quadrati

Aprendo il primo quadrato si ottiene AC² · cos² α − 2 · AB · AC · cos α + AB². Il secondo è AC² · sin² α.

I due pezzi con AC² insieme fanno AC², perché [cos² α + sin² α = 1](#/unit-circle/pythagoras). Resta BC² = AB² + AC² − 2 · AB · AC · cos α.

### explain
Il pezzo in mezzo, −2 · AB · AC · cos α, è la correzione. Nasce dal quadrato di una differenza. I due rettangoli della figura con le aree sono quel 2.

## section three-sides
title: Dai lati all’angolo

La formula si può leggere anche al contrario. Se conosci i tre lati, trovi cos α, e dal coseno l’angolo.

### explain
Un coseno positivo vuol dire angolo acuto, 0 vuol dire retto, negativo vuol dire ottuso. Nella calcolatrice il tasto che va dal coseno all’angolo è **cos⁻¹**.

Con il seno sarebbe più rischioso: [due angoli diversi hanno lo stesso seno](#/unit-circle/mirrors). Il coseno invece, fra 0° e 180°, non si ripete mai.

## question which-angle
acute: Acuto
right: Retto
obtuse: Ottuso

Un triangolo ha i lati di 3, 5 e 7 metri. Com’è l’angolo di fronte al lato di 7?

### answer
Ottuso. 3² + 5² fa 34, mentre 7² fa 49: è più grande, quindi il coseno è negativo.

Si può dire anche quanto vale. 49 = 34 − 2 · 3 · 5 · cos α, quindi cos α = −15/30 = −0,5. L’angolo è di 120°.

## section three-spaces
title: Pitagora in tre spazi

Qui l’angolo in C è retto, in tutti e tre gli spazi. Trascina A e B, e confronta i numeri.

### explain
Nel piano vale AB² = AC² + BC². Negli altri due spazi no, e te ne accorgi appena il triangolo è grande. Sulla sfera AB è più corto di quanto Pitagora vorrebbe, nel piano iperbolico è più lungo.

Al suo posto ci sono due regole che si somigliano:

- sulla sfera, dove i lati si misurano in gradi: **cos AB = cos AC · cos BC**
- nel piano iperbolico: **cosh AB = cosh AC · cosh BC**

Con cosh si indica il *coseno iperbolico*, una funzione che cresce molto in fretta.

### more
**Tre formule, un teorema.** Se il triangolo è piccolo, tutte e due le regole si confondono con quella di Euclide. È la ragione per cui su un foglio, o in un campo, Pitagora funziona senza chiederci in che spazio viviamo.

## scene plane
title: Piano

Il quadrato su AB è sempre la somma degli altri due.

## scene sphere
title: Sfera

AB² è più piccolo di AC² + BC². I due coseni invece coincidono sempre.

## scene disk
title: Disco

È una mappa del piano iperbolico. AB² è più grande di AC² + BC². I due coseni iperbolici coincidono sempre.

## section without-cosine
title: Prima del coseno

*Storia documentata.* Euclide dimostra questo teorema nel Libro II, con le proposizioni 12 e 13. Il coseno non c’è, e nemmeno una formula: ci sono quadrati e rettangoli.

### explain
La II.12 parla dell’angolo ottuso, la II.13 di quello acuto. In tutte e due la differenza è «due volte il rettangolo» fra un lato e il pezzo staccato dalla perpendicolare. È la nostra formula, detta con le figure.

La dimostrazione con i tre quadrati tagliati però non è di Euclide. Heath la trova in un’opera di Gregorio di San Vincenzo, stampata nel 1647. Euclide ragiona sui segmenti, e usa Pitagora due volte.

## section two-roads
title: I due paesi

Torniamo all’incrocio: 5 chilometri su una strada, 8 sull’altra, e 60° in mezzo.

### explain
Il coseno di 60° lo conosci già, [dal triangolo equilatero](#/unit-circle/sixty): è 1/2. La correzione viene un numero semplice.

## question how-far

Quanti chilometri ci sono fra i due paesi, in linea d’aria?

### answer
7. I quadrati fanno 25 + 64 = 89. La correzione è 2 · 5 · 8 · 1/2 = 40. Restano 49, e la radice di 49 è 7.
