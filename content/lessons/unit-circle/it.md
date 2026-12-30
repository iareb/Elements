<!--
Testo italiano della lezione su seno e coseno. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
P gira sul cerchio di raggio 1, partendo da E, in senso antiorario. H è il punto dell'asse orizzontale sotto o sopra P.
-->

# Un punto che gira

## entry sine-cosine
title: Seno e coseno
search: seno; coseno; sin; cos; goniometria; funzioni goniometriche; funzioni trigonometriche

Sul cerchio di raggio 1 con centro nell’origine O, parti da (1; 0). Dopo un giro orientato di α, positivo in senso antiorario, il coseno è la x del punto di arrivo e il seno è la y.

## entry unit-circle
title: Cerchio di raggio 1
search: cerchio unitario; circonferenza goniometrica; cerchio goniometrico; raggio 1

Il cerchio con il centro nell’origine e il raggio 1. Gli angoli si contano dal punto (1; 0), in senso antiorario.

## entry sine-squared
title: sin² α + cos² α = 1
search: relazione fondamentale; identità pitagorica; seno al quadrato più coseno al quadrato

Il quadrato del seno più il quadrato del coseno fa sempre 1, per qualsiasi angolo. È il teorema di Pitagora.

## section situation
title: Situazione

Sei su una ruota panoramica. Parti dal lato destro, all’altezza del centro. Giri in senso antiorario e dopo un quarto di giro sei in cima.

E a metà strada, dopo un ottavo di giro, quanto sei salito?

### explain
La domanda chiede di passare da un **angolo**, quanto ha girato la ruota, a una **lunghezza**, quanto sei in alto. Fra i due non c’è una regola semplice come «il doppio dell’angolo, il doppio dell’altezza».

Eppure ogni angolo dà un’altezza precisa. In questa lezione diamo un nome a quell’altezza, e per alcuni angoli la calcoliamo.

## section turning
title: Quanto in alto, quanto di lato

P parte da E, sul lato destro del cerchio di raggio 1. La figura mostra α, l’angolo di posizione misurato da E in senso antiorario, da 0° incluso a 360° escluso.

### explain
Dopo la risposta, trascina P oltre la cima fino a E. La lettura torna a 0°. Se vedessi solo il punto fermo in E, potresti sapere se ha fatto zero, uno o più giri? Prova il [grafico con il cursore del giro](#/waves/drawing) per vedere che cosa cambia.

Riparti da E e sposta P di 30° in senso orario, verso il basso. Questo giro si scrive −30°. La figura legge la posizione come 330°: il punto è lo stesso e il percorso è diverso.

## question half-way
less: Meno di metà
half: Esattamente metà
more: Più di metà

Per arrivare in cima P deve girare di 90°. Quando ha girato di 45°, quanto è salito rispetto all’altezza della cima?

### answer
Più di metà: 0,71 circa. L’ordinata a 30° è 0,5. Vicino alla cima il punto si muove soprattutto di lato. Il [quadrato a 45°](#/unit-circle/forty-five) dà il valore esatto.

## section definition
title: Seno e coseno

I due numeri di P hanno un nome. La x si chiama **coseno** di α e si scrive cos α. La y si chiama **seno** di α e si scrive sin α.

### explain
Parti da E = (1; 0) e conta positivo in senso antiorario. Il seno è l’[ordinata](#/coordinates/two-numbers) di P. HP ne mostra il valore assoluto, e la posizione sopra o sotto l’asse ne dà il segno. Il coseno è l’ascissa. OH ne mostra il valore assoluto, e il segno dipende dalla posizione a destra o a sinistra.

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

Le quattro fasce valgono all’interno dei quadranti. Sugli assi una coordinata si annulla: a 270° il coseno è 0 e il seno è −1.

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

Fuori dagli assi OHP è un triangolo rettangolo in H. OH e HP sono i valori assoluti di cos α e sin α. OP è sempre il raggio, lungo 1.

### explain
Il [teorema di Pitagora](#/i47/statement) dice che i quadrati di OH e HP, insieme, fanno il quadrato di OP. Cioè

**cos² α + sin² α = 1**

Si scrive cos² α per dire «il quadrato di cos α».

Trascina P: i primi due numeri cambiano, la somma resta 1. Vale anche quando seno o coseno sono negativi, perché un quadrato non è mai negativo. E vale quando il triangolo si schiaccia: a 90°, per esempio, è 0 + 1.

Serve a questo: se conosci uno dei due, trovi l’altro. Quasi. Trovi quanto è grande, ma il segno devi deciderlo guardando in che quadrante sei.

## question from-cosine
P è nel primo quadrante, e il suo coseno vale 0,6. Quanto vale il seno?

### answer
0,8. Da 1 − 0,6² resta 0,64. Nel primo quadrante il seno è positivo, quindi vale +0,8. Con lo stesso coseno nel quarto quadrante varrebbe −0,8. È un conto esatto, indipendente dagli scatti di 5° della figura.

## section sixty
title: 60°, con il triangolo equilatero

Di solito seno e coseno vanno chiesti alla calcolatrice. Per qualche angolo, invece, basta una figura che conosciamo.

Prendi α = 60°, e unisci P con E.

### explain
OP e OE sono raggi uguali. Per la [I.5](#/i5) gli angoli in P e in E sono uguali e per la [I.32](#/i32) insieme valgono 120°. Sono entrambi di 60°. La I.6 dà lati uguali di fronte ad angoli uguali, quindi OEP è equilatero.

## question cos-60
radii: Basta che OP e OE siano raggi
bisect: La bisettrice da P divide il triangolo in due triangoli congruenti
grid: Lo decide la griglia del disegno

Quale ragionamento permette di trovare la metà di OE e quindi cos 60°?

### answer
Dividi l’angolo in P in due parti uguali (I.9). La bisettrice taglia OE in M. I triangoli OPM ed EPM hanno PO = PE, PM in comune e gli angoli uguali fra quei lati. Per la I.4 sono congruenti: OM = ME e gli angoli adiacenti in M sono uguali, quindi retti. La perpendicolare per P incontra OE in un solo punto, perciò M è H.

Ora OH = 1/2, quindi cos 60° = 1/2. Per Pitagora HP² = 1 − 1/4 = 3/4. HP è positiva e vale √3/2, che è sin 60°.

## section forty-five
title: 45°, con il quadrato

Traccia da P le due proiezioni perpendicolari agli assi. OHPK è un rettangolo. Nel triangolo OHP l’angolo in O è 45° e quello in H è retto. Per la I.32 quello in P è 45°, quindi la I.6 dà OH = HP. Il rettangolo è un quadrato e OP è la sua diagonale.

### explain
Seno e coseno qui sono uguali. Chiamiamoli s: allora s² + s² = 1, quindi s² = 1/2.

Nel primo quadrante il lato s è positivo. Dunque s = √2/2, circa 0,71. Ecco l’altezza dopo un ottavo di giro, quella della ruota panoramica: sin 45° = √2/2.

## section mirrors
title: Allo specchio

Q è P riflesso nell’asse verticale. Se P ha posizione α, puoi raggiungere Q con il giro orientato 180° − α. Per esempio, da α = 220° ottieni −40° (in senso orario), che arriva allo stesso punto di 320°.

### explain
Lo [specchio](#/symmetries) non cambia le altezze: P e Q sono in alto uguale. Cambia solo il lato.

**sin (180° − α) = sin α**

**cos (180° − α) = −cos α**

Per −1 < y < 1 ci sono due punti alla stessa altezza. A y = 1 o y = −1 ce n’è uno solo: lo specchio lo lascia fermo. Oltre questi estremi non ce n’è nessuno. Per ciascun punto, aggiungere giri completi dà altri angoli con lo stesso arrivo.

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

Prova −30° in senso orario da E, poi 330° in senso antiorario. I percorsi differiscono di un giro. Il punto finale ha le stesse coordinate in entrambi i casi.

## section diagonal
title: Seno e coseno si scambiano

La linea r passa per O e (1; 1). Riflettere lungo questa diagonale scambia le coordinate con il loro segno: (x; y) diventa (y; x).

### explain
Se P ha girato di α partendo da E, il suo riflesso Q è indietro di α rispetto alla cima. Da E il giro è 90° − α. Prova α = 150°: Q si raggiunge con −60° e si trova sotto l’asse, mentre la lunghezza OK è positiva.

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
Su una ruota di raggio 10, ogni lunghezza dalla figura unitaria scala per 10. Lo spostamento verticale dal centro a 30° vale 5. L’angolo resta quello: è una figura [ingrandita](#/similarity/sides).

Quindi basta conoscere il cerchio di raggio 1. Per tutti gli altri si moltiplica per il raggio.

Nel piano di Euclide un fattore di scala positivo moltiplica le lunghezze e conserva gli angoli. Il fattore 1 conserva anche le lunghezze. Per collegarlo ai triangoli simili, vedi [Sono gli stessi del cerchio](#/right-triangle/same-numbers).

## section words
title: Il seno e la mezza corda

Scegli P fuori dall’asse orizzontale. Il suo riflesso R è alla stessa ascissa e all’ordinata opposta. PR è una corda verticale e incontra l’asse in H.

### explain
La riflessione lascia H fermo e conserva le lunghezze, quindi HP = HR. Sul cerchio unitario la mezza corda HP è il valore assoluto del seno. Per il segno, guarda se P sta sopra o sotto l’asse.

## section wheel
title: La ruota panoramica

Una ruota ha il raggio di 10 metri e il centro a 12 metri da terra. La cabina parte a destra, a 12 metri, e si muove verso l’alto in senso antiorario.

## question cabin
Quando la ruota ha girato di 30°, a quanti metri da terra sei?

### answer
A 17 metri. Il calcolo è 12 + 10 × sin 30° = 12 + 10 × 0,5 = 17.

## question reverse-cabin

Se parti dallo stesso punto e fai invece 30° in senso orario, a quanti metri da terra arrivi?

### answer
A 7 metri, perché 12 + 10 × sin (−30°) = 12 − 5 = 7. Anche partendo dal lato sinistro e girando di +30° arriveresti a 7 metri.
