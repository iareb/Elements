<!--
Testo italiano della lezione sulle coordinate. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
-->

# Il piano con i numeri

## entry coordinates
title: Coordinate
search: coordinate; ascissa; ordinata; assi; origine; piano cartesiano; x e y

In un piano con due assi perpendicolari, scegli la stessa unità su entrambi e misura dall’origine. L’ascissa x misura lo spostamento orizzontale, l’ordinata y quello verticale. Sinistra e basso hanno segno negativo.

## entry quadrants
title: Quadranti
search: quadrante; quadranti; primo quadrante; segni delle coordinate

Le quattro parti in cui i due assi dividono il piano. Si contano in senso antiorario, partendo da quella dove x e y sono tutti e due positivi. Un punto su un asse non appartiene a un quadrante.

## entry distance-formula
title: Distanza con le coordinate
search: formula della distanza; distanza con Pitagora

Su assi perpendicolari con la stessa unità, la distanza è la radice non negativa della somma dei quadrati degli spostamenti orizzontale e verticale.

## section situation
title: Situazione

A battaglia navale «C 5» indica una colonna e una riga. Metti due punti diversi dentro la stessa casella. Come diresti all’altra persona quale dei due cercare?

### explain
Un riferimento al quadretto basta per ritrovare la casella. Per scegliere uno dei due punti servono anche le posizioni entro il quadretto. Il piano con gli assi dà due misure di posizione.

## section two-numbers
title: Due numeri per un punto

I due assi si incrociano perpendicolarmente in O, l’origine, dove entrambi segnano zero. Per questa griglia scegliamo la stessa unità sui due assi e contiamo positivo verso destra e verso l’alto.

### explain
Nella figura iniziale, segui la proiezione da P a H per leggere l’**ascissa** x. Segui quella da P a K per leggere l’**ordinata** y. Arrivi così a P (4; 2): quattro unità a destra e due in alto.

Trascina P verso la prossima linea verticale e fermati a metà. Leggi (4,5; 2), fra (4; 2) e (5; 2). La virgola indica i decimali, il punto e virgola separa le coordinate.

Porta P sull’asse orizzontale: y diventa 0 e K coincide con O. Poi prova O stesso, dove H e K coincidono entrambi con O e leggi (0; 0).

## section which-first
title: Quale viene prima

Quattro punti, e nessun nome di posto. Per trovarne uno servono i due numeri nell’ordine giusto: **prima x, poi y**.

## question five-two
Tocca il punto (5; 2).

### answer
È B: cinque passi a destra, poi due in alto. Il punto (2; 5) è A, che sta da tutt’altra parte. C e D rimangono fermi se scambi i numeri, perché ascissa e ordinata sono uguali.

## section signs
title: A sinistra e in basso

Dall’origine si può andare anche a sinistra, e anche in basso. I numeri per questi posti sono quelli **negativi**, con il meno davanti.

### explain
Il segno dice da che parte. Il numero senza segno dice di quanto. −3 vuol dire tre passi a sinistra, se è x; tre passi in basso, se è y.

Porta P in giro intorno a O, in senso antiorario, e guarda i segni.

In alto a destra sono (+, +). In alto a sinistra (−, +). In basso a sinistra (−, −). In basso a destra (+, −).

Queste quattro parti si chiamano **quadranti**, e si contano proprio in questo ordine: primo, secondo, terzo, quarto. Un punto su un asse non sta in nessun quadrante.

### more
Prova (3; 2), poi (−3; 2). Hai cambiato solo il segno di x, e il punto è finito dall’altra parte dell’asse verticale, come in uno [specchio](#/symmetries). Cambia solo il segno di y per rifletterlo nell’asse orizzontale. Poi prova x = 0: la riflessione nell’asse verticale lascia P fermo.

## question down-left
first: Solo il primo
second: Solo il secondo
both: Tutti e due
neither: Nessuno

Un punto sta a sinistra dell’origine e più in basso. Quali dei suoi due numeri sono negativi?

### answer
Tutti e due: x perché è a sinistra, y perché è in basso. Porta P da quelle parti e controlla.

## section difference
title: Da un punto all’altro

Per andare da A a B, prima vai in orizzontale fino ad H, poi in verticale. Di quanto? Lo dice una sottrazione: **dove arrivi meno da dove parti**.

### explain
Gli indici 1 e 2 indicano i punti: x₁ e y₁ sono i numeri di A, x₂ e y₂ quelli di B. In orizzontale fai x₂ − x₁, in verticale y₂ − y₁.

All’inizio A è (−2; −1) e B è (2; 2). In orizzontale: 2 − (−2) = 4. Togliere un numero negativo è come aggiungere: da −2 a 2 devi prima tornare a zero, e sono due passi, poi farne altri due.

Trascina B a sinistra di A. La differenza diventa **negativa**, e va bene così: vuol dire che sei andato verso sinistra. Il segno è il verso, il numero è quanto.

## question steps
A è in (−2; 1) e B in (3; 1), alla stessa altezza. Quanti passi ci sono da A a B?

### answer
Sono 5: due passi da −2 a 0 e altri tre da 0 a 3. Lo spostamento è +5 perché vai verso destra.

## question backwards

Adesso torni da B ad A. Quanto vale lo spostamento con il suo segno?

### answer
Vale −5, perché −2 − 3 = −5. Cammini ancora per 5 passi e ora vai verso sinistra.

## section distance
title: Quanto sono lontani

Con gli assi perpendicolari e la stessa unità sui due, la distanza AB è la radice non negativa della somma dei quadrati dei due spostamenti:

**AB = √((x₂ − x₁)² + (y₂ − y₁)²)**

### explain
H prende l’ascissa di B e l’ordinata di A. AH vale |x₂ − x₁| e HB vale |y₂ − y₁|. Se entrambi sono diversi da zero, formano un angolo retto e il [teorema di Pitagora](#/i47/statement) dà il quadrato della distanza. Tornando da B ad A, i due spostamenti cambiano segno e i quadrati restano uguali.

Se A e B sono allineati lungo un asse, resta un solo spostamento e la distanza è il suo valore assoluto. Se coincidono, entrambi gli spostamenti sono zero e la distanza è zero. In quel caso il disegno conserva l’ultima posizione valida.

### more
La stessa unità sui due assi conta. Con un passo orizzontale di 2 m e uno verticale di 1 m, tre passi orizzontali e quattro verticali sono 6 m e 4 m. La distanza è √52 m. Il risultato di 5 m sarebbe quello dei passi contati come se fossero tutti da 1 m.

In [Che cos’è uno spazio](#/space/plane) questa regola definisce la distanza euclidea. Il [teorema del coseno](#/cosines/with-numbers) generalizza Pitagora quando l’angolo del triangolo non è retto.

## question five
A è in (−1; −1) e B in (3; 2). Quanto è lungo AB?

### answer
È 5. In orizzontale cambia 3 − (−1) = 4, in verticale 2 − (−1) = 3. La somma è 16 + 9 = 25 unità quadrate, quindi la distanza è 5 unità. Mettili nella figura e controlla.

## section a-rule
title: Una regola che disegna

Trascina P e cerca il bordo del cerchio. È la **circonferenza**: l’insieme dei punti a distanza 5 da O.

### explain
O è (0; 0). A distanza 5 si ha x² + y² = 25. Viceversa, se x² + y² = 25, la distanza è la radice non negativa di 25, cioè 5. Dentro il cerchio il conto dà meno di 25: in O, per esempio, dà zero. Fuori dà più di 25.

### more
Quanti punti della circonferenza hanno coordinate intere? Per x da 0 a 5, i valori rimasti per y² sono 25, 24, 21, 16, 9 e 0. Solo 25, 16, 9 e 0 sono quadrati perfetti. Riflettendo sugli assi ottieni quattro punti sugli assi, da (0; 5) e (5; 0), e otto fuori dagli assi, da (3; 4) e (4; 3). In tutto sono dodici.

## question on-the-circle
four-four: (4; 4)
three-four: (3; 4)
five-one: (5; 1)

Quale di questi punti sta sulla circonferenza del cerchio con il centro in O e il raggio 5?

### answer
È (3; 4), perché 9 + 16 = 25. Per (4; 4) il conto fa 32, e per (5; 1) fa 26: sono tutti e due fuori, il secondo di poco.

## section rectangles
title: Che cosa c’è sotto

Sulla griglia euclidea prova due percorsi da O a (−3; 2). Vai prima a sinistra e poi in alto, oppure prima in alto e poi a sinistra.

### explain
Traccia per (−3; 2) le parallele agli assi. Con gli assi formano un rettangolo. I lati opposti hanno la stessa lunghezza, quindi i due percorsi usano gli stessi spostamenti in ordine diverso. Se uno spostamento è zero, i due percorsi coincidono.

La [griglia rettangolare euclidea](#/fifth-postulate/rectangle) e la sua metrica dipendono dal quinto postulato. Anche in altri spazi si possono usare coppie, come la latitudine e la longitudine sulla Terra. Per misurare le distanze occorre la regola di quello spazio.

## section descartes
title: Una figura, un’equazione

Con le coordinate puoi descrivere la circonferenza usando la condizione x² + y² = 25. Ogni coppia che soddisfa la condizione mette un punto sul bordo.

### explain
Gli assi sono il riferimento scelto prima di descrivere la figura. Se sposti l’origine, gli stessi punti avranno coordinate diverse e cambierà anche l’equazione.

## section ticket
title: Il biglietto

Sul biglietto del teatro c’è scritto: fila 5, posto 8. La fila viene per prima. Con questi due numeri, in mezzo a centinaia di poltrone ne trovi una sola.

## question swapped
same: Sì, i numeri sono gli stessi
another: No, è un’altra poltrona

Nello stesso teatro un amico ha il biglietto con fila 8, posto 5. È la tua poltrona?

### answer
No: gli stessi due numeri, in un altro ordine, sono un altro posto. Sul biglietto lo dicono le parole «fila» e «posto». Sulla nostra griglia l’ordine è prima x, poi y. E «C 5» da solo distingue una casella: per indicare un punto al suo interno puoi usare anche mezze unità.
