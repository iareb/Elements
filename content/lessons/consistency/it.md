<!--
Testo italiano della lezione sulla coerenza della geometria iperbolica. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Il bordo del disco ha centro in O; K è il centro dell'arco che fa da retta; R è il punto fuori dal bordo legato a P da OP · OR = OT².
-->

# Perché ci si può fidare

## entry model
title: Se regge Euclide, regge anche il piano iperbolico
search: contraddizione; coerenza; modello; dizionario; Beltrami

Se la geometria euclidea è coerente, lo è anche quella iperbolica. Il modello del disco interpreta nel piano euclideo tutti gli assiomi e conserva le inferenze: una contraddizione iperbolica si tradurrebbe in una contraddizione euclidea.

## given two-points
title: due punti dentro il bordo

P e Q sono due punti dentro il bordo del disco, non allineati con il centro O.

## section situation
title: Situazione

Scrivi i numeri da 1 a 9 su nove foglietti. Si gioca in due: a turno ognuno prende un foglietto ancora sul tavolo. Vince subito chi ha in mano una qualunque terna che somma 15. Se i nove foglietti finiscono senza un vincitore, la partita è pari.

Prendi 2 e 5. Quali mosse restano legali? Quale scelta completerebbe la terna, se fosse ancora disponibile?

### explain
Prova una partita, anche giocando per tutti e due. Alla fine della lezione tradurrai ogni mossa in una mossa di un altro gioco. Per sapere quanto vale il dizionario, controlla che conservi anche le mosse vietate e la condizione per vincere.

## section on-paper
title: Un disegno sul foglio

Sul foglio disegna il cerchio di centro O che fa da bordo. Nel punto T traccia la tangente al bordo, perpendicolare al raggio OT. Scegli un punto K su questa tangente e disegna il cerchio di centro K passante per T.

### explain
In T i raggi OT e KT sono perpendicolari. Ruotando ciascun raggio di un quarto di giro ottieni le direzioni delle tangenti: anche loro sono perpendicolari. È il senso di «i cerchi si tagliano ad angolo retto». Ritrova questa svolta nella [figura del bordo](#/hyperbolic-plane/rim-angle).

Muovi T lungo il bordo e K lungo la tangente. Se K arrivasse in T, il raggio KT sarebbe zero: la figura conserva l’ultima posizione valida. Via via che K si allontana, l’arco interno si avvicina al diametro.

## section dictionary
title: Lo stesso disegno, in un’altra lingua

Tieni soltanto la parte dell’arco dentro il bordo. Nella traduzione quella parte, tutta intera, è la retta iperbolica per A e B. Prima prova la domanda sulla corda che evita il centro.

### explain
- **Punto.** Una posizione strettamente interna al bordo.
- **Retta.** L’arco interno di un cerchio ortogonale al bordo, oppure il diametro aperto, con entrambi gli estremi esclusi.
- **Angolo.** In un incontro interno, misura l’angolo tra le [direzioni tangenti](#/hyperbolic-plane/true-angles) delle due semirette in quel punto.
- **Distanza.** Confronta gli [stessi passi](#/hyperbolic-plane/shortest) sul disco: sulla carta si accorciano verso il bordo. Secondo la regola iperbolica la distanza da un punto interno fissato cresce senza limite quando l’altro va verso il bordo.

Questo è l’inizio del dizionario. Più avanti vedrai quali proprietà della distanza entrano nel controllo degli assiomi.

## question straight-chord
yes: Sì, basta che la corda sia dritta sul foglio
no: No, solo il diametro aperto dà una retta così

Tracci sul foglio una corda che evita il centro. La sua parte interna rappresenta una retta iperbolica? E che cosa cambia se passa per il centro?

### answer
Fuori dal centro la corda incontra il bordo obliquamente. Lungo un diametro è invece perpendicolare alle tangenti del bordo ai due estremi. L’intero diametro senza gli estremi è una retta del modello.

## section proof
title: Tradurre il primo postulato

Il primo postulato chiede di congiungere due punti. Nella traduzione, per due punti interni distinti cerchiamo un **diametro aperto** se sono sulla stessa retta con O, altrimenti l’**arco interno** di un cerchio ortogonale al bordo.

### explain
Nel [caso del diametro](#/consistency/diameter) l’esistenza è immediata. Nei quattro passi qui sotto trattiamo il caso non allineato e controlliamo anche l’unicità. La figura è una costruzione nel piano euclideo. Puoi muovere P e Q all’interno del bordo. Se provi a uscire o a trasformare la terna in una fila, resta l’ultima posizione della costruzione non allineata.

## step partner
title: Un compagno per P

Per P interno e diverso da O, alza la perpendicolare a OP (I.11): incontra il bordo in T. In T alza la perpendicolare a OT. La retta OP e questa tangente hanno direzioni diverse, perché OT e OP hanno direzioni diverse, e nel piano euclideo si incontrano in R.

### explain
Il triangolo OTR è retto in T e la sua altezza da T cade in P, fra O e R. [La proiezione del cateto](#/i47/proof/left-side) dà OP · OR = OT². Poiché 0 < OP < OT, risulta OR > OT. R è fuori dal disco, sul prolungamento di OP.

## step centre
title: Il cerchio per tre punti

R è su OP e Q è fuori da quella retta. I tre punti P, Q e R sono quindi non allineati. Costruisci gli assi di PR e di PQ. Per la [costruzione euclidea del circocentro](#/fifth-postulate/three-points), si incontrano in K. Disegna il cerchio di centro K e raggio KP.

### explain
I due triangoli formati da K, dal punto medio e dagli estremi di ciascun segmento hanno uguali le due metà, il lato comune e l’angolo retto compreso. La I.4 dà KP = KR e KP = KQ. Se K coincide con uno dei punti medi, per quel segmento bastano le due metà uguali. Il cerchio passa dunque per P, Q e R.

## step crossing
title: Taglia il bordo ad angolo retto

Sul cerchio di centro K, P è all’interno del bordo e R all’esterno. Per continuità in mezzo c’è un incontro col bordo. Chiama V uno dei punti d’incontro.

### explain
Sia M il punto medio di PR. Se K è distinto da M, per la I.47 abbiamo OK² = OM² + KM² e KP² = PM² + KM². Sottraendo, OK² − KP² = OM² − PM². Se K = M, ottieni la stessa differenza da OK = OM e KP = PM; l’angolo OMK in quel caso scompare, mentre V resta.

Dato l’ordine O, P, M, R, (OM − PM)(OM + PM) = OP · OR. Questa è la differenza OM² − PM², ed è OT² per il primo passo. Dato che OT = OV e KP = KV, segue OK² = OV² + KV². Per la I.48 OVK è retto, dunque anche le due tangenti sono perpendicolari.

Prova la posizione «K e M coincidono». Quale angolo conserva il segno di angolo retto?

## step only-one
title: Ce n’è uno solo

Prova con il centro L di un qualunque altro cerchio che passi per P e Q e incroci il bordo ad angolo retto. Il triangolo retto al punto d’incrocio e la I.47 danno OL² − LP² = OT².

### explain
Proietta L sulla retta orientata da O verso P, come [nelle coordinate](#/coordinates/distance). Siano p e r le coordinate di P e R a partire da O, e n quella con segno del piede N. Le due decomposizioni per Pitagora danno OL² − LP² = n² − (n − p)² = 2pn − p². Il termine della perpendicolare si cancella, anche se L è già sulla retta. E OT² = pr dal primo passo.

Poiché p > 0, da 2pn − p² = pr segue n = (p + r)/2. N è M, quindi LP = LR. Inoltre LP = LQ. Per la I.8 (o direttamente nel caso di un punto medio), un punto equidistante dagli estremi sta sull’asse del segmento. Ne segue che L sta su entrambi gli assi, il cui unico incontro è K.

Abbiamo verificato l’esistenza richiesta dal primo postulato e, in aggiunta, l’unicità per la terna non allineata.

## section diameter
title: Il caso del diametro

Due punti distinti sulla stessa retta con O appartengono a un solo diametro aperto. Guarda anche il caso in cui uno dei punti è O.

### explain
Se un cerchio ortogonale al bordo passasse per O, il suo centro L dovrebbe dare OL² − LO² = OT² per Pitagora. Il membro di sinistra è zero, mentre OT² è positivo.

Se nessuno dei due punti è O, usa quello non centrale come P. Lo stesso conto con il piede di L mostrerebbe che il cerchio passa anche per R fuori dal bordo. Avrebbe allora tre punti distinti allineati, P, Q e R. Una retta incontra un cerchio in al più due punti. L’unica retta del modello per la coppia è quindi il diametro.

## scene diameter
title: Due punti sul diametro

P e Q sono distinti da O.

## scene through-centre
title: Un punto è il centro

P coincide con O. La coppia P e Q resta distinta.

## section the-others
title: Gli altri postulati

Il teorema del modello usa la distanza iperbolica. Le fonti verificano che le rette proseguono senza raggiungere il bordo a distanza finita (secondo postulato) e che ogni centro interno con raggio iperbolico finito ammette un cerchio (terzo). Qui vediamo una conseguenza del terzo sul disegno.

### explain
Il modello misura gli angoli fra le tangenti all’incontro interno: così i retti sono tutti uguali (quarto postulato). Per il quinto guarda il [controesempio con gli angoli dalla stessa parte](#/euclid-in-the-hyperbolic-plane/fifth-test): la somma è minore di 180°, eppure le rette non si incontrano. Nella formulazione di Playfair puoi anche confrontare le [parallele per un punto esterno](#/hyperbolic-parallels/try-it).

### more
La figura aiuta a leggere il dizionario. L’argomento di coerenza usa il risultato delle fonti su tutti gli assiomi del modello, inclusi quelli di ordine e congruenza. Le due proprietà sulla distanza sono citate qui; il calcolo completo si trova nella fonte.

## question where-centre
middle: C coincide sempre col centro del cerchio disegnato
nearer-edge: Il centro del disegno è più vicino al bordo di C
nearer-centre: Il centro del disegno è più vicino a O di C

C è il centro iperbolico e O è il centro del disco. Quando C è diverso da O, dove si trova il centro euclideo del cerchio disegnato?

### answer
Sta fra O e C. Il bordo del cerchio disegnato è più vicino a C dal lato esterno che dal lato interno. Quando C = O, entrambi i centri coincidono per simmetria. Prova le [due posizioni con entrambi i centri segnati](#/consistency/centres).

## section centres
title: Due centri nello stesso disegno

C è il centro iperbolico: tutti i punti della circonferenza sono alla stessa distanza iperbolica da C. S è il centro euclideo del cerchio che appare sulla carta. O è il centro del bordo. Scegli «C al centro del disco»: i tre punti coincidono. Poi scegli «C lontano dal centro»: S si vede fra O e C.

### explain
Se misuri sulla carta, il cerchio ha raggio costante a partire da S. Con la regola del disco il raggio è costante a partire da C. Nel caso concentrico la simmetria rende uguali i due centri.

## section argument
title: Una contraddizione viaggia

Se la geometria euclidea è coerente, lo è anche quella iperbolica. Per vedere la direzione, supponi che nel piano iperbolico si possano dimostrare una frase e la sua negazione, per esempio «queste due rette si incontrano» e «queste due rette non si incontrano».

### explain
Traduci entrambe nel linguaggio del piano euclideo: «i due archi interni hanno un punto comune» e «i due archi interni non hanno alcun punto comune». Se l’interpretazione conserva gli assiomi e la validità dei passi logici, entrambe le dimostrazioni si traducono, riga per riga. Avresti così una contraddizione euclidea.

Il [primo postulato](#/consistency/proof) è l’esempio lavorato. La fonte verifica anche il resto degli assiomi richiesti. Per la contrapposta, se una contraddizione nel piano euclideo è esclusa, è esclusa anche nel piano iperbolico.

## question what-falls
only-one: Si contraddice soltanto la geometria iperbolica
both: Si contraddice anche la geometria euclidea
neither: Nessuna contraddizione si traduce

Se nel piano iperbolico dimostrassi una frase e la sua negazione, dove comparirebbe la contraddizione con il dizionario verificato?

### answer
Anche nel piano euclideo. Se il piano euclideo è coerente, la contrapposta esclude una contraddizione nel piano iperbolico.

## section how-far
title: La direzione del risultato

La costruzione dà questa implicazione: **se la geometria euclidea è coerente, anche quella iperbolica lo è**. La fonte enuncia anche il verso inverso, che richiede un altro risultato.

### explain
Per l’indipendenza del quinto serve un modello che soddisfi tutte le ipotesi comuni e in cui il quinto sia falso. Il teorema del disco fornisce il primo requisito; la [configurazione con gli angoli dalla stessa parte](#/euclid-in-the-hyperbolic-plane/fifth-test) mostra il secondo. Qualunque conseguenza logica delle ipotesi comuni sarebbe vera anche in quel modello.

Il [confronto di Hilbert con l’aritmetica](#/hilbert/held-together) è un altro argomento relativo. Per il suo sistema, un’interpretazione tramite numeri trasferirebbe una contraddizione geometrica al sistema numerico usato.

## section history
title: Storia

*Storia documentata.* Beltrami interpretò la geometria iperbolica attraverso un modello euclideo. Petrunin discute con riserva la priorità dell’argomento di coerenza e ricorda la costruzione nell’altra direzione: Lobačevskij trovò nello spazio iperbolico una superficie con geometria euclidea.

### explain
Nel proprio esame degli assiomi Hilbert presenta un’altra interpretazione: restringe punti, rette e piani all’interno di una sfera fissa e specifica come interpretare la congruenza. È un modello per il suo sistema di assiomi, distinto dal disegno conforme usato qui.

## section same-game
title: Dove lo ritrovi

Disponi i nove foglietti come in figura e cerca i gruppi che sommano 15. Le otto terne possibili sono 159, 168, 249, 258, 267, 348, 357 e 456: ogni cifra indica un foglietto. Per controllare l’elenco, fissa il più piccolo della terna e cerca due numeri distinti più grandi con la somma rimasta. Dal 5 in poi la terna minima, 5 + 6 + 7, supera 15.

### explain
Confronta l’elenco con le tre righe, le tre colonne e le due diagonali. Ogni terna è una fila vincente e ogni fila vincente è una terna. Prendere un foglietto corrisponde a segnare una casella libera; segnare una casella libera corrisponde a prendere il suo foglietto. La diagonale 2–5–8 funziona in entrambi i versi. Anche le parità coincidono, perché tutte le caselle sono occupate e nessuno ha fatto tris.

Qui abbiamo verificato la corrispondenza in entrambi i sensi. Per l’implicazione di coerenza del disco è bastato tradurre le dimostrazioni iperboliche nel piano euclideo.

## question winning-move
Hai già preso 2 e 5. L’8 è ancora libero. Quale numero ti fa vincere? Toccalo nel quadrato.

### answer
L’8, perché 2 + 5 + 8 = 15. Nel quadrato è la diagonale. Ora prova [quando la casella è occupata](#/consistency/blocked-game).

## section blocked-game
title: La casella è occupata

Hai preso 2 e 5, ma l’altra persona ha già preso 8. Individua la diagonale, poi controlla la legalità della mossa prima della somma.

## question blocked-move
yes: Sì, la somma sarebbe 15
no: No, l’8 è già occupato

Puoi completare la diagonale 2–5–8 in questa partita?

### answer
No. La somma indica una terna vincente, ma il foglietto 8 è dell’altra persona. Nel tris la stessa casella è già segnata.
