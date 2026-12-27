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

I triangoli ABC e DEF hanno gli stessi angoli: quello in A è uguale a quello in D, quello in B a quello in E, quello in C a quello in F. ABC è il più grande dei due.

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

L’albero TU ha l’ombra TP. Il bastone SV, alto 1 metro, ha l’ombra SW. Trascina P per cambiare l’ora del giorno.

### explain
Il sole è così lontano che i suoi raggi arrivano praticamente paralleli. Quindi fanno lo stesso angolo con il terreno, dietro all’albero e dietro al bastone. Sono i due angoli colorati.

Anche gli angoli ai piedi sono uguali, perché albero e bastone stanno dritti. I due triangoli hanno gli stessi angoli, ma uno è molto più grande.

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
I lati che si corrispondono stanno di fronte agli angoli uguali. BC sta di fronte all’angolo in A, EF sta di fronte a quello in D: quindi BC corrisponde a EF. Non importa se uno dei due triangoli è girato.

Trascina A, B o C. Gli angoli cambiano, e quelli del triangolo DEF cambiano con loro. Il numero accanto ai lati resta lo stesso per tutti e tre.

Per avere [la stessa forma](#/similarity/similar) servono due cose: angoli uguali e lati in proporzione. Nei triangoli la prima basta, e la seconda viene da sé. Negli altri poligoni no: un quadrato e un rettangolo hanno gli stessi angoli, ma non la stessa forma.

### more
**Bastano due angoli.** In un triangolo i tre angoli fanno 180°. Se due sono uguali a due, lo è anche il terzo. Per questo con le ombre è bastato guardarne due.

## section proof
title: Perché

Mettiamo il triangolo piccolo sopra quello grande, in modo che due angoli uguali coincidano. Compare una parallela, e la lezione [Una parallela a un lato](#/vi2) fa il resto.

### explain
Euclide fa in un altro modo: mette i due triangoli uno accanto all’altro, con le basi in fila. Questa strada è più breve. Heath la riporta nel suo commento, e dice che era quella preferita da De Morgan, un matematico inglese dell’Ottocento.

## step on-top
title: Uno sopra l’altro

Su AB prendi AG lungo quanto DE, e su AC prendi AH lungo quanto DF. L’angolo in A è uguale a quello in D. Per la I.4 il triangolo AGH è uguale a DEF.

### explain
È come ritagliare DEF e appoggiarlo su ABC, con D sopra A. I lati DE e DF cadono lungo AB e AC, perché l’angolo è lo stesso. Finiscono prima, perché DEF è più piccolo.

La I.4 permette di dirlo senza muovere niente: due lati uguali, e uguale l’angolo fra loro.

### acts
- Due triangoli con gli stessi angoli.
- DEF va su ABC, con D sopra A.
- Il suo posto è AGH: due lati uguali, e uguale l’angolo compreso.

## step parallel
title: Compare una parallela

L’angolo AGH è uguale a quello in E, e quello in E è uguale ad ABC. Quindi le rette GH e BC incontrano AB con lo stesso angolo, dalla stessa parte. Per la I.28 sono parallele.

### explain
È la stessa cosa che succede con i raggi del sole: stessa inclinazione, quindi paralleli.

Qui si usa l’ipotesi per la seconda volta. Prima serviva un angolo, per appoggiare i triangoli. Adesso ne serve un altro, per avere la parallela.

## step two-sides
title: Due lati in proporzione

GH è parallela a BC. Per la VI.2 AG sta a GB come AH sta a HC. Allora anche i lati interi stanno nello stesso rapporto con i pezzi: AB sta ad AG come AC sta ad AH.

AG è DE e AH è DF: quindi AB sta a DE come AC sta a DF.

### explain
Il passaggio dai pezzi agli interi è la V.18. Se AG è il doppio di GB, tutto AB è tre volte GB. Dall’altra parte succede lo stesso, perché il rapporto è lo stesso. Quindi si può confrontare anche l’intero.

## step third-side
title: Anche il terzo

Rifai tutto mettendo l’angolo in E sopra quello in B. DEF va su MBN, e MN è parallela ad AC. Quindi AB sta a DE come BC sta a EF.

I tre rapporti sono uguali: AB : DE = AC : DF = BC : EF.

### explain
La prima volta abbiamo confrontato i lati che partono da A, la seconda quelli che partono da B. AB c’è in tutti e due i confronti, e li lega insieme: è la V.11.

### acts
- Si ricomincia da DEF.
- Questa volta E va sopra B.
- MN è parallela ad AC: anche BC ed EF sono in proporzione.

## section converse
title: E al contrario

Ora sappiamo che i lati di DEF sono in proporzione con quelli di ABC. Vogliamo sapere se gli angoli sono uguali.

### explain
Il trucco di Euclide è costruire un terzo triangolo, che gli angoli giusti li ha di sicuro. Poi si scopre che è uguale a DEF.

Con i quadrilateri non funzionerebbe. Un quadrato e un rombo hanno i lati in proporzione, ma non gli stessi angoli. Il triangolo è l’unico che, fissati i lati, non si può più schiacciare.

## step copy-angles
title: Un triangolo con gli angoli giusti

Dall’altra parte di EF costruisci in E un angolo uguale a quello in B, e in F un angolo uguale a quello in C. Si incontrano in G. Per la I.32 anche l’angolo in G è uguale a quello in A.

### explain
Riportare un angolo su una linea è la I.23. Il terzo angolo non c’è bisogno di costruirlo: la somma è sempre 180°, quindi viene da sé.

### acts
- I triangoli ABC e DEF, con i lati in proporzione.
- Sotto EF, il triangolo GEF con gli angoli di ABC.

## step same-sides
title: I lati sono gli stessi

GEF ha gli angoli di ABC. Per la VI.4 GE sta a EF come AB sta a BC. Ma anche DE sta a EF come AB sta a BC: è l’ipotesi. Quindi GE e DE hanno lo stesso rapporto con EF, e sono uguali. Allo stesso modo GF = DF.

### explain
Servono due fatti del Libro V. Due rapporti uguali a un terzo sono uguali fra loro (V.11). Due lunghezze che hanno lo stesso rapporto con una terza sono uguali (V.9).

## step so-equal
title: Quindi anche gli angoli

Il triangolo DEF e il triangolo GEF hanno i tre lati uguali. Per la I.8 hanno anche gli angoli uguali. Gli angoli del triangolo GEF sono quelli del triangolo ABC. Quindi lo sono anche quelli del triangolo DEF.

### explain
G è l’immagine di D allo specchio, con EF come specchio. All’inizio non lo sapevamo: G è nato dagli angoli, D dai lati. La dimostrazione dice che le due strade portano allo stesso triangolo.

### acts
- DEF e GEF hanno i tre lati uguali.
- Quindi hanno anche gli angoli uguali: sono quelli di ABC.

## section altitude
title: Tre triangoli in uno

Prendi un triangolo rettangolo e traccia l’altezza che parte dall’angolo retto. Lo divide in due triangoli. Tutti e tre, i due piccoli e quello intero, hanno **la stessa forma**. È la VI.8.

### explain
Puoi provare con un foglio. Taglialo lungo la diagonale, prendi una delle due metà e tagliala lungo l’altezza. I due pezzi, girati e ribaltati, si mettono in fila con l’altra metà: tre triangoli di grandezza diversa e di forma uguale.

Trascina A: si muove in modo che l’angolo resti retto.

## step one-angle-each
title: Un angolo in comune

Il triangolo ABD ha un angolo retto in D, e in B ha lo stesso angolo del triangolo ABC. Per la I.32 anche il terzo è uguale: BAD è uguale all’angolo in C.

ADC ha un angolo retto in D, e in C ha lo stesso angolo del triangolo ABC. Quindi DAC è uguale all’angolo in B.

### explain
I due angoli stretti di un triangolo rettangolo fanno insieme 90°. L’altezza divide l’angolo retto in A in due pezzi, e i due pezzi sono proprio quei due angoli, scambiati di posto.

### acts
- Il triangolo ABC, con l’angolo retto in A.
- ABD: un angolo retto in D, e l’angolo in B in comune.
- ADC: un angolo retto in D, e l’angolo in C in comune.
- Quindi anche i terzi angoli sono uguali, a due a due.

## step three-alike
title: La stessa forma

Il triangolo intero e i due piccoli hanno gli stessi angoli. Per la VI.4 hanno i lati in proporzione. Nel triangolo ABC il lato lungo è BC, in ABD è AB: quindi **BC sta ad AB come AB sta a BD**.

### explain
AB c’è due volte, perché fa due mestieri. Nel triangolo ABC è uno dei lati corti, in ABD è il lato lungo.

Dall’altra parte succede lo stesso: BC sta ad AC come AC sta a DC. E fra i due piccoli: BD sta ad AD come AD sta a DC.

### more
Un segmento come AD, che sta fra due altri in questo modo, si chiama **medio proporzionale**. Euclide lo osserva in coda alla VI.8. Serve per trovare il lato di un quadrato grande quanto un rettangolo: se BD e DC sono i lati del rettangolo, AD è il lato del quadrato.

## section pythagoras-again
title: Pitagora, un’altra volta

Dai tre triangoli esce in due passi il [teorema di Pitagora](#/i47).

### explain
Nel Libro I Euclide non poteva fare così: i rapporti arrivano solo nel Libro V. Per questo la sua prima dimostrazione usa le aree, ed è più lunga.

## step square-on-ab
title: Un quadrato e un rettangolo

BC sta ad AB come AB sta a BD. Per la VI.17 il quadrato su AB è uguale al rettangolo di lati BC e BD.

### explain
Con i numeri: se BC è 5, AB è 3 e BD è 1,8, allora 3 × 3 fa 9, e anche 5 × 1,8 fa 9.

Il rettangolo lo vedi sotto: è alto quanto BC e largo quanto BD. È una fetta del quadrato su BC. È la stessa figura di [Pitagora](#/i47/proof/left-side), ma questa volta la fetta viene dai rapporti.

### acts
- I segmenti BC, AB e BD, e il quadrato su AB.
- Il quadrato su AB è uguale alla fetta larga BD del quadrato su BC.

## step both-squares
title: La somma

Allo stesso modo il quadrato su AC è uguale al rettangolo di lati BC e DC. Le due fette insieme fanno tutto il quadrato su BC. Quindi AB² + AC² = BC².

### explain
BD e DC insieme sono BC. Per questo le due fette riempiono il quadrato, senza buchi e senza sovrapposizioni.

La strada è breve perché il lavoro è già stato fatto prima, nella VI.2 e nella VI.4.

### acts
- Il quadrato su AB è uguale alla prima fetta.
- Il quadrato su AC è uguale alla seconda: insieme fanno tutto il quadrato su BC.

## section elsewhere
title: Dove non funziona

Su una palla e nel piano iperbolico questo teorema non dice niente di utile: lì due triangoli con gli stessi angoli sono **uguali**, non solo simili. Ingrandire senza deformare non si può.

### explain
Nel piano iperbolico lo hai visto quando hai cercato [un modellino](#/hyperbolic-triangles/no-models): se allunghi i lati, gli angoli si stringono.

In quale punto si ferma la dimostrazione? Alla VI.2. La VI.2 usa la I.37, sui triangoli fra due parallele, e quella dipende dal quinto postulato.

### more
Si può anche girare il ragionamento. Nel Seicento John Wallis partì dall’idea che di ogni triangolo ce ne sia uno simile, grande quanto si vuole, e ne ricavò il quinto postulato. [Le due cose si equivalgono](#/euclid-in-the-hyperbolic-plane/wallis): poter fare modelli in scala è una proprietà del nostro spazio, non della geometria in generale.

## section pyramid
title: L’ombra della piramide

*Tradizione.* Si racconta che Talete misurò l’altezza delle piramidi con le ombre. Aspettò il momento in cui l’ombra di una persona è lunga quanto la persona, e misurò quella della piramide.

### explain
Se la tua ombra è lunga quanto te, anche l’ombra della piramide è lunga quanto la piramide è alta. Non serve nessuna proporzione, serve solo pazienza.

C’è una difficoltà: l’ombra va misurata dal centro della base, che sta sotto le pietre. Bisogna aggiungere metà del lato della piramide.

### more
Il racconto è di Diogene Laerzio, che lo prende da Ieronimo di Rodi, vissuto circa trecento anni dopo Talete. Heath lo ritiene la versione più semplice e più probabile. Dimostra che Talete conosceva l’idea, non che avesse un teorema.

## section tower
title: Una torre

Il metodo funziona con qualunque cosa stia dritta su un terreno piano: un lampione, un palazzo, una torre.

### explain
Bisogna misurare le due ombre alla stessa ora, perché il sole si sposta. E il terreno deve essere in piano: in salita l’ombra si accorcia, in discesa si allunga.

Con una lampada vicina il metodo non funziona, perché i suoi raggi non sono paralleli. Che cosa fanno allora le ombre lo vedi [qui](#/shadows).

Senza sole si può fare lo stesso, con un solo triangolo: basta [misurare un angolo](#/right-triangle/situation).

## question tower-height

Un paletto alto 2 metri fa un’ombra di 3 metri. Alla stessa ora una torre fa un’ombra di 36 metri, misurata dal centro della base. Quanti metri è alta la torre?

### answer
24 metri. L’ombra della torre è 12 volte quella del paletto, quindi la torre è alta 12 volte 2 metri.
