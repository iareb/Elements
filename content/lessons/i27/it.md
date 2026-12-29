<!--
Testo italiano della lezione sulle parallele. Ogni blocco comincia con "## <tipo> <id>", come in
lesson.yaml. α è l’angolo AEF e ciò che gli è uguale, β quello accanto, φ un angolo che non è α.
-->

# Riconoscere le parallele

## entry alternate-angles
title: Angoli alterni uguali, rette parallele (I.27)
search: angoli alterni; alterni interni; criterio di parallelismo; parallele; I.27

Nel piano euclideo, se una trasversale forma due angoli alterni interni uguali con due rette distinte, le due rette sono parallele.

## entry other-angles
title: Angoli corrispondenti uguali, rette parallele (I.28)
search: angoli corrispondenti; angoli coniugati; interni dalla stessa parte; criterio di parallelismo; parallele; I.28

Nel piano euclideo, se una trasversale forma due angoli corrispondenti uguali, oppure due angoli interni dalla stessa parte con somma 180°, le due rette che taglia sono parallele.

## entry converse
title: Rette parallele, angoli alterni uguali (I.29)
search: angoli alterni; angoli corrispondenti; trasversale; parallele tagliate da una trasversale; I.29

Nel piano euclideo, una trasversale a due rette parallele forma angoli alterni interni uguali, angoli corrispondenti uguali e angoli interni dalla stessa parte con somma 180°.

## entry contradiction
title: Dimostrazione per assurdo
search: per assurdo; dimostrazione per assurdo; contraddizione

Per dimostrare una conclusione per assurdo, mantieni i dati e supponi per un momento che la conclusione sia falsa. Se da questa aggiunta segue una contraddizione, scarti la supposizione e ottieni la conclusione.

## given equal-alternates
title: alterni uguali

Gli angoli alterni AEF ed EFD sono uguali.

## given equal-corresponding
title: corrispondenti

Gli angoli corrispondenti PEB ed EFD sono uguali.

## given two-right-angles
title: insieme fanno 180°

Gli angoli interni BEF ed EFD, dalla stessa parte di EF, hanno somma 180°.

## given parallel-lines
title: rette parallele

Le rette AB e CD sono parallele: non si incontrano mai.

## section situation
title: Situazione

Immagina un tratto di binario rettilineo. Sul foglio lo rappresenti con due rette distinte dello stesso piano. Una traversina, disegnata come una terza retta, le taglia entrambe.

Nessuno può seguirli fino in fondo per controllare. Come si fa a sapere, stando fermi in un punto, che non si incontreranno mai?

### explain
«Non si incontrano mai» parla di tutta la retta, fino a dove nessuno può arrivare. Una misura invece si fa in un posto preciso.

Il problema è trovare qualcosa da misurare *qui* che decida che cosa succede *laggiù*.

## section try-it
title: Provalo

Appoggia una squadra a una riga e traccia una linea lungo lo stesso bordo prima e dopo aver fatto scorrere la squadra. Tieni la squadra orientata nello stesso modo.

In ciascun incrocio segna l’apertura formata dal bordo che hai tracciato e dal tratto di riga che punta nel verso in cui hai fatto scorrere la squadra. Le due aperture così scelte sono corrispondenti.

### explain
La squadra che scorre porta con sé il suo angolo. Fra la prima linea e la seconda è cambiato il posto, non l’inclinazione.

Ruota il foglio e riconosci di nuovo le due aperture seguendo i bordi. La riga è la **trasversale**, cioè la retta che taglia le altre due.

## question set-square
never: Mai
far-away: Sì, ma molto lontano
unknown: Non si può sapere

Se le prolunghi, le due linee si incontrano?

### answer
Nel modello del piano, mai. La I.28 usa proprio l’uguaglianza dei due angoli corrispondenti che hai segnato. Se il disegno è fatto a mano, puoi controllare solo quanto ci vai vicino.

## section names
title: Angoli con un nome

La trasversale EF taglia AB in E e CD in F. Gli angoli **interni** in E usano la semiretta EF. Quelli in F usano FE.

Due angoli interni, uno in E e uno in F, sono **alterni** se stanno da parti opposte della retta che taglia.

### explain
Dove due rette si incrociano ci sono quattro angoli. Qui gli incroci sono due, quindi gli angoli sono otto. I nomi servono a dire quale coppia si guarda.

Per trovare il **corrispondente** di EFD cerca in E la semiretta EP, che punta nello stesso verso di FE. Scegli poi EB, che sta dalla stessa parte di EF di FD. Ottieni PEB, che è esterno. Per gli **interni dalla stessa parte** scegli ancora EB in E, ma con il tratto EF. Ottieni BEF ed EFD.

## question alternate-one

Quale angolo è alterno ad α?

### answer
EFD. α è AEF e usa il raggio EA. L’angolo EFD usa FD, che sta dalla parte opposta di EF. Se ruoti il disegno o trascini G dall’altra parte, puoi ancora seguire le stesse lettere.

## section statement
title: Come riconoscerle

Nel piano euclideo, se una trasversale forma due angoli alterni interni uguali con due rette distinte, le due rette sono parallele.

Nel piano euclideo, se una trasversale forma due angoli corrispondenti uguali, oppure due angoli interni dalla stessa parte con somma 180°, le due rette che taglia sono parallele.

### explain
Non serve controllare tutti e otto gli angoli. Basta una coppia, perché gli altri vengono di conseguenza: gli angoli di fronte sono uguali, e quelli vicini fanno 180°.

Nella figura α = AEF e φ = EFD sono gli alterni. PEB ed EFD sono corrispondenti. Gli interni dalla stessa parte sono β = BEF e φ = EFD. Per la I.28 ciascuno dei due indizi permette di ricavare α = φ e poi applicare la I.27.

### more
Se conosci due angoli esatti della coppia giusta, puoi decidere il parallelismo senza seguire le rette. La I.31 copia un angolo per tracciare una parallela a una retta data attraverso un punto esterno.

## section proof
title: Perché vale

Per dimostrare una conclusione per assurdo, mantieni i dati e supponi per un momento che la conclusione sia falsa. Se da questa aggiunta segue una contraddizione, scarti la supposizione e ottieni la conclusione.

### explain
Dimostrare che due rette *non* si incontrano mai è scomodo: non c’è un punto da mostrare. Allora si prova l’altra strada. Se si incontrassero, ci sarebbe un triangolo, e dei triangoli sappiamo molte cose.

Qui il dato è l’uguaglianza degli alterni. L’incontro è la supposizione da mettere alla prova. Nella I.1, invece, l’intersezione delle circonferenze è [un’ipotesi aggiuntiva della costruzione](#/i1/proof/intersection), che si usa per scegliere il terzo vertice.

## step suppose
title: Supponi che si incontrino

Il dato è α = φ, cioè AEF = EFD. Supponi per un momento che le due rette si incontrino in G.

### explain
La figura segue solo la supposizione dell’incontro e mostra G sulle semirette EB e FD. α e φ indicano due posizioni. Il dato α = φ resta da confrontare con ciò che seguirebbe dall’incontro.

## step a-triangle
title: Allora c’è un triangolo

Se G è sulle semirette EB e FD, EA prolunga GE e α è l’angolo esterno in E. Per la I.16, α > φ, perché φ è l’interno lontano in F.

### explain
Se G fosse sulle semirette EA e FC, FD prolungherebbe GF. In quel caso φ sarebbe l’angolo esterno in F e α l’interno lontano in E. La stessa I.16 darebbe φ > α. In entrambi i casi il dato è α = φ. Quale affermazione devi lasciar cadere?

## step impossible
title: Non può essere

Il dato α = φ è incompatibile con α > φ e anche con φ > α. Scarta l’incontro su entrambi i lati della trasversale. Le rette sono distinte e complanari, quindi per la definizione 23 sono parallele.

### explain
Dall’ipotesi avevamo che i due angoli sono uguali. Dal triangolo abbiamo che uno è maggiore dell’altro. Tutte e due le cose insieme non possono essere vere, e il triangolo c’era solo se le rette si incontravano.

KL è una nuova retta disegnata per illustrare l’esito. Per le due rette dell’enunciato, il parallelismo è già dimostrato escludendo l’incontro in entrambi i casi.

### more
Se trascini i punti, la retta per E si muove in modo che i suoi angoli alterni restino uguali: non incontra mai l’altra.

Qui il quinto postulato non c’è. La dimostrazione si appoggia alla I.16, che non lo usa.

## section other-signs
title: Gli altri due casi

La I.28 riporta gli altri due casi al primo: in tutti e due si trovano due angoli alterni uguali.

### explain
Non rifacciamo la dimostrazione da capo. Se da un altro indizio riusciamo a ricavare che gli angoli alterni sono uguali, il resto è già dimostrato.

## step corresponding
title: Corrispondenti uguali

Il dato è PEB = EFD. Per la I.15, PEB = AEF perché sono opposti al vertice. La prima nozione comune dà AEF = EFD. La I.27 conclude che le due rette sono parallele.

### explain
In E le semirette EP ed EF sono opposte, e lo stesso vale per EB ed EA. Ecco perché puoi passare dal corrispondente PEB all’alterno AEF.

## step same-side
title: Insieme fanno 180°

Il dato è β + φ = 180°. Per la I.13, β + α = 180° lungo AB. Per la prima nozione comune i totali sono uguali, e per la terza puoi togliere β da entrambi. Così α = φ e la I.27 dà il parallelismo.

### explain
AEF e β stanno uno accanto all’altro sulla retta AB: insieme fanno mezzo giro. Questo è sempre vero. Che β faccia 180° anche con EFD è invece l’indizio che ci è stato dato.

Due somme uguali con un pezzo in comune: è lo stesso ragionamento degli angoli opposti al vertice.

## section converse
title: E al contrario?

Nel piano euclideo, una trasversale a due rette parallele forma angoli alterni interni uguali, angoli corrispondenti uguali e angoli interni dalla stessa parte con somma 180°.

Nella I.27 parti dagli angoli e concludi il parallelismo. Nella I.29 parti dal parallelismo e concludi l’uguaglianza degli alterni. La seconda implicazione è l’**inversa** della prima.

### explain
Per i binari la differenza si sente. Con la prima frase misuri gli angoli e scopri che i binari sono paralleli. Con la seconda sai già che sono paralleli, misuri un angolo e ricavi tutti gli altri.

Tutte e due sono vere nel piano. Ma sono due teoremi, e servono due dimostrazioni.

### more
L’inversa scambia ipotesi e conclusione. Per negare un’implicazione invece serve un caso in cui l’ipotesi vale e la conclusione è falsa.

## question inverse-square
false-original: «Se è un quadrato, è un rettangolo»
false-inverse: «Se è un rettangolo, è un quadrato»
not-rectangle: «Questo rettangolo ha quattro angoli retti»

Disegna un rettangolo di 2 per 3 quadretti. Quale frase smentisce questo disegno?

### answer
Smentisce l’inversa «se è un rettangolo, è un quadrato». Il rettangolo del disegno ha due lati vicini diversi. La frase di partenza «se è un quadrato, è un rettangolo» resta vera.

## section fifth-postulate
title: Dove serve il quinto

È la I.29. Per la prima volta negli Elementi Euclide usa il quinto postulato, e non può farne a meno.

### explain
Anche questa volta si ragiona per assurdo, ma nel verso opposto. Prima, da un incontro ricavavamo angoli diversi. Adesso, da angoli diversi dobbiamo ricavare un incontro.

È più difficile: bisogna garantire che un punto esista, magari molto lontano. È quello che il quinto postulato promette.

## step not-equal
title: Supponi che siano diversi

Il dato è che le rette sono parallele. Supponi per un momento α ≠ φ. Allora o α > φ, come nello schema, o φ > α.

### explain
Prova a individuare da quale parte di EF la somma degli interni scenderebbe sotto 180° in ciascun caso. Lo schema mostra le aperture del primo caso, prima di confrontarne le conseguenze con il dato.

## step less-than-two
title: Meno di 180°

Se φ < α, per la I.13 hai β + α = 180°, quindi β + φ < 180° sul lato di EB e FD.

### explain
Se α < φ, in F hai EFC + φ = 180° per la I.13. Sostituisci a φ l’angolo più piccolo α. Ottieni EFC + α < 180° sul lato di EA e FC.

## step they-meet
title: Il quinto postulato

In ciascun caso il quinto postulato trasforma la somma minore di 180° in un incontro sul lato dove si trova quella coppia. Lo schema mostra G per il caso φ < α.

### explain
Qui è il postulato a garantire il punto d’incontro, anche se fosse lontano dal disegno. In questa figura G era già stato costruito per illustrare ciò che il postulato permette di concludere.

### more
È la stessa figura di prima, letta al contrario. Nella I.27 si partiva dall’incontro e si arrivava agli angoli. Qui si parte dagli angoli, e serve il quinto postulato per arrivare all’incontro.

## step so-equal
title: Quindi sono uguali

Il dato era il parallelismo. Entrambi gli ordini stretti darebbero un incontro, quindi scarti la supposizione α ≠ φ. Hai α = φ.

### explain
Per la I.15, PEB = α, quindi per la prima nozione comune PEB = φ. Per la I.13, β + α = 180°. Sostituisci φ ad α e ottieni β + φ = 180°. Questi ultimi due passaggi usano l’uguaglianza già ricavata. Quale passo precedente garantiva l’incontro?

### more
Per ricostruire l’assurdo, tieni il dato, prova a negare proprio la conclusione e cerca il conflitto. Qui il conflitto è fra l’incontro garantito dal quinto postulato e la definizione di parallele. KL illustra l’esito con una nuova retta. I suoi angoli PEL, KEF e LEF prendono il posto di PEB, AEF e BEF.

## section before-euclid
title: Quando un ragionamento gira in tondo

Per dimostrare la I.29 sarebbe circolare usare l’uguaglianza degli alterni come ragione per dire che le rette sono parallele e poi usare il parallelismo per giustificare proprio quell’uguaglianza. Tieni ferma la direzione di ogni risultato e indica la ragione nuova. Per forzare l’incontro nella I.29 serve il quinto postulato.

## section in-the-disk
title: Senza il quinto postulato

Nel piano iperbolico il quinto postulato è falso, ma la I.16 vale ancora. Che cosa resta di questa lezione?

### explain
Tutto quello che abbiamo ricavato dalla I.16 resta: se gli angoli alterni sono uguali, le rette non si incontrano. Quello che manca è il contrario, perché lì c’era il quinto postulato.

Nella posizione iniziale le rette sono parallele nel senso che non si incontrano nel disco. Eppure α e φ sono diversi. Muovi A dalla parte di EF opposta a D. La figura conserva così la stessa coppia di alterni.

### more
Passa alla posizione con incrocio e cerca X. Se X esiste, le rette si incontrano e questa posizione non soddisfa più l’ipotesi della I.29. Torna alla posizione del controesempio e confronta di nuovo gli angoli.

Sulla sfera, prendi i cerchi massimi dei meridiani a longitudine 0° e 90°. Entrambi tagliano l’equatore ad angolo retto. Gli alterni sono uguali, eppure i cerchi si incontrano ai poli. Questo smentisce il criterio sulla sfera. Per l’inversa servirebbe una coppia di cerchi massimi paralleli, ma due cerchi massimi distinti si incontrano sempre.

Quali sono le parallele di confine, e come cambiano con la distanza: [Due tipi di parallele](#/hyperbolic-parallels).

## question which-one-fails
both-hold: Valgono tutte e due le frasi
first-holds: Vale la prima, non la seconda
none-holds: Non ne vale nessuna

Prima frase: se gli angoli alterni sono uguali, le rette sono parallele. Seconda frase: se le rette sono parallele, gli angoli alterni sono uguali. Nel piano iperbolico quali valgono?

### answer
Vale la prima, perché il ragionamento con la I.16 funziona nel disco. Nella posizione iniziale le rette non si incontrano ma gli alterni sono diversi. È la seconda frase a essere smentita. Se sposti A e compare X, stai guardando un caso diverso.

## section again
title: Dove lo ritrovi

Torna ai binari idealizzati come rette distinte in un piano euclideo. Fai passare una traversa di sbieco. Scegli a ciascun incrocio un angolo interno dallo stesso lato della traversa.

### explain
La traversa può essere messa come vuoi: cambia i due angoli, ma non la loro somma. Se è perpendicolare ai binari, sono 90° e 90°. Se è di sbieco, uno cresce di quanto cala l’altro.

Un display arrotondato può mostrare 180° anche per due rette che si incontrano. Confronta i due casi nel [quinto postulato](#/foundations/postulate-5).

E in una foto? Lì i binari sembrano toccarsi, laggiù in fondo. Che cosa succede lo racconta [la finestra del pittore](#/perspective).

## question other-side

Sai già che le rette sono parallele e il primo angolo interno misura esattamente 70°. Quanto misura l’altro, dalla stessa parte?

### answer
110°. Qui usi la I.29, perché dal parallelismo ricavi la somma di 180° e sottrai 70°.

## question which-implication
criterion: La I.28, dalla somma al parallelismo
converse: La I.29, dal parallelismo alla somma
measurement: Basta che il display arrotondi la somma a 180°

Ora conosci soltanto le misure esatte di 70° e 110° per due angoli interni dalla stessa parte. Che cosa ti permette di concludere che le rette sono parallele?

### answer
La I.28. Parti dalla somma esatta di 180° e concludi il parallelismo. Nella domanda precedente partivi dal parallelismo.
