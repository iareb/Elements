<!--
Testo italiano della lezione I.5. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
β sono i due angoli alla base, δ i due angoli sotto la base.
-->

# Gli angoli alla base

## entry base-angles
title: Angoli alla base (I.5)
search: triangolo isoscele; teorema del triangolo isoscele; ponte degli asini; pons asinorum; I.5

Scelti due lati uguali di un triangolo isoscele, anche equilatero, gli angoli alle estremità del terzo lato sono uguali.

## given equal-sides
title: i lati uguali

AB = AC.

## section situation
title: Situazione

Un tetto ha due travi lunghe uguali. In cima si toccano, in basso poggiano su una trave orizzontale.

Misuri la pendenza della trave di sinistra: 35°. Per sapere quella di destra devi spostare la scala e misurare di nuovo?

### explain
Il tetto visto di fronte è un triangolo con due lati uguali. Si chiama **isoscele**. Il terzo lato, qui la trave orizzontale, si chiama base.

A occhio le due pendenze sembrano uguali. Ma «sembra» non basta per decidere di non misurare: vogliamo sapere se è sicuro, e perché.

## section try-it
title: Provalo

Disegna un angolo su un cartoncino. Sui due lati segna due punti alla stessa distanza dal vertice, e uniscili: hai un triangolo isoscele.

Ritaglialo e ripassa il suo contorno su un foglio. Poi ribalta il cartoncino, come si gira una pagina.

### explain
Prima di ribaltarlo, segna con un colore l’angolo di sinistra. Così dopo vedi dove è andato a finire.

Prova anche con un triangolo molto alto e stretto, e con uno molto basso. L’unica cosa da rispettare è la distanza dal vertice, uguale sui due lati.

## question turned-over
always: Sì, sempre
equilateral-only: Solo se i tre lati sono uguali
never: No

Il triangolo ribaltato entra nel suo contorno?

### answer
Sì, sempre: i due lati uguali si scambiano di posto. L’angolo di sinistra finisce dove stava quello di destra, quindi i due angoli sono uguali.

La dimostrazione più breve nasce proprio da qui.

## section statement
title: Enunciato

Scelti due lati uguali di un triangolo isoscele, anche equilatero, gli angoli alle estremità del terzo lato sono uguali. Qui AB = AC e il terzo lato è BC, quindi i due angoli β sono uguali.

Se si prolungano i lati uguali, sono uguali anche i due angoli sotto la base, δ.

### explain
La base è il lato che resta dopo aver scelto i due lati uguali. Se tutti e tre i lati sono uguali puoi scegliere qualsiasi base. Nella figura puoi cambiare l’apertura in A perché la lunghezza di BC è libera. Fissando anche BC, l’apertura non sarebbe più libera.

Trascina i punti. C resta alla stessa distanza da A di B: è l’unica cosa che abbiamo imposto. L’uguaglianza degli angoli viene da sola.

A che cosa serve? A passare dai lati agli angoli. Misuri due lunghezze, e sai qualcosa di due angoli che non hai misurato.

### more
Vale anche il contrario: se in un triangolo due angoli sono uguali, sono uguali i lati di fronte a loro. È la I.6 di Euclide.

## section pappus
title: La strada breve

Questa dimostrazione in tre passi stabilisce l’uguaglianza degli angoli interni alla base. Per gli angoli sotto la base serve un passaggio ulteriore.

*Storia documentata.* Proclo riporta questa dimostrazione attribuendola a Pappo di Alessandria.

### explain
È il cartoncino ribaltato, detto a parole. Di solito la I.4 confronta due triangoli diversi. Qui ne confronta uno con se stesso, letto in due versi.

## step twice
title: Guardalo due volte

Leggi la stessa figura in due ordini, ABC e ACB, come se la guardassi prima da un lato e poi dall’altro di un foglio trasparente. Quale vertice del secondo nome corrisponde a B nel primo?

### explain
Sembra un trucco, ma è permesso: la I.4 parla di due triangoli, e non chiede che stiano in posti diversi.

### more
Segui i due nomi, una posizione alla volta.

- Prima lettera: A corrisponde ad A.
- Seconda lettera: B corrisponde a C.
- Terza lettera: C corrisponde a B.

Seguendo le prime due coppie, AB corrisponde ad AC.

## step same-parts
title: Che cosa è uguale

Confronta ABC con ACB. AB è uguale ad AC, e AC è uguale ad AB. L’angolo fra i due lati è α in tutti e due: è proprio lo stesso angolo.

### explain
Controlla le tre cose che chiede la I.4: un lato, l’altro lato, l’angolo fra loro. Le due uguaglianze fra i lati dicono la stessa cosa, AB = AC, letta nei due versi. È qui che serve che il triangolo sia isoscele.

## step base-angles
title: Lato, angolo, lato

Per la I.4, i due lati corrispondenti e l’angolo compreso danno la congruenza. Nell’ordine ABC → ACB la seconda lettera passa da B a C, quindi l’angolo ABC è uguale all’angolo ACB.

### explain
La I.4 dà uguali gli angoli che si corrispondono. Se avessimo confrontato il triangolo ABC con ABC avremmo scoperto solo che ogni angolo è uguale a se stesso. Scambiando B e C, invece, otteniamo quello che cercavamo.

## section euclid
title: La strada di Euclide

Euclide prende una strada più lunga. Prolunga i due lati uguali e confronta due coppie di triangoli. In cambio dimostra anche la parte sugli angoli sotto la base.

### explain
Il piano è questo. Prima una coppia di triangoli grandi, che hanno in comune l’angolo in A. Poi una coppia di triangoli piccoli, sotto la base. Dagli angoli dei primi si tolgono quelli dei secondi, e restano gli angoli alla base.

In tutta la figura quello che c’è a sinistra ha il suo gemello a destra. Se ti perdi, cerca il gemello.

## step produce
title: Prolunga i lati

Scegli F oltre B sulla prosecuzione di AB. Prolunga AC fino a J abbastanza lontano perché AJ sia maggiore di AF. Applica la I.3 al segmento più lungo AJ e ritaglia AG = AF.

### explain
La figura mostra una scelta di F. L’unica condizione è che sia oltre B. Allora AF > AB = AC, quindi anche AG > AC e G sta oltre C. J serve a mettere a disposizione il segmento più lungo richiesto dalla I.3.

Che i lati si possano prolungare lo dice il postulato 2. Che si possa riportare una lunghezza lo dice la I.3.

## step cross
title: Unisci in croce

Unisci F con C e G con B.

### explain
Ogni segmento va da un punto nuovo al vertice della base dalla parte opposta. Nascono così i triangoli da confrontare: due grandi, AFC e AGB, e due piccoli, BFC e CGB. Si sovrappongono in parte, quindi vanno guardati uno alla volta.

## step wide-pair
title: La prima coppia

Guarda i triangoli AFC e AGB: AF = AG, AC = AB, e l’angolo in A è lo stesso. Per la I.4 sono uguali in tutto, anche in FC = GB.

### explain
I lati uguali sono presi in modo incrociato: il lato lungo AF va con AG, il lato corto AC va con AB. L’angolo in A è fra i due, in tutti e due i triangoli.

Dalla I.4 portiamo via tre cose, che serviranno tutte: FC = GB, gli angoli in F e in G uguali, e gli angoli ACF e ABG uguali.

### more
Il secondo triangolo è il primo ribaltato: premi «Rivedi» per vederlo arrivare.

## step what-is-left
title: Quello che avanza

Da AF togli AB, da AG togli AC. Hai tolto parti uguali da segmenti uguali, quindi i resti sono uguali: BF = CG.

### explain
È la terza nozione comune: se da cose uguali togli cose uguali, quello che resta è uguale. Vale per i segmenti, e nell’ultimo passo la useremo per gli angoli.

## step narrow-pair
title: La seconda coppia

Confronta BFC e CGB. Per la I.4 ottieni entrambe le coppie che servono. Gli angoli FBC e GCB sono uguali e stanno sotto la base. Gli angoli CBG e BCF sono uguali e serviranno nella sottrazione.

### explain
BF = CG viene dalla sottrazione dei segmenti. FC = GB e gli angoli AFC e AGB vengono dalla prima coppia. Da F, le semirette FA e FB coincidono. Da G, GA e GC coincidono. Perciò quegli angoli sono proprio gli angoli compresi fra i lati che stiamo confrontando.

La parte sugli angoli sotto la base è già dimostrata, prima di quella principale.

## step subtract
title: Togli e confronta

Gli angoli ABG e ACF sono uguali, per la prima coppia. Togli CBG dall’uno e BCF dall’altro, uguali per la seconda: restano i due angoli β, uguali.

### explain
Segui le lettere anche se ruoti il disegno. In B fai **ABG − CBG = ABC**. In C fai **ACF − BCF = ACB**. Quale nozione comune garantisce che i resti siano uguali? La terza, perché gli interi e i pezzi tolti sono uguali a coppie.

Confronta con la strada breve: lì sono bastati tre passi, perché la I.4 si usa una volta sola.

## section who-proved-it
title: Due dimostrazioni

Le due strade arrivano alla stessa uguaglianza degli angoli alla base. Prova a individuare che cosa ottiene in più la strada di Euclide.

### explain
Una stessa proposizione può avere più dimostrazioni, e non è uno spreco: ognuna si appoggia su cose diverse e fa vedere un motivo diverso. Quella di Pappo mostra che il triangolo è uguale a se stesso ribaltato. Quella di Euclide mostra gli angoli alla base come quello che resta di due angoli uguali.

## section other-spaces
title: In altri spazi

La dimostrazione breve usa solo la I.4. Il quinto postulato non serve.

### explain
Dove vale «lato, angolo, lato», confronta lo stesso triangolo nei due ordini per ottenere l’uguaglianza degli angoli interni alla base. Sulla sfera questo ragionamento usa archi più brevi fra vertici distinti e non antipodali. L’uguaglianza degli angoli esterni adiacenti si ricava poi sottraendo gli interni uguali da due mezzi giri.

Nel disco i due lati uguali possono sembrare diversi, perché la mappa rimpicciolisce verso il bordo. Gli angoli invece si vedono come sono.

### more
Che cosa resta vero sulla sfera, e che cosa no: [Euclide sulla sfera](#/euclid-on-the-sphere/what-stays); nel piano iperbolico: [Euclide nel piano iperbolico](#/euclid-in-the-hyperbolic-plane/up-to-28).

## scene disk
title: Disco

Nel piano iperbolico AB e AC sono uguali, anche se nel disegno non sembra. I due angoli alla base sono uguali.

## scene sphere
title: Sfera

Anche qui i due angoli alla base sono uguali. Trascina A, B o C e controlla.

## question where-it-holds
everywhere: Sì, in tutti e due
plane-only: No, solo nel piano
not-sphere: Nel piano iperbolico sì, sulla sfera no

Gli angoli alla base sono uguali anche nel piano iperbolico e sulla sfera?

### answer
Sì, in tutti e due, perché in tutti e due vale «lato, angolo, lato». Scegli lo spazio qui sopra e controlla.

## section taxicab
title: Con la distanza del taxi

Usa le lunghezze della [distanza del taxi](#/space/taxicab) e gli angoli ordinari del disegno. Scegli AB e AC come lati uguali, quindi BC come base. Quali angoli devi confrontare?

### explain
AB è lungo 4: quattro passi in orizzontale. AC è lungo 2 + 2, e anche BC.

La base scelta decide quali angoli confrontare. Cerca una coppia diversa che avrebbe come base un altro lato.

## question three-equal-sides
equal: Per forza uguali
different: Possono essere diversi

AB e AC misurano entrambi 4 isolati. Gli angoli alle estremità della base BC devono essere uguali?

### answer
Possono essere diversi. L’angolo in B misura 45° e quello in C 90°. È questa coppia a smentire la regola per BC. Se scegli invece CA e CB come lati uguali, gli angoli alla base AB misurano entrambi 45°.

## section again
title: Dove lo ritrovi

Torna al tetto. Le due travi sono lunghe uguali e poggiano sulla stessa trave orizzontale: anche a destra la pendenza è 35°, e la scala resta dov’è.

### explain
Il ragionamento vale se le condizioni sono rispettate: le due travi devono essere lunghe uguali, e la trave su cui poggiano deve essere una sola e dritta. Se una delle due travi fosse più lunga, le pendenze sarebbero diverse.

La seconda misura può servire lo stesso, ma per un altro motivo: controllare che il tetto sia stato costruito bene.

Con la I.5 si trova anche quanto è in alto un punto che ha girato di 60° su un cerchio: [60°, con il triangolo equilatero](#/unit-circle/sixty).

## question equilateral
all-equal: Sono tutti e tre uguali
two-equal: Due sono uguali, il terzo no
unknown: Non si può sapere

Un triangolo ha i tre lati uguali. Come sono i suoi angoli?

### answer
Tutti e tre uguali. Prendi prima BC come base. Ottieni l’uguaglianza in B e C. Scegli poi AC. Ottieni l’uguaglianza in A e C. Come controllo, la figura dà 60° per ciascun angolo interno e 120° per ciascun angolo sotto la prima base.
