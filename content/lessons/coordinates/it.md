<!--
Testo italiano della lezione sulle coordinate. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
-->

# Il piano con i numeri

## entry coordinates
title: Coordinate
search: coordinate; ascissa; ordinata; assi; origine; piano cartesiano; x e y

I due numeri che dicono dov’è un punto: il primo, x, quanto è a destra dell’origine; il secondo, y, quanto è in alto. Verso sinistra e verso il basso sono negativi.

## entry quadrants
title: Quadranti
search: quadrante; quadranti; primo quadrante; segni delle coordinate

Le quattro parti in cui i due assi dividono il piano. Si contano in senso antiorario, partendo da quella dove x e y sono tutti e due positivi.

## section situation
title: Situazione

A battaglia navale dici «C 5» e l’altro sa dove guardare: una lettera per la colonna, un numero per la riga.

Basta così poco per ritrovare un quadretto su tutto il foglio.

### explain
«C 5» però indica un quadretto intero, non un punto. Se la nave fosse un puntino dentro il quadretto, non sapresti dove.

In questa lezione facciamo la stessa cosa con i punti. Ne viene fuori uno strumento forte: le figure si potranno anche **calcolare**, e non solo disegnare.

## section two-numbers
title: Due numeri per un punto

Le due linee con i numeri si chiamano **assi**. Si incrociano in O, l’**origine**. Per arrivare in P parti da O, vai a destra e poi in alto.

Trascina P e guarda i due numeri sotto la figura.

### explain
Il primo numero si chiama **x** e lo leggi in H, sull’asse orizzontale. Il secondo si chiama **y** e lo leggi in K, sull’asse verticale. Insieme sono le **coordinate** di P, e si scrivono fra parentesi: (4, 2).

I numeri degli assi segnano le **linee**, non i quadretti. È la differenza con la battaglia navale. Così ogni punto ha il suo posto, anche quelli in mezzo ai quadretti: (4,5; 2) sta a metà fra (4, 2) e (5, 2). Quando un numero ha già la sua virgola, fra i due si mette il punto e virgola.

Porta P sull’asse orizzontale: y diventa 0, perché non sei salito affatto. E O che coordinate ha? Non ti sei mosso: (0, 0).

## section which-first
title: Quale viene prima

Quattro punti, e nessun nome di posto. Per trovarne uno servono i due numeri nell’ordine giusto: **prima x, poi y**.

## question five-two
Tocca il punto (5, 2).

### answer
È B: cinque passi a destra, poi due in alto. Il punto (2, 5) è A, che sta da tutt’altra parte. Scambiare i due numeri è l’errore più facile.

## section signs
title: A sinistra e in basso

Dall’origine si può andare anche a sinistra, e anche in basso. I numeri per questi posti sono quelli **negativi**, con il meno davanti.

### explain
Il segno dice da che parte. Il numero senza segno dice di quanto. −3 vuol dire tre passi a sinistra, se è x; tre passi in basso, se è y.

Porta P in giro intorno a O, in senso antiorario, e guarda i segni.

In alto a destra sono (+, +). In alto a sinistra (−, +). In basso a sinistra (−, −). In basso a destra (+, −).

Queste quattro parti si chiamano **quadranti**, e si contano proprio in questo ordine: primo, secondo, terzo, quarto. Un punto su un asse non sta in nessun quadrante.

### more
Prova a portare P in (3, 2) e poi in (−3, 2). Hai cambiato solo il segno di x, e il punto è finito dall’altra parte dell’asse verticale, come in uno [specchio](#/symmetries). Cambiare il segno di y lo riflette nell’asse orizzontale.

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
Chiamiamo x₁ e y₁ i numeri di A, x₂ e y₂ quelli di B. In orizzontale fai x₂ − x₁, in verticale y₂ − y₁.

All’inizio A è (−2, −1) e B è (2, 2). In orizzontale: 2 − (−2) = 4. Togliere un numero negativo è come aggiungere: da −2 a 2 devi prima tornare a zero, e sono due passi, poi farne altri due.

Trascina B a sinistra di A. La differenza diventa **negativa**, e va bene così: vuol dire che sei andato verso sinistra. Il segno è il verso, il numero è quanto.

## question steps
A è in (−2, 1) e B in (3, 1), alla stessa altezza. Quanti passi ci sono da A a B?

### answer
Sono 5, perché 3 − (−2) = 3 + 2. Se hai risposto 1 hai fatto 3 − 2: ma A sta dall’altra parte dello zero.

## section distance
title: Quanto sono lontani

A, H e B fanno un triangolo con l’angolo retto in H. Di due lati conosciamo già la lunghezza. Il terzo, AB, lo dà il [teorema di Pitagora](#/i47/statement).

### explain
AH è lungo quanto cambia x, senza badare al segno: è quello che dicono le due barre. HB è lungo quanto cambia y. Quindi

AB² = (x₂ − x₁)² + (y₂ − y₁)²

e AB è la radice quadrata di questa somma.

Trascina A e B dove vuoi, anche uno a sinistra dell’altro. Le differenze cambiano segno, i quadrati no: (−4)² e 4² fanno tutti e due 16. Per questo non importa da quale punto cominci.

Se A e B stanno sulla stessa riga o sulla stessa colonna, il triangolo si schiaccia e uno dei due quadrati è 0. La regola vale lo stesso.

### more
In «Che cos’è uno spazio» questa regola è la [definizione del piano euclideo](#/space/plane): lì si parte dalle coppie di numeri. Qui siamo partiti dalla figura, e la regola l’ha data Pitagora.

Con questa regola si corregge anche Pitagora, quando l’angolo non è retto: [Tutti i casi insieme](#/cosines/with-numbers).

## question five
A è in (−1, −1) e B in (3, 2). Quanto è lungo AB?

### answer
È 5. In orizzontale cambia 3 − (−1) = 4, in verticale 2 − (−1) = 3. Poi 16 + 9 = 25, e la radice di 25 è 5. Mettili nella figura e controlla.

## section a-rule
title: Una regola che disegna

Questo cerchio ha il centro in O e il raggio 5. Con le coordinate possiamo dire quali punti ci stanno sopra **senza guardare la figura**.

### explain
Un punto sta sul cerchio quando dista 5 da O. La distanza da O si calcola facilmente, perché O è (0, 0): il suo quadrato è x² + y².

Quindi il cerchio è questo: **tutti i punti con x² + y² = 25**. Una figura è diventata una regola fra due numeri.

Trascina P. Dentro il cerchio il conto dà meno di 25, fuori dà di più. Quanti punti con i numeri interi trovi proprio sopra? Sono dodici.

## question on-the-circle
four-four: (4, 4)
three-four: (3, 4)
five-one: (5, 1)

Quale di questi punti sta sul cerchio con il centro in O e il raggio 5?

### answer
È (3, 4), perché 9 + 16 = 25. Per (4, 4) il conto fa 32, e per (5, 1) fa 26: sono tutti e due fuori, il secondo di poco.

## section rectangles
title: Che cosa c’è sotto

Le coordinate sembrano solo un modo di scrivere. Ma si reggono su una cosa che abbiamo già incontrato: i **rettangoli**.

### explain
Per arrivare in un punto puoi andare prima a destra e poi in alto, oppure prima in alto e poi a destra. Arrivi nello stesso posto perché i due percorsi sono i lati di un rettangolo. E tutto il foglio a quadretti è fatto di rettangoli.

Che i rettangoli esistano, però, non è scontato. [Dipende dal quinto postulato](#/fifth-postulate/rectangle): sulla sfera e nel piano iperbolico una figura con quattro angoli retti non si chiude.

Anche lì si può indicare un punto con due numeri, come fanno latitudine e longitudine sulla Terra. Ma la distanza non si calcola più con la regola di prima. I quadretti sono una cosa del piano di Euclide.

## section descartes
title: Cartesio

Il foglio con i due assi si chiama anche **piano cartesiano**, da Cartesio, il nome italiano di René Descartes.

### explain
*Storia documentata.* Nel 1637 Cartesio pubblica *La Géométrie*. Per risolvere un problema antico, quello di Pappo, chiama x e y due segmenti della figura, e scrive tutti gli altri per mezzo di questi due. Così un problema di geometria diventa un’equazione.

I suoi due segmenti, però, non sono per forza ad angolo retto. Sono pezzi di quella figura, non due assi con i numeri già pronti prima di disegnare.

L’idea forte è questa: una curva e un’equazione possono dire la stessa cosa. È quello che hai appena visto con il cerchio.

## section ticket
title: Il biglietto

Sul biglietto del teatro c’è scritto: fila 5, posto 8. Due numeri, e in mezzo a centinaia di poltrone ne trovi una sola.

## question swapped
same: Sì, i numeri sono gli stessi
another: No, è un’altra poltrona

Un amico ha il biglietto con fila 8, posto 5. È la tua poltrona?

### answer
No: gli stessi due numeri, in un altro ordine, sono un altro posto. Sul biglietto lo dicono le parole «fila» e «posto». Nel piano non ci sono parole, e per questo l’ordine è deciso una volta per tutte: prima x, poi y.
