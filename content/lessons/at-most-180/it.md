<!--
Testo italiano della lezione sulla somma degli angoli senza il quinto postulato. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
ABC è il primo triangolo della fila; D è la punta dopo B, E il vertice dopo C; β è l'angolo in B, δ quello che resta in C fra due triangoli vicini.
-->

# Mai più di 180°

## entry at-most-180
title: La somma degli angoli non supera 180°
search: somma degli angoli; mai più di 180°; Legendre; Saccheri; Lambert

Senza usare il quinto postulato si dimostra che gli angoli di un triangolo, insieme, non superano mai 180°. Che facciano **proprio** 180° vale quanto il quinto postulato.

## given more-than-180
title: più di 180°

Supponiamo che gli angoli del triangolo ABC facciano insieme più di 180°. Vogliamo arrivare a qualcosa di impossibile.

## assumption endless-line
title: la retta non finisce

Una retta si può prolungare quanto si vuole, senza mai tornare al punto di partenza.

## section situation
title: Situazione

Ritaglia dal cartoncino tanti triangoli uguali e mettili in fila su un tavolo, con le basi una dopo l’altra sul bordo di un righello.

In basso le basi fanno una linea dritta. In alto le punte sono separate da spazi vuoti, e anche loro stanno in fila.

### explain
Una formica può andare da un capo all’altro della fila per due strade. Quella di sotto segue le basi. Quella di sopra sale sulla prima punta, passa di punta in punta, e scende alla fine.

Quella di sotto è dritta, e sembra ovvio che sia la più corta. In questa lezione, da questa cosa ovvia ricaviamo un teorema sugli angoli. E poi troviamo un mondo in cui non è vera.

## section tips
title: Provalo

Ecco la fila. Con i due tasti accanto a «Triangoli in fila» la allunghi e la accorci, e ogni triangolo è uguale al primo. Guarda solo i primi due: AC è una base, BD è la distanza fra le loro punte.

### explain
Trascina B in alto e in basso, e confronta AC e BD.

**Nel piano** sono sempre uguali. Le punte scorrono in parallelo alle basi, come se la fila stesse fra due binari.

**Nel disco** BD è più lungo: le punte si allargano a ventaglio. Più alzi B, più si allontanano.

**Sulla sfera** BD è più corto. Pensa agli spicchi di un’arancia: sull’equatore sono larghi, e verso il polo si stringono.

## scene plane
title: Piano

È il piano di Euclide, quello del foglio.

## scene disk
title: Disco

È una mappa del piano iperbolico: figure uguali, verso il bordo, appaiono più piccole.

## scene sphere
title: Sfera

Il lato AC sta sull’equatore. Puoi girare la sfera per guardare dietro.

## question nearer-tips
disk: Nel disco
sphere: Sulla sfera
nowhere: In nessuno: sono sempre distanti quanto le basi

Nel piano le punte distano fra loro quanto le basi. Dove sono invece **più vicine** delle basi?

### answer
Sulla sfera. Nel disco succede il contrario: le punte sono più lontane.

## section statement
title: Che cosa resta senza il quinto

Con il quinto postulato, la somma degli angoli di un triangolo è 180°. Senza, non si può più dire quanto fa. Ma una metà della risposta resta: **non supera mai 180°**.

### explain
Per arrivare a 180° esatti bisogna escludere due possibilità: che la somma sia di più, e che sia di meno. La prima si esclude senza il quinto postulato. La seconda no: il piano iperbolico è lì a mostrarlo.

Prova a trascinare i vertici nel piano e nel disco. In uno la somma sta ferma a 180°, nell’altro è sempre sotto. In nessuno dei due la vedrai passare sopra.

### more
**E la sfera?** Lì la somma è sempre [maggiore di 180°](#/spherical-triangles/statement). Non è un’eccezione al teorema: sulla sfera non valgono tutti gli altri postulati di Euclide, e fra poco vediamo quale manca.

*Storia documentata.* La dimostrazione che segue è di Adrien-Marie Legendre. Altre, più antiche, sono di Giovanni Saccheri e di Johann Heinrich Lambert.

## section two-roads
title: Le due strade

Ora guarda la fila intera. La strada di sotto è fatta di basi, tutte lunghe quanto AC. Quella di sopra sale lungo AB, fa i passi da una punta all’altra, tutti lunghi quanto BD, e scende lungo un lato uguale a BC.

### explain
Aggiungi un triangolo alla volta. Ogni volta la strada di sotto cresce di AC, e quella di sopra di BD.

La salita e la discesa invece si pagano una volta sola. Con pochi triangoli pesano molto, con tanti quasi niente. Alla lunga conta solo quale passo è più corto, se AC o BD.

**Nel piano e nel disco** il passo di sopra non è mai più corto, quindi la strada di sopra resta la più lunga, con qualunque numero di triangoli.

**Sulla sfera** il passo di sopra è più corto. Con la figura di partenza bastano quattro triangoli, e il sorpasso avviene.

## question shorter-above
no: No: quella di sotto è dritta, è sempre la più corta
yes: Sì, in uno dei tre spazi

Aggiungendo triangoli, la strada di sopra può diventare più corta di quella di sotto?

### answer
Sì, sulla sfera. Metti quattro triangoli e confronta le due lunghezze sotto la figura. Lì sono scritte in gradi, come sempre sulla sfera.

## section proof
title: Perché non può superare 180°

Supponi che gli angoli di un triangolo facciano più di 180°. Mettendone tanti in fila, arriveremo a una strada dritta più lunga di una che gira intorno. È impossibile: quindi la somma non supera 180°.

### explain
Una figura in cui la somma supera 180°, nel piano, non si può disegnare: è proprio quello che stiamo per dimostrare. Per questo la figura si apre **sulla sfera**, dove la supposizione è vera e ogni passo si può guardare. Tieni d’occhio l’ultimo.

Con i tasti qui sopra puoi rifare ogni passo nel piano e nel disco, e vedere che lì la supposizione non si avvera.

## step copy
title: Un triangolo uguale, accanto

Prolunga AC e segna E, con CE uguale ad AC. Su CE costruisci un angolo uguale a quello in A, e segna D, con CD uguale ad AB. Per la I.4 il triangolo CDE è uguale al triangolo ABC.

### explain
È lo stesso triangolo, spinto avanti di una base. Lo costruiamo pezzo per pezzo, invece di dire «spostalo», perché così usiamo solo cose già dimostrate, e tutte prima del quinto postulato.

## step angle-left
title: L’angolo che resta in C

In C, sopra la retta, ci sono tre angoli in fila: ACB, poi δ, poi DCE. Per la I.13 fanno insieme 180°. DCE è uguale all’angolo in A. Quindi δ è quello che manca ad A e C per arrivare a 180°. Ma abbiamo supposto che A, B e C insieme facciano di più: allora β è maggiore di δ.

### explain
Prova con i numeri. Se in A e in C ci fossero 60° e 50°, per δ resterebbero 70°. E se la somma del triangolo fosse 190°, in B ce ne sarebbero 80°: più di 70°.

Nel piano β e δ sono uguali, nel disco β è il più piccolo. Cambia spazio e confrontali.

## step tips-nearer
title: Le punte sono più vicine

Confronta il triangolo ABC con il triangolo BCD. Hanno AB = CD, e il lato BC in comune. L’angolo compreso è β nel primo, δ nel secondo, e β è maggiore. Per la I.24 anche il lato di fronte è maggiore: AC è più lungo di BD.

### explain
La I.24 dice quello che fa un compasso. Tieni fissa la lunghezza delle due gambe: più le apri, più le punte si allontanano. Qui le gambe sono AB e BC da una parte, CD e BC dall’altra.

## step long-row
title: Una fila abbastanza lunga

Continua la fila. A ogni nuovo triangolo la strada di sotto guadagna su quella di sopra la differenza fra AC e BD. La salita e la discesa, AB e BC, si contano una volta sola. Quindi, con abbastanza triangoli, la strada di sotto diventa la più lunga.

### explain
Aggiungi triangoli e guarda le due lunghezze sotto la figura. Sulla sfera, con la figura di partenza, ne bastano quattro.

Se la differenza fra AC e BD fosse minuscola, ne servirebbero tantissimi. Ma sommando sempre la stessa quantità, per piccola che sia, prima o poi si supera qualunque lunghezza.

## step impossible
title: È impossibile

La strada di sotto è un segmento, e quella di sopra ha gli stessi estremi. Per la I.20, un segmento è più corto di qualunque giro di segmenti fra i suoi estremi. Le due cose non possono stare insieme: gli angoli del triangolo non fanno più di 180°.

### explain
La I.20 parla di un triangolo: un lato è più corto degli altri due insieme. Per una strada con tante svolte la si usa più volte, tagliando un angolo alla volta.

Eppure sulla sfera, con quattro triangoli, la strada di sotto è davvero la più lunga: contali sulla figura, e leggi le due lunghezze. La dimostrazione ha dato per scontata una cosa che lì è falsa. La trovi nella prossima sezione.

## section sphere-step
title: Il passo che cade sulla sfera

La strada di sotto segue l’equatore da A a Z, senza mai svoltare. Il tratto più spesso è il segmento AZ, cioè la via più breve fra gli stessi due punti.

### explain
La sfera è vista dalla parte opposta rispetto a prima. Togli un triangolo: con tre, la strada di sotto e AZ coincidono, e passano dietro. Rimetti il quarto: hai superato mezzo giro, e la via più breve è diventata quella davanti.

**Una linea che non svolta mai non è per forza la più breve.** Nel piano sì, perché una retta non finisce e non torna indietro. Sulla sfera torna al punto di partenza, e dopo mezzo giro conviene l’altro verso.

Heath nota che questa dimostrazione lo dà per scontato, come già la I.16. È l’unico passo che cade: gli altri quattro, sulla figura, erano tutti veri.

## question still-shortest
yes: Sì: non svolta mai
no: No: superato mezzo giro, conviene l’altro verso

Cammini lungo l’equatore senza mai svoltare, e fai più di mezzo giro. Hai preso la strada più breve?

### answer
No. Con quattro triangoli la strada di sotto è lunga 220°, ma dall’altra parte ne bastano 140°.

## section what-is-left
title: Due possibilità, non tre

Senza il quinto postulato la somma degli angoli di un triangolo può essere uguale a 180° o minore. Maggiore, mai. Decidere fra le prime due è **esattamente** il quinto postulato.

### explain
Se è uguale a 180°, la parallela per un punto è una sola: l’abbiamo dimostrato in [Il quinto travestito](#/fifth-postulate/proof). Se è minore, siamo nel piano iperbolico.

Legendre sperava di escludere anche il «minore», e chiudere la questione. Lì però gli serviva [una frase di troppo](#/fifth-postulate/legendre). Non era un caso: quella strada non ha uscita, perché esiste un piano in cui la somma è davvero minore. E di quel piano [ci si può fidare](#/consistency).

### more
Basta un solo triangolo per decidere. Se in uno la somma è 180°, lo è in tutti; se in uno è minore, lo è in tutti. Qui lo riportiamo dalle fonti, senza dimostrarlo.

## section round-the-ball
title: Dove lo ritrovi

Disegna una fila di triangoli uguali su un pallone, con le basi lungo il giro più grande. Dopo un po’ l’ultimo triangolo tocca il primo: la fila è diventata una corona.

### explain
Sul tavolo non succede: puoi aggiungere triangoli per sempre, e la fila si allontana soltanto. Sul pallone lo spazio finisce, anche se non c’è nessun bordo.

Ecco perché le punte sono più vicine delle basi. Quella corona ha tanti passi sotto quanti sopra, ma il giro di sopra è più corto.

## question how-many
Sul pallone la base di ogni triangolo copre 60° del giro più grande. Quanti triangoli servono per chiudere la corona?

### answer
Sei, perché 6 × 60° = 360°. Aggiungi triangoli uno alla volta, e guarda la corona chiudersi.
