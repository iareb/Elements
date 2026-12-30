<!--
Testo italiano della lezione su VI.4. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
-->

# Angoli uguali, lati in proporzione

## entry equal-angles
title: Angoli uguali, lati in proporzione
search: VI.4; triangoli simili; similitudine; criterio di similitudine; proporzionale

Se due triangoli hanno gli stessi angoli, i lati dell’uno si ottengono da quelli dell’altro moltiplicandoli tutti per uno stesso numero. Quindi sono simili.

## entry sides-in-proportion
title: Lati in proporzione, angoli uguali
search: VI.5; triangoli simili; similitudine; criterio di similitudine; proporzionale

Se i tre lati di un triangolo si ottengono da quelli di un altro moltiplicandoli tutti per uno stesso numero, i due triangoli hanno gli stessi angoli.

## entry altitude-of-a-right-triangle
title: L’altezza di un triangolo rettangolo
search: VI.8; altezza; ipotenusa; media proporzionale; teorema di Euclide

L’altezza che parte dall’angolo retto divide un triangolo rettangolo in due triangoli simili a lui, e simili fra loro.

## given same-angles
title: gli angoli sono uguali

I triangoli ABC e DEF hanno gli stessi angoli: quello in A è uguale a quello in D, quello in B a quello in E, quello in C a quello in F. Non assumiamo alcun confronto fra le lunghezze.

## given same-ratios
title: i lati sono in proporzione

AB sta a BC come DE sta a EF, e lo stesso vale per le altre coppie di lati.

## given right-angle
title: l’angolo in A è retto

Il triangolo ABC è rettangolo in A, e AD è perpendicolare a BC.

## section situation
title: Situazione

Vuoi sapere quanto è alto un albero, ma non ci puoi salire. Hai un bastone lungo un metro, un metro da sarta e una giornata di sole.

### explain
L’albero non si può misurare, la sua ombra sì. Anche il bastone, piantato dritto, ha un’ombra. Che cosa hanno in comune un albero e un bastone alla stessa ora?

## section shadow
title: Due ombre

L’albero TU ha l’ombra TP. Il bastone SV, alto 1 metro, ha l’ombra SW. Misura le ombre alla stessa ora, con albero e bastone verticali sullo stesso piano orizzontale. Trascina P per cambiare l’ora simulata.

### explain
Il sole è così lontano che i suoi raggi arrivano praticamente paralleli. Quindi, per la I.29, fanno lo stesso angolo con il terreno. Sono i due angoli colorati.

Anche gli angoli ai piedi sono uguali, perché albero e bastone stanno dritti. Per la I.32 coincidono anche i due angoli rimanenti.

## question tree

L’ombra dell’albero è lunga {TP} metri, quella del bastone {SW}. Quanti metri è alto l’albero?

### answer
È alto {TU} metri. Basta contare quante volte l’ombra del bastone sta in quella dell’albero: {TP} diviso {SW}. L’albero è alto altrettante volte il bastone, che è lungo 1 metro.

Le misure sono arrotondate, perciò la tua risposta può differire un po’. Cambia ora: le ombre si allungano e si accorciano, ma l’albero resta alto uguale.

Abbiamo dato per buona una cosa: che con gli stessi angoli i lati crescano tutti insieme. È il teorema di questa lezione.

## section statement
title: Se gli angoli sono uguali

Se due triangoli hanno **gli stessi angoli**, i loro lati sono **in proporzione**: quelli dell’uno si ottengono da quelli dell’altro moltiplicandoli tutti per lo stesso numero.

### explain
Abbina A a D, B a E e C a F. I lati che si corrispondono stanno di fronte agli angoli uguali. BC sta di fronte all’angolo in A, EF sta di fronte a quello in D: quindi BC corrisponde a EF. Non importa se uno dei due triangoli è girato.

Trascina A, B o C. Gli angoli cambiano, e quelli del triangolo DEF cambiano con loro. Il numero accanto ai lati resta lo stesso per tutti e tre.

Per avere [la stessa forma](#/similarity/similar) servono due cose: angoli uguali e lati in proporzione. Nei triangoli la prima basta, e la seconda viene da sé. Negli altri poligoni no: un quadrato e un rettangolo non quadrato hanno gli stessi angoli, ma non la stessa forma.

### more
**Bastano due angoli.** In un triangolo i tre angoli fanno 180°. Se due sono uguali a due, lo è anche il terzo. Per questo con le ombre è bastato guardarne due. Il fattore 1 include anche i triangoli congruenti.

## section proof
title: Perché

Confronta prima soltanto AB e DE. Costruisci una parallela da una lunghezza nota e ricava il secondo lato dalla congruenza. La [VI.2](#/vi2/statement) mette poi in rapporto i lati interi e i pezzi.

### explain
Negli *Elementi* i triangoli sono collocati accanto l’uno all’altro. Qui usiamo una ricostruzione con due collocazioni, prima in A e poi in B. La figura mostra il caso AB > DE.

## step on-top
title: Il primo taglio

Con AB > DE, segna AG = DE (I.3) e traccia da G la parallela a BC (I.31).

### explain
Se AB = DE, la I.26 dà congruenza dai due angoli e dal lato compreso. Se AB < DE, scambia i ruoli. Nel caso illustrato G è interno ad AB.

La retta passa per un punto interno di AB senza passare per alcun vertice. Non può incontrare BC, che le è parallela, e incontra AB una volta sola. Per l’assioma del passaggio di una retta attraverso un triangolo incontra AC in un punto interno H.

### acts
- I triangoli hanno angoli corrispondenti uguali.
- Segna il lato AG.
- La parallela da G incontra AC in H.

## step parallel
title: Perché il triangolo combacia

GH è parallela a BC per costruzione. Per la I.29, AGH = ABC come angoli, e ABC = DEF per ipotesi. L’angolo in A corrisponde a D e il lato compreso AG è uguale a DE. Per la I.26, AGH e DEF sono congruenti.

### explain
Così otteniamo AH = DF e GH = EF. Per trovare H abbiamo usato solo il confronto fra AB e DE.

## step two-sides
title: Due lati in proporzione

La VI.2 dà AG : GB = AH : HC. Inverti entrambi i rapporti, poi applica V.18. Ottieni AB : AG = AC : AH, quindi AB : DE = AC : DF.

### explain
Invertire entrambi conserva l’uguaglianza: nella definizione V.5 scambi i moltiplicatori e leggi i confronti nello stesso ordine invertito. Da GB : AG = HC : AH, V.18 somma a ogni numeratore il suo denominatore. Il riferimento resta AG da una parte e AH dall’altra.

Prova con pezzi vicini ad A lunghi 2 e 6 e pezzi lontani lunghi 1 e 3. Quali lunghezze metti al denominatore quando passi ai lati interi?

### more
Con AG e AH come riferimenti, passi da 1 : 2 a 3 : 2 e da 3 : 6 a 9 : 6. Il fattore intero : vicino è 3/2 in entrambi i casi.

## step third-side
title: Anche il terzo

Segna BM = DE. La parallela ad AC per M incontra BC in N. Per la I.26, BN = EF.

### explain
Abbina B a E, M a D e N a F. Il taglio è interno per lo stesso argomento del primo caso. Gli angoli MBN e DEF sono uguali per il dato, BMN ed EDF per la parallela e il dato. BM = DE è il lato compreso.

La VI.2 dà BM : MA = BN : NC. Inverti e componi con V.18: AB : BM = BC : BN. Sostituisci BM e BN con DE ed EF. La V.11 lega i due confronti attraverso AB : DE. Così **AB : DE = AC : DF = BC : EF**.

### acts
- Riparti dal triangolo DEF.
- Abbina E a B, D a M e F a N.
- Usa la parallela per confrontare BC con BN e quindi con EF.

## section converse
title: E al contrario

Ora sappiamo che i lati di DEF sono in proporzione con quelli di ABC. Vogliamo sapere se gli angoli sono uguali.

### explain
Il trucco di Euclide è costruire un terzo triangolo, che gli angoli giusti li ha di sicuro. Poi si scopre che è uguale a DEF.

Con i quadrilateri non funzionerebbe. Un quadrato e un rombo non quadrato hanno i lati in proporzione, ma non gli stessi angoli. Il triangolo è l’unico che, fissati i lati, non si può più schiacciare.

## step copy-angles
title: Copia due angoli

Copia B in E e C in F, dal lato opposto a D. Il quinto postulato dà l’incontro in G.

### explain
La I.23 permette di riportare ciascun angolo. Nel triangolo ABC resta anche l’angolo in A, positivo. Per questo la somma dei due angoli riportati è minore di due retti. Dopo aver ottenuto G, I.32 dà anche l’uguaglianza con l’angolo in A. La figura illustra il risultato con il triangolo riflesso.

### acts
- ABC e DEF hanno i lati in proporzione.
- GEF ha gli angoli di ABC e sta dal lato opposto a D.

## step same-sides
title: I lati sono gli stessi

GEF ha gli angoli di ABC. Per la VI.4 GE sta a EF come AB sta a BC. Ma anche DE sta a EF come AB sta a BC: è l’ipotesi. Quindi GE e DE hanno lo stesso rapporto con EF, e sono uguali. Per l’altra coppia, GF : EF = AC : BC per VI.4 e DF : EF = AC : BC per ipotesi. Quindi GF = DF per V.9.

### explain
Servono due fatti del Libro V. Due rapporti uguali a un terzo sono uguali fra loro (V.11). Due lunghezze che hanno lo stesso rapporto con una terza sono uguali (V.9).

## step so-equal
title: Angoli uguali

DE = GE, DF = GF, EF è comune. Per la I.8, DEF e GEF sono congruenti.

### explain
Poiché GEF ha gli angoli di ABC per costruzione, li ha anche DEF. G è l’immagine di D allo specchio, con EF come specchio. La figura mostra la riflessione che la congruenza permette di riconoscere.

### acts
- DEF e GEF hanno tre coppie di lati uguali.
- Quindi hanno anche gli angoli uguali: sono quelli di ABC.

## section altitude
title: Tre triangoli in uno

Prendi un triangolo rettangolo e traccia l’altezza che parte dall’angolo retto. Lo divide in due triangoli. Tutti e tre, i due piccoli e quello intero, hanno **la stessa forma**. È la VI.8.

### explain
Puoi provare con un foglio rettangolare. Taglialo lungo la diagonale, prendi una delle due metà e tagliala lungo l’altezza. I due pezzi, girati e ribaltati, si mettono in fila con l’altra metà: tre triangoli della stessa forma. Se parti da un foglio quadrato, i due piccoli sono anche congruenti.

Trascina A: si muove in modo che l’angolo resti retto.

## step one-angle-each
title: Un angolo in comune

Angoli retti in D, angoli B e C in comune. Per la I.32, BAD = ACB e DAC = ABC.

### explain
D è interno a BC. B e C sono acuti per la I.32. Se il piede coincidesse con uno dei due, lì ci sarebbe un altro angolo retto. Se cadesse oltre, l’angolo in quell’estremo sarebbe supplementare a un angolo acuto di un triangolo rettangolo (I.13), quindi ottuso.

### acts
- ABC è retto in A.
- ABD ha B in comune e un angolo retto in D.
- ADC ha C in comune e un angolo retto in D.
- I terzi angoli corrispondono per la I.32.

## step three-alike
title: La stessa forma

Leggi i vertici in ordine corrispondente: ABC, DBA, DAC. Per VI.4 i lati corrispondenti hanno lo stesso rapporto. Nel triangolo ABC il lato lungo è BC, in ABD è AB: quindi **BC sta ad AB come AB sta a BD**.

### explain
AB c’è due volte, perché fa due mestieri. Nel triangolo ABC è uno dei lati corti, in ABD è il lato lungo.

Dall’altra parte succede lo stesso: BC sta ad AC come AC sta a DC. E fra i due piccoli: BD sta ad AD come AD sta a DC.

### more
Un segmento come AD, che sta fra due altri in questo modo, si chiama **medio proporzionale**. Euclide lo osserva in coda alla VI.8. La VI.17 trasforma BD : AD = AD : DC in AD² = BD × DC. Il quadrato su AD ha quindi l’area del rettangolo di lati BD e DC.

## section pythagoras-again
title: Pitagora, un’altra volta

Dai tre triangoli esce in due passi il [teorema di Pitagora](#/i47).

### explain
Nel Libro I Euclide non poteva fare così: i rapporti arrivano solo nel Libro V. Per questo la sua prima dimostrazione usa le aree, ed è più lunga.

## step square-on-ab
title: Un quadrato e un rettangolo

Per la VI.8, BC : AB = AB : BD. Per la VI.17, AB² = BC × BD.

### explain
Con i numeri: se BC è 5, AB è 3 e BD è 1,8, allora 3 × 3 fa 9, e anche 5 × 1,8 fa 9.

Cerca la fetta di larghezza BD e altezza BC nel quadrato su BC, anche se il triangolo cambia lato. È una fetta del quadrato su BC. È la stessa figura di [Pitagora](#/i47/proof/left-side), ma questa volta la fetta viene dai rapporti.

### acts
- I segmenti BC, AB e BD, e il quadrato su AB.
- Il quadrato su AB è uguale alla fetta larga BD del quadrato su BC.

## step both-squares
title: La somma

Per VI.17, AC² = BC × DC. Le due fette del quadrato su BC danno AB² + AC² = BC².

### explain
Le fette si accostano lungo la divisione passante per D. BD + DC = BC, quindi non ci sono buchi o sovrapposizioni. La seconda nozione comune permette di sommare le due uguaglianze di area.

La strada è breve perché il lavoro è già stato fatto prima, nella VI.2 e nella VI.4.

### acts
- Il quadrato su AB è uguale alla prima fetta.
- Il quadrato su AC è uguale alla seconda: insieme fanno tutto il quadrato su BC.

## section elsewhere
title: Dove non funziona

Nel piano iperbolico e sulla sfera, per triangoli non degeneri con i lati tracciati sugli archi più brevi nel caso sferico, angoli corrispondenti uguali danno triangoli congruenti. La proporzione vale con fattore 1. Quello che manca è la libertà di ingrandire mantenendo gli angoli.

### explain
Nel piano iperbolico lo hai visto quando hai cercato [un modellino](#/hyperbolic-triangles/no-models): se allunghi i lati, gli angoli si stringono.

In quale punto si ferma la dimostrazione? La I.29 trasferisce gli angoli lungo le parallele euclidee. La VI.2 passa anche dalla I.37, che conserva l’area fra due parallele. Entrambi i passaggi dipendono dal quinto postulato.

### more
Si può anche girare il ragionamento. Nel Seicento John Wallis partì dall’idea che di ogni triangolo ce ne sia uno simile, grande quanto si vuole, e ne ricavò il quinto postulato. [Le due cose si equivalgono](#/euclid-in-the-hyperbolic-plane/wallis): poter fare modelli in scala è una proprietà del nostro spazio, non della geometria in generale.

## section pyramid
title: L’ombra della piramide

*Tradizione.* Una versione tramandata da Diogene Laerzio racconta che Talete aspettò il momento in cui l’ombra di una persona è lunga quanto la sua altezza.

### explain
Su terreno orizzontale, in quel momento, misura l’ombra dell’apice dal punto del terreno che gli sta sotto. Per una piramide centrata su una base quadrata, quel punto è il centro del quadrato.

Con un lato di 10 m, una direzione perpendicolare al lato esce dalla base dopo 5 m. Una direzione verso un vertice esce dopo 5√2 m, per Pitagora. È questa distanza nascosta, lungo la direzione dell’ombra, che devi aggiungere alla parte visibile.

## section tower
title: Una torre

Il metodo funziona con qualunque cosa stia dritta su un terreno piano: un lampione, un palazzo, una torre.

### explain
Bisogna misurare le due ombre alla stessa ora, perché il sole si sposta. E il terreno deve essere in piano: in salita l’ombra si accorcia, in discesa si allunga.

Con una lampada vicina il metodo non funziona, perché i suoi raggi non sono paralleli. Che cosa fanno allora le ombre lo vedi [qui](#/shadows).

Senza sole si può fare lo stesso, con un solo triangolo: basta [misurare un angolo](#/right-triangle/situation).

## question tower-height

Sullo stesso terreno orizzontale, un paletto verticale alto 2 metri fa un’ombra di 3 metri. Alla stessa ora una torre verticale fa un’ombra di 36 metri, misurata dal centro della base. Quanti metri è alta la torre?

### answer
24 metri. L’ombra della torre è 12 volte quella del paletto, quindi la torre è alta 12 volte 2 metri.
