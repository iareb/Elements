<!--
Testo italiano della lezione su seno e coseno. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
P gira sul cerchio di raggio 1, partendo da E, in senso antiorario. H è il punto dell'asse orizzontale sotto o sopra P.
-->

# Un punto che gira

## entry sine-cosine
title: Seno e coseno
search: seno; coseno; sin; cos; goniometria; funzioni goniometriche; funzioni trigonometriche

Le due coordinate del punto che ha girato di un angolo α sul cerchio di raggio 1: il coseno è la x, il seno è la y.

## entry unit-circle
title: Cerchio di raggio 1
search: cerchio unitario; circonferenza goniometrica; cerchio goniometrico; raggio 1

Il cerchio con il centro nell’origine e il raggio 1. Gli angoli si contano dal punto (1, 0), in senso antiorario.

## entry sine-squared
title: sin² α + cos² α = 1
search: relazione fondamentale; identità pitagorica; seno al quadrato più coseno al quadrato

Il quadrato del seno più il quadrato del coseno fa sempre 1, per qualsiasi angolo. È il teorema di Pitagora.

## section situation
title: Situazione

Sei su una ruota panoramica. Quando parti sei di lato, alla stessa altezza del centro. Un quarto di giro dopo sei in cima.

E a metà strada, dopo un ottavo di giro, quanto sei salito?

### explain
La domanda chiede di passare da un **angolo**, quanto ha girato la ruota, a una **lunghezza**, quanto sei in alto. Fra i due non c’è una regola semplice come «il doppio dell’angolo, il doppio dell’altezza».

Eppure ogni angolo dà un’altezza precisa. In questa lezione diamo un nome a quell’altezza, e per alcuni angoli la calcoliamo.

## section turning
title: Quanto in alto, quanto di lato

La ruota è un cerchio con il centro in O e il raggio 1. P parte da E e gira in senso antiorario. L’angolo α dice quanto ha girato.

### explain
Trascina P e guarda le sue [coordinate](#/coordinates/two-numbers). A 45° l’altezza è 0,71: un bel po’ più di metà.

All’inizio P sale quasi dritto, e guadagna altezza in fretta. Vicino alla cima va soprattutto di lato, e sale poco. Per questo la prima metà della strada rende più della seconda.

Continua oltre la cima, fino a fare il giro intero. L’angolo qui non si ferma a 180°: conta tutta la strada fatta, fino a 360°.

## question half-way
less: Meno di metà
half: Esattamente metà
more: Più di metà

Per arrivare in cima P deve girare di 90°. Quando ha girato di 45°, quanto è salito rispetto all’altezza della cima?

### answer
Più di metà: 0,71 circa. Metà altezza, 0,5, la raggiunge già a 30°.

## section definition
title: Seno e coseno

I due numeri di P hanno un nome. La x si chiama **coseno** di α e si scrive cos α. La y si chiama **seno** di α e si scrive sin α.

### explain
Tutto qui: seno e coseno sono **le coordinate di un punto che gira**. Dai l’angolo, ottieni due numeri. Il seno, in viola, dice quanto P è in alto: è la sua ordinata. Il coseno, in oro, dice quanto è di lato: è la sua ascissa.

Più avanti li ritroverai come [rapporti fra i lati di un triangolo](#/right-triangle/same-numbers). Sono gli stessi due numeri.

Prova con gli angoli facili. A 0° il punto è in E, quindi cos 0° = 1 e sin 0° = 0. A 180° è dalla parte opposta: cos 180° = −1, e il seno è di nuovo 0.

Nessuno dei due può superare 1, né scendere sotto −1. P non esce mai dal cerchio.

Un errore facile è leggere «sin α» come «sin per α». Non è una moltiplicazione: è «il seno **di** α», il numero che corrisponde a quell’angolo.

## question quarter
Quanto vale il coseno di 90°?

### answer
0. A 90° il punto è in cima, proprio sopra O: non è spostato né a destra né a sinistra. Il seno invece vale 1.

## section signs
title: Con il meno davanti

Quando P passa a sinistra di O, il coseno diventa negativo. Quando P scende sotto O, diventa negativo il seno.

### explain
Non c’è niente di nuovo da imparare: sono i segni dei quattro [quadranti](#/coordinates/signs).

Fra 0° e 90° sono tutti e due positivi. Fra 90° e 180° il coseno è negativo e il seno no. Fra 180° e 270° sono negativi tutti e due. Fra 270° e 360° torna positivo il coseno.

Se un giorno non ti ricordi un segno, non cercarlo in una tabella. Immagina dov’è il punto.

## question sign-200
both-plus: Tutti e due positivi
sin-minus: Solo il seno negativo
cos-minus: Solo il coseno negativo
both-minus: Tutti e due negativi

P ha girato di 200°, un po’ più di mezzo giro. Che segno hanno sin 200° e cos 200°?

### answer
Tutti e due negativi: P è a sinistra di O e un po’ sotto. Trascinalo fino a 200° e guarda.

## section pythagoras
title: Pitagora, di nuovo

Il triangolo OHP ha l’angolo retto in H. OH è lungo quanto il coseno, HP quanto il seno, senza badare ai segni. E OP è il raggio: 1.

### explain
Il [teorema di Pitagora](#/i47/statement) dice che i quadrati di OH e HP, insieme, fanno il quadrato di OP. Cioè

**cos² α + sin² α = 1**

Si scrive cos² α per dire «il quadrato di cos α».

Trascina P: i primi due numeri cambiano, la somma resta 1. Vale anche quando seno o coseno sono negativi, perché un quadrato non è mai negativo. E vale quando il triangolo si schiaccia: a 90°, per esempio, è 0 + 1.

Serve a questo: se conosci uno dei due, trovi l’altro. Quasi. Trovi quanto è grande, ma il segno devi deciderlo guardando in che quadrante sei.

## question from-cosine
P è nel primo quadrante, e il suo coseno vale 0,6. Quanto vale il seno?

### answer
0,8. Il quadrato di 0,6 è 0,36. Per arrivare a 1 manca 0,64, che è il quadrato di 0,8. Il seno è positivo perché P è nel primo quadrante.

## section sixty
title: 60°, con il triangolo equilatero

Di solito seno e coseno vanno chiesti alla calcolatrice. Per qualche angolo, invece, basta una figura che conosciamo.

Prendi α = 60°, e unisci P con E.

### explain
OP e OE sono uguali, perché sono raggi. Quindi gli angoli in P e in E [sono uguali](#/i5), e siccome [tutti e tre fanno 180°](#/i32) restano 60° per ciascuno. Il triangolo OEP è **equilatero**: ha tutti i lati lunghi 1.

HP è la sua altezza, e lo divide in due metà identiche. Perciò H sta proprio a metà di OE.

Adesso l’altezza la dà Pitagora. HP² = 1 − 1/4 = 3/4, quindi sin 60° = √3/2, cioè 0,87 circa.

## question cos-60
Quanto vale cos 60°?

### answer
0,5, cioè 1/2: è la lunghezza di OH, metà di un lato lungo 1.

## section forty-five
title: 45°, con il quadrato

A 45° il punto P è alla stessa distanza dai due assi. OHPK è un **quadrato**, e OP è la sua diagonale.

### explain
Seno e coseno qui sono uguali. Chiamiamoli s: allora s² + s² = 1, quindi s² = 1/2.

Il numero che al quadrato fa 1/2 è √2/2, circa 0,71. Ecco l’altezza dopo un ottavo di giro, quella della ruota panoramica: sin 45° = √2/2.

## section mirrors
title: Allo specchio

Q è P visto nello specchio dell’asse verticale. Se P ha girato di α, a Q manca α per arrivare a 180°: ha girato di 180° − α.

### explain
Lo [specchio](#/symmetries) non cambia le altezze: P e Q sono in alto uguale. Cambia solo il lato.

**sin (180° − α) = sin α**

**cos (180° − α) = −cos α**

Per questo un seno, da solo, non basta a dire l’angolo. Con la stessa altezza ci sono due posti sul cerchio, uno a destra e uno a sinistra.

## question sine-150
P ha girato di 30° ed è in alto 0,5. Quanto vale sin 150°?

### answer
0,5. Infatti 150° = 180° − 30°: è lo stesso punto allo specchio, alla stessa altezza. Il coseno invece cambia segno.

## section below
title: Girare al contrario

R è P visto nello specchio dell’asse orizzontale. È dove arriva un punto che parte da E e gira di α **in senso orario**. Un giro al contrario si scrive con il meno: −α.

### explain
Questa volta resta uguale il lato, e cambia il segno dell’altezza.

**cos (−α) = cos α**

**sin (−α) = −sin α**

Girare di −α porta nello stesso posto che girare di 360° − α. Due angoli diversi, un solo punto, e quindi lo stesso seno e lo stesso coseno.

## section diagonal
title: Seno e coseno si scambiano

La linea r passa a metà fra i due assi. Uno specchio messo lì scambia l’asse orizzontale con quello verticale, e quindi scambia le due coordinate.

### explain
Se P ha girato di α partendo da E, il suo riflesso Q è indietro di α rispetto alla cima. Ha girato di 90° − α.

**sin (90° − α) = cos α**

**cos (90° − α) = sin α**

Quindi un valore ne regala un altro. Conosciamo già 60°, e 30° è 90° − 60°. Il seno di 30° è il coseno di 60°, cioè 1/2.

## question thirty
half: 1/2
root-two: √2/2, circa 0,71
root-three: √3/2, circa 0,87

E il coseno di 30°?

### answer
È √3/2, lo stesso del seno di 60°. Così hai tutti e tre gli angoli: 30°, 45° e 60°. Non serve impararli a memoria, perché si ricavano dal triangolo equilatero e dal quadrato.

## section why-one
title: Perché proprio raggio 1

Una ruota vera non ha raggio 1. Ma con raggio 1 i conti vengono puliti: le coordinate **sono** seno e coseno, senza dover dividere per niente.

### explain
Su una ruota di raggio 10, ogni misura è dieci volte più grande. L’altezza a 30° non è 0,5 ma 5. L’angolo resta quello: è una figura [ingrandita](#/similarity/sides).

Quindi basta conoscere il cerchio di raggio 1. Per tutti gli altri si moltiplica per il raggio.

Che ingrandendo una figura tutte le lunghezze crescano insieme e gli angoli non cambino è vero nel piano di Euclide. Qui lo usiamo soltanto. La dimostrazione passa per i triangoli simili, che hanno la stessa forma e grandezza diversa: è in [Sono gli stessi del cerchio](#/right-triangle/same-numbers).

## section words
title: Da dove viene «seno»

La parola ha fatto un viaggio lungo, con un equivoco in mezzo.

### explain
*Storia documentata.* Intorno all’anno 500, in India, Aryabhata scrive una tabella di **mezze corde**. Se prolunghi HP fino all’altra parte del cerchio ottieni una corda: HP è la sua metà. Lui la chiama *jya*.

In arabo la parola viene presa per com’è, solo per il suono: *jiba*. Più tardi diventa *jaib*, che è una parola vera e vuol dire «piega». Quando i testi passano in latino, «piega» si traduce *sinus*. Da lì il nostro seno.

*Coseno* è più recente: *co-sinus* lo propone Edmund Gunter nel 1620.

### more
Per questo racconto abbiamo una sola fonte, che non cita a sua volta i documenti. Lo riportiamo con questa riserva.

## section wheel
title: La ruota panoramica

Una ruota ha il raggio di 10 metri e il centro a 12 metri da terra. Sali quando la tua cabina è di lato, alla stessa altezza del centro.

## question cabin
Quando la ruota ha girato di 30°, a quanti metri da terra sei?

### answer
A 17 metri. Il seno di 30° è 0,5, e con il raggio di 10 metri fa 5 metri sopra il centro. Il centro è a 12: in tutto 17.
