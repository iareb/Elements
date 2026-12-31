<!--
Testo italiano della lezione sui due tipi di parallele. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
r è la retta per A e B, P il punto fuori; Q ed F sono i piedi delle perpendicolari da P e da E; θ è l'angolo di parallelismo.
-->

# Due tipi di parallele

## entry asymptotic
title: Parallele asintotiche e ultraparallele
search: parallele asintotiche; asintotica; ultraparallela; ultraparallele; parallele iperboliche; rette parallele; piano iperbolico

Nel piano iperbolico due rette che non si incontrano sono **asintotiche** se hanno in comune un punto all’infinito, **ultraparallele** se non hanno in comune nemmeno quello.

## entry angle-of-parallelism
title: Angolo di parallelismo
search: angolo di parallelismo; parallelismo; Lobačevskij; parallela asintotica

L’angolo fra la perpendicolare condotta da un punto a una retta e una delle due parallele asintotiche per quel punto. Nel piano iperbolico è sempre minore di 90°, e dipende solo dalla distanza del punto dalla retta.

## entry equidistant
title: Curva equidistante
search: equidistante; curva equidistante; ipercicli; iperciclo; stessa distanza da una retta

Il luogo dei punti, da un solo lato di una retta, a una distanza positiva fissata. A distanza zero si ottiene la retta stessa.

## given posts
title: i tre pali

Su una retta, G sta strettamente fra H e M. I segmenti KH, NG e LM sono perpendicolari alla retta, sullo stesso lato, e hanno la stessa lunghezza positiva.

## assumption angle-sum
title: la somma degli angoli

Nel piano iperbolico gli angoli di un triangolo fanno insieme meno di 180°.

## section situation
title: Situazione

Immagina una parete senza fine e una torcia in P. Punta la torcia dalla parte opposta alla parete. Il raggio manca la parete. Che cosa succede se giri la torcia di mezzo giro?

### explain
Una semiretta ha un verso. Per decidere se la retta completa incontra la parete, bisogna guardare anche il verso opposto.

## section try-it
title: Provalo

La retta per P e D continua nei due versi. Il tratto PD indica verso dove punta la torcia. Cerca X per sapere se la retta completa attraversa AB.

### explain
In «Raggio opposto», PD punta lontano da AB ma X esiste. In «Un estremo comune» l’incontro è solo al bordo. In «Nessun estremo comune» le due rette sono disgiunte anche senza condividere estremi. Quando X sparisce, controlla il bordo prima di decidere quale caso hai ottenuto.

## question how-many-directions
none: Nessuna: si incontrano sempre
one: Una sola, come sul foglio
many: Tante, una accanto all’altra

Per P, quante rette complete passano senza incontrare AB nel piano? Conta come una sola i due versi della stessa retta.

### answer
Infinite. Le rette che puntano esattamente agli estremi ideali di AB danno i due limiti. L’intervallo di rette disgiunte fra questi limiti contiene infinite scelte.

## section two-kinds
title: Due tipi di parallele

Fra le rette per P che incontrano quella per A e B e quelle che non la incontrano, ci sono due rette di confine. Si chiamano **asintotiche**: raggiungono la retta solo all’infinito, una in I e una in J. Per ogni punto fuori da una retta ne passano esattamente due.

Tutte le altre che non la incontrano si chiamano **ultraparallele**. Una è tratteggiata.

### explain
Per P c’è una sola retta verso I e una sola verso J. Ciascuna condivide con AB un estremo. Una retta che condividesse entrambi gli estremi sarebbe AB stessa. L’intervallo di rette disgiunte fra le due direzioni limite contiene la perpendicolare a PQ in P, tratteggiata.

Le ultraparallele stanno più larghe, dentro il ventaglio. Per riconoscerle c’è un segno sicuro: hanno con l’altra retta una **perpendicolare comune**, cioè un segmento che le taglia tutte e due ad angolo retto. Fra due asintotiche un segmento così non esiste.

Attenzione al disegno: sulla mappa due asintotiche sembrano toccarsi. È l’effetto del bordo, dove distanze enormi diventano invisibili.

### more
*Storia documentata.* Gerolamo Saccheri aveva già trovato le due rette di confine nel 1733. Supponeva falso il quinto postulato, sperando in una contraddizione. Dimostrò che allora due rette hanno una perpendicolare comune, oppure si incontrano, oppure si avvicinano sempre di più.

In molti libri «parallele», senza altro, vuol dire solo le asintotiche. Qui chiamiamo parallele tutte le rette che non si incontrano, come Euclide.

## section how-far
title: Quanto sono lontane

Sposta K sulla seconda retta. H è il piede della perpendicolare che da K raggiunge la prima. Confronta KH con la distanza di riferimento PQ e prova a passare oltre P.

### explain
Per le ultraparallele PQ è la perpendicolare comune, quindi realizza la distanza minima positiva fra le due rette. Per le asintotiche PQ è solo un riferimento. Verso l’estremo comune KH può diventare arbitrariamente piccolo, restando positivo.

### more
A piccole distanze, avanzare di una unità iperbolica verso l’estremo condiviso riduce la distanza approssimativamente del fattore 1/e. L’approssimazione vale vicino all’estremo.

## question keep-distance
always: Sì, come i binari
one-kind: Solo quelle di un tipo
never: No, mai

Due parallele del piano iperbolico possono restare sempre alla stessa distanza?

### answer
No, mai. Trascina K e guarda KH: cambia di continuo, in tutti e due i casi. Con i pulsanti passi da una coppia all’altra.

## scene ultra
title: Ultraparallele

PQ è la perpendicolare comune. Porta K a sinistra e a destra di P.

## scene limit
title: Asintotiche

Le due rette arrivano allo stesso punto del bordo. Porta K verso destra, poi verso sinistra.

## section angle
title: L’angolo di parallelismo

Da P guarda verso il piede Q, poi gira verso l’estremo ideale I di AB. L’angolo θ è QPI. Dal lato opposto, QPJ ha la stessa apertura perché lo specchio PQ scambia I e J.

### explain
Sposta P a distanze diverse dalla retta. In Q la direzione lungo AB è quella verso I, indipendentemente da dove cade il piede. L’angolo PQI rimane retto anche se Q coincide con B. [Rivedi gli estremi ideali](#/hyperbolic-plane/name).

### more
Con curvatura −1 e distanza d = PQ, tan(θ/2) = e^(−d). Inversamente d = −ln(tan(θ/2)). La distanza è espressa nell’unità del modello.

## question move-away
grows: Diventa più grande
same: Resta uguale
shrinks: Diventa più piccolo

Se allontani P dalla retta, che cosa fa θ?

### answer
Diventa più piccolo. Trascina P e guarda θ e PQ. Da lontano, basta girare di poco la torcia per non vedere più il muro. Se P si avvicina alla retta, θ torna verso 90°.

## section same-distance
title: Alla stessa distanza

Fissa una distanza positiva e un lato della retta AB. La curva per P ed E raccoglie i punti a quella distanza. A distanza zero coinciderebbe con AB.

### explain
PQ ed EF sono uguali. Prova anche W, punto medio del segmento geodetico PE. Il suo piede è V. Confronta WV con PQ prima di aprire la spiegazione.

## question is-it-straight
straight: Sì, una retta
curved: No, una curva

Questi punti formano una retta?

### answer
No, una curva: si chiama **equidistante**. PQ ed EF sono lunghi uguali. Fra P ed E la retta vera è quella tratteggiata, e passa più vicina a quella per A e B. Trascina E lungo la curva: la distanza non cambia mai.

## section proof
title: Perché non è una retta

Pianta tre pali uguali, perpendicolari a una retta: KH, NG e LM. Se le tre cime fossero in fila, in N ci sarebbe un angolo di 180°. Mostriamo che ne ha meno.

### explain
Il piano è questo. Prima guardiamo solo due pali vicini, e scopriamo che i due angoli in alto sono uguali e acuti. Con gli altri due è lo stesso. Nella cima di mezzo si toccano due angoli acuti, e due angoli acuti non arrivano mai a 180°.

## step quadrilaterals
title: Due quadrilateri

I piedi sono nell’ordine H, G, M. I tre pali uguali sono perpendicolari alla base, tutti dallo stesso lato. Unisci K a N e N a L per il postulato I.

## step diagonals
title: Le diagonali sono uguali

Confronta KHG e NGH. Abbina K a N, H a G e G a H. I pali sono uguali, HG è comune e gli angoli compresi sono retti. Per I.4, KG = NH.

## step top-angles
title: Gli angoli in alto sono uguali

Confronta HKN e GNK. I pali sono uguali, KG = NH e KN è comune. La I.8 dà angoli uguali in K e N in questo quadrilatero.

## step acute
title: E sono acuti

La diagonale KG divide il quadrilatero convesso in due triangoli. Ciascuno ha somma minore di 180°. Ricomponi gli angoli e sottrai i due retti in basso. I due angoli uguali in alto sommano meno di 180°, quindi sono acuti.

## step bend
title: In N la linea piega

Ripeti il conto da G a M: anche GNL è acuto. La perpendicolare NG separa H da M. I pali esterni restano dai rispettivi lati perché per I.27 non incontrano NG.

### explain
K e L sono quindi da parti opposte di NG. Se K, N e L fossero allineati, N starebbe fra K e L e la I.13 renderebbe KNG + GNL uguale a 180°. Sono entrambi acuti, perciò la somma è minore. Sposta H: i due angoli in N possono misurare valori diversi.

## section proclus
title: Il tentativo di Proclo

Il ragionamento discusso da Proclo assume che la distanza fra due parallele sia limitata lungo l’intera retta. Una distanza che tende a zero in un verso non fornisce quel limite in entrambi i versi.

### explain
Una dimostrazione che usa una premessa in più stabilisce la conclusione sotto quella premessa. Per provare un’equivalenza serve anche la direzione inversa.

### more
Nella nota di Heath compare anche il tentativo di Clavio: partire dai punti a distanza costante da una retta e trattarli come un’altra retta. Il caso delle rotaie riprende quella domanda. Confronta [l’ipotesi di Wallis](#/euclid-in-the-hyperbolic-plane/wallis) sulle copie in scala.

## section rails
title: Dove lo ritrovi

Fissa una rotaia dritta. Da essa partono traverse tutte della stessa lunghezza positiva, perpendicolari e rivolte dallo stesso lato. Gli altri estremi segnano la seconda rotaia.

## question two-rails
both: Sì, tutti e due
one: Al massimo uno
neither: Nessuno dei due, mai

In un mondo iperbolico i binari potrebbero essere tutti e due dritti, e sempre alla stessa distanza?

### answer
Al massimo uno. Se il primo è una retta, il secondo segue l’equidistante, che è una curva. Che i nostri binari siano dritti tutti e due è un modo di dire il quinto postulato.
