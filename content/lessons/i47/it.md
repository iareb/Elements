<!--
Testo italiano della lezione I.47. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Con la carta a e b sono i cateti e c l’ipotenusa; nella dimostrazione le lettere sono di Euclide.
-->

# Il teorema di Pitagora

## entry pythagoras
title: Teorema di Pitagora (I.47)
search: Pitagora; quadrato; ipotenusa; cateti; triangolo rettangolo; I.47

In un triangolo rettangolo il quadrato sull’ipotenusa è uguale ai quadrati sui due cateti, presi insieme.

## entry hypotenuse
title: Ipotenusa e cateti
search: cateto; triangolo rettangolo; lato lungo

In un triangolo rettangolo l’ipotenusa è il lato di fronte all’angolo retto. I cateti sono gli altri due lati, quelli che lo formano.

## given triangle
title: il triangolo

Un triangolo ABC, con l’angolo retto in A.

## section situation
title: Situazione

Una finestra è a 4 metri da terra. Sotto c’è un’aiuola larga 3 metri, e la scala va appoggiata al di là dei fiori.

Quanto deve essere lunga?

### explain
Conosci due lunghezze: quanto è alta la finestra, e quanto deve stare lontano il piede della scala. Ti manca la terza, quella in diagonale.

La prima idea è sommare: 4 e 3 fanno 7. Ma 7 metri è la strada di chi va dal piede della scala al muro e poi sale. In diagonale si accorcia. Di quanto, esattamente? È quello che scopriamo in questa lezione.

## section try-it
title: Provalo

Ritaglia quattro triangoli rettangoli uguali. Poi disegna una cornice quadrata: il suo lato è lungo quanto i due lati corti del triangolo, messi in fila.

Metti un triangolo in ogni angolo della cornice, sempre girato nello stesso verso.

### explain
I quattro triangoli non coprono tutta la cornice, e i pezzi non si sovrappongono. Se succede, controlla il verso: su ogni lato della cornice devono stare in fila un lato corto di un triangolo e l’altro lato corto del vicino.

Non serve che i triangoli abbiano misure speciali. Basta che siano uguali fra loro e che ognuno abbia un angolo retto, quello che va nell’angolo della cornice. Provane anche di lunghi e stretti.

## question what-hole
triangle: Un triangolo
oblong: Un rettangolo lungo
square: Un quadrato

In mezzo resta un buco. Che forma ha?

### answer
Un quadrato: i suoi lati sono i lati lunghi dei quattro triangoli, quindi sono uguali. Che anche gli angoli siano retti lo vediamo adesso.

## section one-hole
title: Un buco

I triangoli hanno i lati corti a e b e il lato lungo c. Il buco ha quattro lati lunghi c.

Trascina P: cambia il triangolo, ma la figura resta fatta così.

### explain
Perché ogni lato della cornice è a + b? Guarda il lato in basso: P lo divide in due pezzi, uno lungo a e uno lungo b, che appartengono a due triangoli diversi. Sugli altri tre lati è lo stesso.

Un quadrilatero con quattro lati uguali non è per forza un quadrato: potrebbe essere schiacciato, come un rombo. Per saperlo bisogna guardare gli angoli, ed è la domanda qui sotto. Se sono retti, il buco è il quadrato di lato c, e la sua area si scrive c², che vuol dire c × c.

## question hole-angle

In P tre angoli stanno in fila su una linea dritta: i due angoli stretti del triangolo, che insieme fanno 90°, e quello del buco. Quanti gradi ha l’angolo del buco?

### answer
Ne ha 90: una linea dritta vale 180°, e 180 − 90 = 90. I due angoli stretti fanno 90° perché i tre angoli di un triangolo fanno 180°, e uno è retto.

## section two-holes
title: Gli stessi triangoli, spostati

La cornice è quella di prima, e i triangoli anche. Adesso li facciamo scivolare, senza girarli, finché due a due formano un rettangolo.

### explain
I due buchi sono i quadrati di lato a e di lato b. Prima restava scoperto c², adesso a² e b²: quindi **a² + b² = c²**.

Tutto si regge su un’idea semplice: se da due cornici uguali togli gli stessi pezzi, quello che resta è uguale. Non abbiamo misurato niente. È la terza nozione comune di Euclide.

Prova con i numeri 3 e 4. La cornice ha il lato di 7, quindi l’area è 49. Ogni triangolo vale 6, e quattro ne coprono 24. Resta scoperto 25: una volta in un pezzo solo, l’altra in due pezzi da 9 e 16.

Trascina P: i triangoli cambiano, ma il ragionamento resta lo stesso. Per questo vale per ogni triangolo rettangolo.

## question uncovered
more: Di più
the-same: Tanto quanto prima
less: Di meno

Quanta cornice resta scoperta, dopo lo spostamento?

### answer
Tanta quanta prima: la cornice è la stessa, e i triangoli coprono sempre la stessa area. Ma adesso i buchi sono due.

## section statement
title: Enunciato

In un triangolo rettangolo il quadrato sul lato più lungo è grande quanto i quadrati sugli altri due, presi insieme.

Il lato più lungo sta di fronte all’angolo retto e si chiama **ipotenusa**. Gli altri due sono i **cateti**.

### explain
Con i cateti di 3 e 4 si può contare: 9 quadretti e 16 quadretti fanno 25. Trascina B e C: vale sempre a² + b² = c². Se conosci due lati trovi il terzo. Così si calcola anche [quanto sono lontani due punti](#/coordinates/distance), se ne conosci le coordinate.

Tre errori sono facili.

**Sommare i lati invece dei quadrati.** 3 + 4 fa 7, ma l’ipotenusa è 5: sono le aree che si sommano, non le lunghezze.

**Fermarsi al quadrato.** 25 non è la lunghezza dell’ipotenusa, è l’area del suo quadrato. Il lato è il numero che, moltiplicato per se stesso, fa 25.

**Usarlo con qualsiasi triangolo.** Serve l’angolo retto. Se non c’è, il conto non torna mai: è quello che dice la [I.48](#/i48).

## section proof
title: La dimostrazione di Euclide

Euclide non sposta i pezzi. Taglia in due il quadrato grande, e mostra che ogni parte è uguale a uno dei quadrati piccoli.

### explain
Il quadrato grande e i due piccoli hanno forme e posizioni diverse, e non si possono appoggiare uno sull’altro. Servono dei pezzi intermedi.

Il piano è questo. Una linea divide il quadrato grande in due rettangoli. Poi due triangoli fanno da ponte: uno è metà del primo rettangolo, l’altro è metà di un quadrato piccolo. Se i due triangoli sono uguali, sono uguali anche i loro doppi. Dall’altra parte si ripete tutto.

I nomi sottolineati si possono toccare: nella figura si accende il pezzo di cui si parla. Se un nome è colorato, è uguale a quello con lo stesso colore.

Seguila una prima volta senza fermarti sui dettagli, poi torna ai passi che non ti convincono.

## step squares
title: Tre quadrati

Su ogni lato del triangolo costruisci un quadrato, verso l’esterno.

### explain
«Il quadrato su AB» per Euclide è proprio una figura disegnata, non un numero moltiplicato per se stesso. Dire che è uguale a un’altra figura vuol dire che copre la stessa superficie.

Si può fare perché la I.46 insegna a costruire un quadrato su qualunque segmento.

### acts
- Il triangolo ABC, con l’angolo retto in A.
- Il quadrato su AB.
- Il quadrato su AC.
- Il quadrato su BC, il più grande.

## step one-line
title: Una retta sola

In A ci sono due angoli retti, uno accanto all’altro: BAG e BAC. Quindi G, A e C stanno su una sola retta.

### explain
Sembra un dettaglio, perché nel disegno si vede. Ma il disegno potrebbe ingannare: G viene dal quadrato, C dal triangolo, e nessuno ci ha promesso che fossero in fila con A. Lo dicono i due angoli retti, che insieme fanno 180°.

È qui che si usa l’angolo retto del triangolo. Senza, GA e AC farebbero una piega, e la dimostrazione si fermerebbe. Questa retta ci servirà fra poco, nel passo 5.

## step parallel
title: Il quadrato in due parti

Da A traccia la parallela a BD. Taglia BC in M e DE in L, e divide il quadrato grande in due rettangoli.

### explain
Quale rettangolo spetta a quale quadrato? Quello dalla parte di B, BDLM, sarà uguale al quadrato su AB. Quello dalla parte di C sarà uguale al quadrato su AC.

La linea AL è parallela a BD, quindi incontra BC ad angolo retto. Per questo i due pezzi sono proprio rettangoli. Trascina B e C: la linea si sposta, e la divisione segue la grandezza dei due quadrati piccoli.

## step two-triangles
title: Un quarto di giro

Gira ABD di un quarto di giro intorno a B: va su FBC. Infatti BA = BF, BD = BC, e in B hanno tutti e due un angolo retto più ABC.

### explain
Questi due triangoli sono il ponte. ABD tocca il quadrato grande, con il lato BD. FBC tocca il quadrato piccolo, con il lato FB.

Per vedere che sono uguali, guarda che cosa fa il quarto di giro. BA finisce su BF, perché sono due lati dello stesso quadrato. BD finisce su BC, per la stessa ragione. Se due lati vanno al loro posto, ci va tutto il triangolo: cambia la posizione, non la grandezza.

Euclide lo dice senza muovere niente, con la I.4: due lati uguali, e uguale l’angolo fra loro. Quell’angolo è un retto più ABC in tutti e due i casi.

## step two-halves
title: Due metà

ABD ha la base BD del rettangolo BDLM, fra le stesse parallele: ne è la metà. Allo stesso modo FBC è la metà del quadrato ABFG, con la base FB.

### explain
L’idea è della I.41. Un triangolo con la stessa base di un rettangolo, e il vertice sulla retta del lato opposto, ne è la metà. Il vertice può stare in qualunque punto di quella retta, anche fuori dal rettangolo.

**ABD e il rettangolo.** La base è BD. Il vertice A sta su AL, la retta del lato di fronte.

**FBC e il quadrato.** La base è FB. Il vertice C sta sulla retta di GA: è quello che abbiamo dimostrato nel passo 2.

L’errore più comune è cercare nel triangolo la metà «tagliata» del rettangolo. Non c’è: la forma è diversa, l’area no.

### acts
- La diagonale taglia a metà il rettangolo BDLM.
- Il vertice sale da M fino ad A, lungo la parallela a BD: la forma cambia, l’area no.
- Anche il quadrato su AB si taglia a metà.
- Il vertice va da A fino a C, lungo la parallela a FB: l’area resta la stessa.
- ABD è la metà del rettangolo, FBC è la metà del quadrato.

## step left-side
title: Il primo quadrato

Anche i doppi dei due triangoli sono uguali: il quadrato su AB è grande quanto BDLM.

### explain
Mettiamo in fila quello che sappiamo. Il rettangolo BDLM è il doppio di ABD. Il quadrato su AB è il doppio di FBC. ABD e FBC sono uguali. Quindi il rettangolo e il quadrato sono uguali.

Siamo a metà strada, e questo risultato vale già da solo: dice esattamente quale parte del quadrato grande corrisponde al quadrato su AB.

### acts
- Metà del quadrato su AB.
- Il vertice scorre fino a C: la metà diventa FBC.
- Un quarto di giro intorno a B: FBC va su ABD.
- Il vertice scende da A fino a M: è metà del rettangolo BDLM.
- Le metà sono uguali, quindi lo sono anche gli interi.

## step right-side
title: Il secondo quadrato

Dall’altra parte è lo stesso, con i triangoli ACE e KCB: il quadrato su AC è grande quanto il rettangolo CELM.

### explain
Non è una scorciatoia: si rifanno gli stessi passi, scambiando B con C. Il quarto di giro è intorno a C e porta KCB su ACE. Il quadrato su AC e il rettangolo CELM sono i loro doppi.

Serve anche che B, A e H siano su una sola retta. Il motivo è quello del passo 2: in A ci sono altri due angoli retti vicini, BAC e CAH.

## step together
title: Insieme

I due rettangoli formano il quadrato su BC, che quindi è uguale agli altri due insieme.

### explain
Colore e motivo mostrano il risultato: ogni quadrato piccolo è uguale alla parte del quadrato grande che ha il suo stesso aspetto. Le due parti insieme lo riempiono tutto, senza buchi e senza sovrapposizioni.

Non abbiamo usato nessuna misura, e il triangolo aveva una cosa sola di speciale: l’angolo retto in A. Trascina B e C per vedere che tutto continua a valere.

## section two-roads
title: Due strade

Con la carta si fa prima. Ma anche lì ogni passo va giustificato: perché il buco è un quadrato, perché spostare un pezzo non ne cambia l’area.

La strada di Euclide è più lunga, e dice una cosa in più: quale parte del quadrato grande spetta a ciascuno dei piccoli.

### explain
Che cosa giustifica ogni passo, nella strada della carta? Che i triangoli coprono sempre la stessa area, perché spostare una figura non la cambia. Che il buco è un quadrato, perché i tre angoli di un triangolo fanno 180°. Sono fatti che vanno dimostrati prima: la carta li fa vedere, ma non li dimostra.

Nessuna delle due strade è «quella giusta». La prima fa capire in fretta che il teorema è vero. La seconda mostra a che cosa si appoggia, un pezzo alla volta.

### more
C’è una terza strada, quella dei triangoli simili, cioè con gli stessi angoli. Nel Libro I Euclide non la può usare: la teoria delle proporzioni arriva nei libri V e VI. Qui gli bastano le aree.

Euclide ha bisogno anche del quinto postulato, già per costruire i quadrati e per confrontare le aree fra due parallele.

## section whose
title: Di chi è il teorema?

*Storia documentata.* Molto prima di Pitagora i Babilonesi conoscevano la regola e la usavano nei calcoli. Lo mostrano tavolette di più di 3.600 anni fa.

*Tradizione.* Si racconta che Pitagora, per la scoperta, abbia sacrificato un bue. Non c’è però nessuna prova che l’abbia dimostrata.

### explain
Conoscere una regola e dimostrarla sono due cose diverse. Se provi con tanti triangoli e il conto torna sempre, hai buone ragioni per fidarti. Ma i triangoli rettangoli sono infiniti, e non puoi provarli tutti. Una dimostrazione li tratta tutti insieme.

Dei Babilonesi ci restano calcoli che usano la regola, non una dimostrazione. Di Pitagora ci resta il nome. La dimostrazione che hai letto in questa lezione è quella degli *Elementi*.

### more
Il racconto del bue viene da autori vissuti molti secoli dopo di lui. Uno è Proclo, che aggiunge: ammira chi vide per primo che il teorema è vero, ma ancora di più chi scrisse gli *Elementi*, per la sua dimostrazione.

## section on-the-sphere
title: Su una palla

Parti dal polo, scendi fino all’equatore, percorrine un quarto e risali al polo. Hai disegnato un triangolo con tre angoli retti.

### explain
Perché la dimostrazione qui si inceppa? Prova a ripeterla dal primo passo. Bisogna costruire tre quadrati, ma su una sfera i quadrati non esistono: nessuna figura ha quattro lati uguali e quattro angoli retti. Poi bisogna tracciare una parallela, e sulla sfera non ce ne sono.

Il teorema non è falso: parla di un altro spazio. Se il triangolo è piccolo rispetto alla sfera, la differenza quasi non si vede. Per questo in giardino, su una Terra rotonda, il teorema funziona.

### more
Al posto del teorema, sulla sfera c’è un’altra formula, con i coseni. Che cos’è un coseno: [Seno e coseno](#/unit-circle/definition). Un’altra ancora vale [nel piano iperbolico](#/euclid-in-the-hyperbolic-plane/changed).

Questo triangolo è un ottavo della sfera: [Un ottavo di Terra](#/spherical-triangles/octant).

## question still-true
it-holds: Sì
it-fails: No

Moltiplica ogni lato per se stesso. Uno dei tre risultati è la somma degli altri due?

### answer
No. I tre lati sono lunghi uguali, quindi i tre risultati sono uguali: uno non può essere la somma degli altri due.

## section again
title: La scala

Torna alla finestra. Il muro, il terreno e la scala formano un triangolo rettangolo, e la scala è l’ipotenusa.

### explain
Prima di fare il conto, chiediti sempre due cose. C’è un angolo retto? Qui sì, se il muro è verticale e il terreno è piano. E quale lato manca? È quello di fronte all’angolo retto, quindi è l’ipotenusa: i quadrati dei cateti si sommano.

Se invece mancasse un cateto, dovresti sottrarre. Con una scala di 10 metri e il piede a 6 metri dal muro, l’altezza si trova da 100 − 36 = 64: sono 8 metri.

Allo stesso modo si trovano la diagonale di uno schermo, la lunghezza di una rampa, la strada più corta attraverso un campo. E un punto che gira ha sempre un triangolo rettangolo con sé: [Pitagora, di nuovo](#/unit-circle/pythagoras).

## question ladder

La finestra è a 4 metri di altezza e il piede della scala a 3 metri dal muro. Quanti metri è lunga la scala?

### answer
È lunga 5 metri: 3 × 3 + 4 × 4 = 9 + 16 = 25, e 25 = 5 × 5.
