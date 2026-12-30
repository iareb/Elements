<!--
Testo italiano della lezione sul teorema del coseno. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Le lettere dei quadrati sono quelle di Heath, nel commento a II.12 e II.13.
-->

# Pitagora corretto

## entry not-right
title: Il quadrato su un lato, se l’angolo non è retto
search: II.12; II.13; Pitagora; acuto; ottuso; rettangolo; correzione

Se l’angolo di fronte a un lato è acuto, il quadrato su quel lato ha area minore della somma delle altre due. Se è ottuso ha area maggiore. La differenza è l’area di due rettangoli uguali.

## entry law-of-cosines
title: Teorema del coseno
search: teorema del coseno; legge del coseno; Carnot; teorema di Carnot; triangolo qualunque; trigonometria

In ogni triangolo BC² = AB² + AC² − 2 · AB · AC · cos α, dove α è l’angolo in A. Se α è retto, è il teorema di Pitagora.

## given acute-triangle
title: i tre angoli sono acuti

ABC è un triangolo con tutti e tre gli angoli più piccoli di un angolo retto.

## given any-triangle
title: un triangolo qualunque, con A nell’origine

A è nell’origine, B sta a destra sull’asse orizzontale e C può stare da entrambi i lati dell’asse. ABC è un triangolo non degenere e α è l’angolo interno in A.

## section situation
title: Situazione

Due strade dritte partono dallo stesso incrocio e si allontanano di 60° l’una dall’altra. Un paese è sulla prima, a 5 chilometri. Un altro è sulla seconda, a 8 chilometri.

Quanto sono lontani i due paesi, in linea d’aria?

### explain
Se le strade facessero un angolo retto, [Pitagora](#/i47/statement) darebbe √89 km, circa 9,4 km. Usiamo quella distanza come riferimento. Qui l’angolo è più stretto e i paesi sono più vicini. Di quanto?

## section hinge
title: Una cerniera

Due aste, AB e AC, sono unite in A da una cerniera. Le loro lunghezze non cambiano: cambia l’angolo, e con lui la distanza BC fra le due punte.

### explain
Le aste misurano 4 e 3. Prima di mostrare le misure, prevedi come BC² si confronta con 25. Considera l’angolo interno, fra 0° e 180°. Oltre l’allineamento comincia a richiudersi.

## question opened
less: BC² è più piccolo
equal: Sono uguali
more: BC² è più grande

Se apri la cerniera oltre i 90°, che cosa succede a BC² rispetto ad AB² + AC²?

### answer
Diventa più grande. Aprendo la cerniera i due estremi si allontanano, e BC [cresce sempre](#/i48/open-and-close). Sotto i 90° invece è più piccolo.

Ora la domanda è: **di quanto**?

## section acute
title: Se tutti e tre gli angoli sono acuti

La dimostrazione somiglia a quella che Euclide dà per Pitagora. Si disegnano i quadrati sui tre lati, e si tagliano con le altezze.

### explain
In Pitagora c’era [un taglio solo](#/i47/proof/together): divideva il quadrato grande in due fette, e ciascuna era uguale a uno dei quadrati piccoli. Qui l’angolo in A non è retto, e le fette sono uguali solo a un pezzo dei quadrati piccoli. Avanza qualcosa. Quello che avanza è la correzione.

## step squares
title: Tre quadrati, tre altezze

Costruisci i quadrati all’esterno (I.46). Da ogni vertice cala la perpendicolare al lato opposto (I.12). Prolungala parallelamente ai lati del quadrato per dividerlo in due rettangoli.

### explain
L’altezza che parte da A è perpendicolare a BC, quindi taglia il quadrato su BC parallelamente ai suoi lati. Succede lo stesso con le altre due.

Se un piede coincidesse con un estremo, lì ci sarebbe un angolo retto. Se cadesse oltre un estremo, l’angolo interno lì sarebbe supplementare di un angolo acuto del triangolo rettangolo e quindi ottuso. La guida di A mantiene tutti e tre gli angoli acuti.

### acts
- Un triangolo con tre angoli acuti.
- Il quadrato su ogni lato.
- Le tre altezze tagliano ogni quadrato in due rettangoli.

## step first-pair
title: I due rettangoli vicino a B

ABD è metà di BLPD (base BD, parallela LP). FBC è metà di BNRF (base BF, parallela NR). I.41 dà le due metà. I.4 rende congruenti i triangoli, quindi i rettangoli hanno la stessa area.

### explain
È la stessa mossa di [Pitagora](#/i47/proof/two-triangles). I due triangoli hanno due lati uguali, che sono lati di quadrati: BD è uguale a BC, e BA è uguale a BF. L’angolo fra loro è l’angolo in B più un angolo retto, in tutti e due.

La I.41 dice che un triangolo è metà del rettangolo che ha la stessa base e la stessa altezza.

### acts
- ABD ha la base BD, come il rettangolo sotto: è la sua metà.
- Un quarto di giro attorno a B: ora la base è BF, ed è metà dell’altro rettangolo.
- Quindi i due rettangoli hanno la stessa area.

## step other-pairs
title: E gli altri

In C, ACE e BCK sono congruenti. Le basi CE e CK con le parallele LP e MQ danno le metà. In A, CAG e BAH sono congruenti. Le basi AG e AH con le parallele NR e MQ danno le altre due metà.

### explain
In C, CA = CK e CE = CB. L’angolo compreso in ciascun triangolo è ACB più un retto. In A, AC = AH e AG = AB. I due angoli compresi sono BAC più un retto. Applica I.4 per ciascuna coppia, poi raddoppia le aree per I.41. Cerca il rettangolo NAGR: con base AG, NR passa per C.

### acts
- La coppia attorno a B.
- La coppia attorno a C.
- La coppia attorno ad A: tutte e due nei quadrati piccoli.

## step what-is-left
title: Quello che avanza

Il quadrato su BC contiene una metà della coppia in B e una di quella in C. I quadrati su AB e AC contengono le due metà corrispondenti e la coppia in A. Somma e sottrai aree uguali (nozioni comuni 2 e 3).

Quindi il **quadrato su BC è la somma degli altri due, meno due rettangoli uguali**.

### explain
Nella [cerniera](#/cosines/hinge) puoi osservare l’angolo retto. Lì la correzione si annulla. La guida di questa figura mostra solo triangoli con tre angoli acuti.

## section obtuse
title: Se l’angolo è ottuso

Ora l’angolo in A è più grande di un angolo retto. L’altezza che parte da B cade **fuori** dal triangolo, in M, sul prolungamento di CA.

Sotto c’è il quadrato su CM, tagliato in quattro: un quadrato grande come quello su AC, uno come quello su AM, e **due rettangoli uguali**.

### explain
Sulla retta trovi C, A, M in quest’ordine. Per Pitagora, BC² = BM² + (AC + AM)² e AB² = BM² + AM². Sviluppa il quadrato della somma: i termini comuni si elidono. Prima di aprire la risposta, scegli il segno dei due rettangoli.

## question add-or-take
add: Si aggiungono
take: Si tolgono

Per avere il quadrato su BC, i due rettangoli si aggiungono ai quadrati su AB e su AC, o si tolgono?

### answer
Si aggiungono. BC è di fronte a un angolo largo, quindi il suo quadrato è più grande degli altri due messi insieme.

I rettangoli hanno lati AC e AM. Nel triangolo rettangolo BMA, AM = AB × cos(180° − α) = −AB × cos α. Quindi aggiungere 2 × AC × AM equivale a sottrarre 2 × AB × AC × cos α.

## section statement
title: Una formula sola

Il segno della correzione dipende dall’angolo in A. Nella figura con tre angoli acuti, ogni rettangolo in A ha area AB × AN, con AN = AC × cos α.

**BC² = AB² + AC² − 2 · AB · AC · cos α**

Si chiama **teorema del coseno**.

### explain
Il pezzo è il lato vicino ad α in un [triangolo rettangolo](#/right-triangle/statement) che ha AC come ipotenusa. Per questo è AC × cos α.

Se α è ottuso, la proiezione ha segno negativo. Nel disegno della [II.12](#/cosines/obtuse) si proietta invece AB sulla retta AC, ottenendo −AM = AB × cos α. Entrambe le letture danno lo stesso prodotto con segno. A 90° la proiezione è zero.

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

B = (AB, 0). Per l’angolo interno α, l’ascissa di C è AC × cos α. Il modulo dell’ordinata è AC × sin α, col segno positivo sopra l’asse e negativo sotto.

### explain
Sul cerchio di raggio 1, la direzione di C corrisponde al giro α sopra l’asse e a 360° − α sotto. I due punti si riflettono sull’asse e conservano l’ascissa. Moltiplica le coordinate per AC.

## step distance
title: La distanza da B

Per la formula della distanza, BC² = (x(C) − AB)² + y(C)². Sostituisci l’ascissa e usa il modulo dell’ordinata nel secondo quadrato.

### explain
Se S è distinto da B, usa Pitagora in CSB. Se S coincide con B, BC è la distanza verticale |y(C)| e il primo quadrato vale zero. La formula vale anche se S cade oltre B o coincide con A.

## step open-squares
title: Si aprono i quadrati

Nel primo quadrato i due prodotti incrociati valgono ciascuno −AB × AC × cos α. I quadrati rimasti sono AB², AC² × cos² α e AC² × sin² α.

I due pezzi con AC² insieme fanno AC², perché [cos² α + sin² α = 1](#/unit-circle/pythagoras). Resta BC² = AB² + AC² − 2 · AB · AC · cos α.

### explain
Il pezzo in mezzo, −2 · AB · AC · cos α, è la correzione. Nasce dal quadrato di una differenza. I due rettangoli della figura con le aree sono quel 2.

## section three-sides
title: Dai lati all’angolo

Dai tre lati di un triangolo non degenere ricavi cos α = (AB² + AC² − BC²) : (2 × AB × AC). Cerca l’unico angolo fra 0° e 180° con quel coseno.

### explain
Un coseno positivo indica un angolo acuto, zero un retto, negativo un ottuso. In modalità gradi, **cos⁻¹** restituisce l’angolo a partire dal coseno. Per esempio cos⁻¹(−1/2) = 120°, perché cos 120° = −1/2. Il reciproco di −1/2 vale invece −2.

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

Qui l’angolo in C è retto. AB è il lato opposto. Prima confronta il suo quadrato con AC² + BC² nei tre spazi.

### explain
Nel piano vale AB² = AC² + BC². Negli altri due spazi no, e te ne accorgi appena il triangolo è grande. Sulla sfera AB è più corto di quanto Pitagora vorrebbe, nel piano iperbolico è più lungo.

Al suo posto ci sono due regole che si somigliano:

- sulla sfera un lato è misurato dall’angolo al centro: **cos AB = cos AC · cos BC**
- nel disco usa le lunghezze del piano iperbolico di curvatura −1: **cosh AB = cosh AC · cosh BC**

Con cosh si indica il *coseno iperbolico*, una funzione che cresce molto in fretta.

### more
Per triangoli piccoli lo scarto dalla relazione euclidea può essere inferiore alla precisione della misura. Le identità nei tre spazi valgono esattamente nelle rispettive geometrie.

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

Nel Libro II, le proposizioni 12 e 13 esprimono la correzione con aree di quadrati e rettangoli.

### explain
La II.12 parla dell’angolo ottuso, la II.13 di quello acuto. In tutte e due la differenza è «due volte il rettangolo» fra un lato e il pezzo staccato dalla perpendicolare. È la nostra formula, detta con le figure.

La dimostrazione con i tre quadrati tagliati segue il modello della I.47. Nella II.12 e nella II.13 Euclide usa due applicazioni di Pitagora e le relazioni fra le aree del Libro II.

## section two-roads
title: I due paesi

Torniamo all’incrocio: 5 chilometri su una strada, 8 sull’altra, e 60° in mezzo.

### explain
Il coseno di 60° lo conosci già, [dal triangolo equilatero](#/unit-circle/sixty): è 1/2. La correzione viene un numero semplice.

## question how-far

Quanti chilometri ci sono fra i due paesi, in linea d’aria?

### answer
7 km. Sottrai 40 km² da 89 km² e prendi la radice positiva di 49 km². La distanza è minore di √89 km, il riferimento a 90°, ed è compresa fra 3 e 13 km per la [disuguaglianza triangolare](#/space/plane).
