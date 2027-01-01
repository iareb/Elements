<!--
Testo italiano della lezione sulle frasi che valgono quanto il quinto postulato. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Nella dimostrazione la retta data passa per Q e R, PM è la perpendicolare a PQ in P, PH un'altra retta per P; δ è l'angolo fra PM e PH.
-->

# Il quinto travestito

## entry equivalent
title: Frasi equivalenti
search: equivalente; equivalenti; rettangolo; Playfair; tre punti; Legendre

Nel piano della geometria neutrale, con gli assiomi comuni di incidenza, ordine, congruenza e continuità, il quinto postulato è equivalente a ciascuna di queste affermazioni: per ogni retta e ogni punto esterno passa per quel punto una sola parallela alla retta (Playfair); esiste un triangolo con somma degli angoli di 180°; esiste un rettangolo. Due affermazioni sono equivalenti quando, con le stesse ipotesi, ciascuna implica l’altra.

## given angle-sum
title: la somma è 180°

In ogni triangolo gli angoli fanno insieme 180°. Qui non è un teorema: è la frase da cui partiamo.

## section situation
title: Situazione

Prendi un foglio e una squadra. Disegna un lato, e ai suoi estremi due lati perpendicolari. Su uno dei due scegli un punto e da lì traccia un’altra perpendicolare, fino a chiudere il quadrilatero.

Indica i tre angoli tracciati con la squadra. Quale angolo resta da giustificare?

### explain
Prova a misurare il quarto angolo. Sul foglio lo leggerai vicino a 90°. Per chiamare il quadrilatero rettangolo devi sapere se anche quello è retto.

Tieni la previsione. Per confrontare i tre modelli, vai alla prossima sezione. Se sei arrivato qui dal globo, puoi [tornare alla rotta sulla sfera](#/great-circles/situation).

## section rectangle
title: Provalo

Gli angoli in A, B e D sono retti per costruzione. Segui le direzioni scelte da B e D. Si chiude un quadrilatero convesso con quattro vertici distinti? Solo se si chiude confronta γ, l’angolo in C.

### explain
Nel piano, in ogni posizione valida, γ è retto. Nel disco γ è acuto e sulla sfera è ottuso, finché la figura si chiude con gli archi brevi indicati. Con una figura piccola, entrambi possono apparire vicini a 90°.

Nel disco prova «Rette disgiunte». Sulla sfera confronta le tre posizioni intorno al collasso. Poi torna alla posizione iniziale. Per spiegare le tre letture, [dividi il quadrilatero lungo AC](#/fifth-postulate/diagonal).

## scene plane
title: Piano

Le perpendicolari chiudono un rettangolo in ogni posizione ammessa.

## scene disk
title: Disco

Allontana B da A. Quando le rette tratteggiate non si incontrano nel piano iperbolico, C e il quarto angolo scompaiono.

## scene sphere
title: Sfera

Segui gli archi brevi. Nella posizione di collasso B e C coincidono e il lato BC ha lunghezza zero. Oltre il collasso un incontro dei cerchi massimi non chiude il quadrilatero nelle direzioni scelte. In entrambi i casi γ è sospeso.

## question fourth-angle
always: È retto in tutti e tre
only-plane: È retto solo nel piano
never: Può essere acuto nel piano

Quando la costruzione chiude un quadrilatero convesso con tre angoli retti, in quale spazio è retto anche il quarto?

### answer
Nel piano euclideo. Nel disco γ è acuto e sulla sfera ottuso quando i quattro vertici sono distinti e gli archi brevi chiudono la figura.

## section equivalent
title: Una frase che vale quanto il quinto

Prima fissa il piano di lavoro. Usiamo il [quadro comune](#/hilbert/groups) della geometria neutrale: incidenza, ordine, congruenza e continuità, senza assumere il quinto postulato. In questo quadro le fonti danno, in entrambe le direzioni, le equivalenze fra il quinto e ciascuna delle seguenti frasi:

- Per ogni retta e ogni punto esterno, per quel punto passa una sola parallela alla retta (Playfair).
- Esiste almeno un triangolo con somma degli angoli di 180°.
- Esiste almeno un rettangolo.

### explain
Per dimostrare un’equivalenza servono due ragionamenti. Qui sviluppiamo [dalla somma di 180° in ogni triangolo a Playfair](#/fifth-postulate/proof). Per il ritorno dal quinto alla somma, segui [I.29](#/i27/fifth-postulate) e [I.32](#/i32/statement). L’equivalenza fra Playfair e il quinto è un risultato riportato dalle fonti.

Il disco soddisfa le ipotesi comuni e rende false alcune delle frasi. Questo basta a escludere che quelle frasi si possano dedurre dalle sole ipotesi comuni. Per stabilire un’equivalenza il test nel disco lascia ancora da dimostrare entrambe le implicazioni.

### more
Il passaggio da **un solo** triangolo con somma 180° a **tutti** i triangoli è un risultato delle fonti. La [prova di questa lezione](#/fifth-postulate/proof) parte subito dalla premessa universale. Anche il cerchio per ogni terna non allineata figura fra le formulazioni discusse da Heath.

Ritrovi lo stesso problema nei [binari di Proclo](#/hyperbolic-parallels/proclus), nelle [copie simili di Wallis](#/euclid-in-the-hyperbolic-plane/wallis) e nelle [coordinate a quadretti](#/coordinates/rectangles). La [sfera](#/at-most-180/sphere-step) cambia anche le regole comuni, per esempio quelle sull’ordine lungo una retta.

## section diagonal
title: Dividi il quadrilatero in due

Segui la diagonale AC. Indica prima il triangolo ABC e poi ADC. Nel quadrilatero convesso i due triangoli ricoprono la figura e i loro angoli ricompongono la somma degli angoli del quadrilatero.

### explain
Nel piano i due triangoli sommano 360° per la [I.32](#/i32/statement). Nel disco sommano meno di 360° per il [difetto iperbolico](#/hyperbolic-triangles/statement). Sulla sfera sommano più di 360° per l’[eccesso sferico](#/spherical-triangles/statement). In ogni caso togli i tre angoli retti, 270°. Quel che resta è γ. Se il quadrilatero non si chiude, anche AC e i due triangoli scompaiono.

## section three-points
title: Un cerchio per tre punti

Indica gli assi di AB e BC, le perpendicolari nei loro punti medi. Se esiste un centro O, OA = OB = OC, quindi O sta su entrambi gli assi. Viceversa, se esiste un loro punto comune, da OA = OB e OB = OC segue che il cerchio di centro O e raggio OA passa per tutti e tre.

### explain
Nel piano euclideo gli assi di due lati di un triangolo non possono essere paralleli. Se fossero paralleli, per le [direzioni perpendicolari e la I.29](#/i27/fifth-postulate) anche le rette AB e BC sarebbero parallele. Invece si incontrano in B e sono distinte. Dunque gli assi hanno un incontro.

Confronta nel disco «Assi con un incontro» e «Assi senza incontro». In entrambi i casi B è sopra AC della stessa quantità nella mappa. Poi scegli «Tre punti in fila»: la terna esce dalle ipotesi. Il cerchio euclideo serve anche per [ricavare il diametro](#/sines/statement).

## scene circle-plane
title: Piano

Trascina B in basso, verso la linea fra A e C. Il cerchio cresce, ma non sparisce finché i tre punti non sono in fila.

## scene circle-disk
title: Disco

Scegli le due posizioni con B fuori dalla linea AC. In quale scompare il punto O?

## question always-a-circle
always: Sì, sempre
not-always: No, non sempre

Nel piano euclideo, per tre punti che non sono in fila, passa sempre un cerchio. E nel piano iperbolico?

### answer
Nel piano iperbolico una terna non allineata può avere gli assi disgiunti, senza un centro comune. Un’altra terna può ammettere il cerchio anche se appare quasi allineata sulla mappa.

## section inside-an-angle
title: Un punto dentro un angolo

L’angolo in V si apre di circa 48°. Il bersaglio D è fisso. Sposta X e Y sui due lati in avanti a partire da V. Devono essere due punti distinti, entrambi diversi da V. Puoi unire X e Y con un segmento che passi per D?

### explain
Avvicina entrambi i punti al bordo. Poi provane uno lontano e l’altro vicino. Nel modello, nessun punto sul bordo è raggiungibile. Dopo la risposta, confronta [un bersaglio raggiungibile e uno sul limite](#/fifth-postulate/legendre).

## question through-d
yes: Sì, con un segmento fra due punti vicini
far: Sì, con un segmento fra due punti molto lontani
no: No, nessuno di questi segmenti passa per D

Riesci a far passare il segmento XY per il bersaglio fisso D?

### answer
No. Tutti i segmenti XY restano dalla parte di V rispetto alla linea limite. D è dalla parte opposta. Nella prossima sezione puoi confrontare anche un bersaglio dalla parte di V e uno esattamente sul limite.

## section legendre
title: Il passo di Legendre

Nella mappa di Klein le geodetiche appaiono come segmenti o rette. La linea tratteggiata IJ delimita il triangolo VIJ. I e J sono esclusi dal disco. I punti finiti X e Y restano entrambi dalla parte di V rispetto a IJ. Anche tutto il segmento XY resta strettamente da quella parte, per la convessità del semipiano.

### explain
*Storia documentata.* Legendre voleva escludere una somma minore di 180°. Gli serviva una retta che passasse per un punto interno a un angolo minore di 60° e incontrasse entrambi i lati dell’angolo. In certe posizioni il disco mostra che questa retta manca.

Il [difetto si somma quando dividi un triangolo](#/hyperbolic-triangles/statement) ed è non negativo per il [limite di 180°](#/at-most-180/statement). Il triangolo più grande della costruzione avrebbe due copie con difetto d, quindi un difetto almeno 2d. Se la costruzione si potesse ripetere, dopo k passi il difetto sarebbe almeno 2ᵏ·d. Per d positivo si sceglie k finito tale che 2ᵏ > 180°/d: le potenze di 2 crescono almeno quanto k + 1 e qui usiamo il [principio archimedeo](#/hilbert/continuity). Un difetto sopra 180° darebbe una somma negativa. Nel disco il passo geometrico necessario può fallire.

## scene beyond-klein
title: Oltre il limite

D è nella parte del disco dalla parte opposta a V rispetto a IJ.

## scene reachable-klein
title: Un bersaglio raggiungibile

D parte sul segmento XY. Spostalo e confronta la sua posizione con la linea limite IJ. Per ritrovare il caso iniziale, usa il ripristino della figura.

## scene limit-klein
title: Sul limite

D sta esattamente su IJ. Per X e Y finiti, anche il segmento più vicino al limite resta dalla parte di V.

## section proof
title: Dalla somma alla parallela

Smascheriamo una frase fino in fondo. Supponi che in ogni triangolo gli angoli facciano 180°, senza usare il quinto postulato. Dimostriamo che, per un punto P fuori da una retta, passa **una sola** parallela.

### explain
Il piano è questo. Una parallela per P la sappiamo costruire. Dobbiamo mostrare che ogni altra retta per P, anche se è inclinata pochissimo rispetto a quella, finisce per incontrare la retta di partenza.

Per riuscirci segniamo sulla retta di partenza dei punti sempre più lontani, R, S, T. Visti da lì, P e Q stanno in un angolo sempre più piccolo. Anche questa dimostrazione viene da Legendre.

## step one-parallel
title: Una parallela c’è

Da P esterno alla retta r abbassa la perpendicolare PQ con la I.12. In P erigi PM perpendicolare a PQ con la I.11. Gli angoli interni dalla stessa parte di PQ sono MPQ, fra PM e PQ, e PQR, fra QP e QR. Sono retti, quindi per la I.28 PM e r sono parallele.

### explain
La costruzione dà l’esistenza. Ora bisogna vedere se un’altra retta per P può evitare r.

## step first-triangle
title: Un angolo di 45°

Scegli la semiretta di r che parte da Q dalla parte di M. Con la I.3 riporta su di essa PQ e chiama R il punto ottenuto. Ora QR = PQ, quindi per la I.5 gli angoli QRP e QPR sono uguali. Per l’ipotesi la somma degli angoli è 180°. Tolto il retto in Q, restano 90°, cioè 45° ciascuno.

### explain
Qui usiamo per la prima volta la premessa che la somma sia 180° in ogni triangolo.

## step half
title: La metà

Prosegui sulla stessa retta e segna S, con RS uguale a PR. Anche il triangolo PRS ha due lati uguali e due angoli uguali. Insieme quei due angoli fanno quanto l’angolo QRP, cioè 45°. L’angolo in S è la metà.

### explain
Perché proprio quanto QRP? In R ci sono due angoli, uno accanto all’altro, che per la I.13 fanno 180°: QRP e l’angolo del triangolo PRS. Ma anche i tre angoli del triangolo PRS fanno 180°. Togli da tutti e due l’angolo in comune: quello che resta è uguale.

## step again
title: E ancora la metà

Prolunga QS oltre S e riporta PS per ottenere ST = PS. Per la I.5 gli angoli alla base di PST sono uguali. Togli l’angolo PST sia dalla coppia piatta in S (I.13) sia dalla somma di 180° del triangolo (ipotesi). I due angoli uguali rimasti sommano l’angolo RSP. Ciascuno è la sua metà, 11,25°.

### explain
Prolungare la retta permette di ripetere la costruzione. Per garantire che bastino **finiti** passi, fissa δ > 0. Dopo k dimezzamenti da 45° l’angolo è 45°/2ᵏ. Per il [principio archimedeo](#/hilbert/continuity) scegli un intero k maggiore di 45°/δ. Poiché 2ᵏ ≥ k + 1, l’angolo è strettamente minore di δ. Se δ = 11,25°, la figura con T dà ancora parità: serve un altro passo.

## step meets
title: Ogni altra retta la incontra

PQ incontra r in Q. Per qualsiasi altra retta diversa da PM scegli il raggio che scende verso la base. Se scende dall’altro lato di PQ, costruisci la stessa fila da quel lato. La sua discesa rispetto alla direzione orizzontale è un angolo 0° < δ < 90°.

### explain
Scegli T dopo abbastanza passi perché l’angolo QTP sia strettamente minore di δ. Nel triangolo PQT, per l’ipotesi e l’angolo retto in Q, QPT = 90° − QTP. Il raggio scelto forma con PQ l’angolo QPW = 90° − δ, dunque QPW < QPT. Parte perciò strettamente fra PQ e PT.

Per il teorema della [semiretta interna](#/hilbert/entering), un raggio che parte da un vertice all’interno dell’angolo incontra il segmento del lato opposto. Chiama H l’incontro con QT. Nell’esempio 11,25° < 16°, quindi T basta. Ogni retta per P diversa da PM incontra r: resta una sola parallela.

### more
La retta del raggio separa Q da T, quindi per la separazione del piano incontra il segmento QT. L’incontro è sul raggio verso la base perché tutta r sta dalla parte di Q rispetto alla parallela PM. L’assioma di Pasch riguarda invece una retta che evita i vertici e incontra già un lato.

Nel disco manca l’uguaglianza usata per ricavare QPT dalla somma: guarda l’[angolo di parallelismo](#/hyperbolic-parallels/angle).

## section courtyard
title: Dove lo ritrovi

Un rilievo di un cortile dà quattro angoli di 90,00°. Che differenza fra l’angolo reale e quello retto può ancora stare entro la precisione dello strumento?

### explain
Nel modello sferico della Terra, con lati di circa 1.000 km l’angolo γ dell’esempio supera 90° di oltre un grado. Per un cortile di 100 metri per 60, lo scarto nel modello è di circa un centomilionesimo di grado.

Rifare il rilievo su scala più grande può rendere visibile uno scarto previsto e distinguere due previsioni entro la precisione del rilievo. Un numero finito di misure lascia aperta l’uguaglianza esatta, e il postulato riguarda tutte le configurazioni ammesse.

## question does-it-prove
proves: Sì, leggere 90,00° dimostra l’uguaglianza esatta
too-small: No, anche un rilievo più grande ha una risoluzione finita

Quattro letture di 90,00° dimostrano che vale il quinto postulato?

### answer
No. La misura può escludere uno scarto abbastanza grande da superare l’incertezza del rilievo. Ingrandire la figura può rendere lo scarto misurabile, ma l’uguaglianza esatta e l’enunciato generale si giustificano con un ragionamento sulle ipotesi.
