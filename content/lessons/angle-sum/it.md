<!--
Testo italiano della lezione su seno e coseno di una somma. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
P ha girato di α, Q di β. R è P riportato indietro di β, S è P mandato avanti di β.
-->

# Un giro dopo l’altro

## given two-turns
title: i due punti

Due punti P e Q sul cerchio di raggio 1. Partendo da E, P ha girato di α e Q di β.

## entry difference-cosine
title: Coseno di una differenza
search: coseno della differenza; cos (α − β); formule di sottrazione

cos (α − β) = cos α cos β + sin α sin β, per due angoli qualsiasi.

## entry sum-formulas
title: Seno e coseno di una somma
search: formule di addizione; seno della somma; coseno della somma; sin (α + β); cos (α + β)

sin (α + β) = sin α cos β + cos α sin β, e cos (α + β) = cos α cos β − sin α sin β.

## section situation
title: Situazione

La ruota panoramica fa uno scatto di 30° e si ferma. Poi ne fa un altro di 45°.

Dopo il primo scatto sei salito di sin 30°, cioè 0,5. Una ruota ferma che fa solo il secondo ti porterebbe a sin 45°, circa 0,71.

## question just-add
yes: Sì
no: No

Dopo tutti e due gli scatti, l’altezza è la somma, 0,5 + 0,71?

### answer
No. La somma fa 1,21, ma la ruota ha raggio 1: nessun punto è più in alto di 1. Le altezze non si sommano. Allora che cosa si fa?

## section two-turns
title: Gli angoli si sommano, le altezze no

P ha girato di α. S è dove arriva P girando ancora di β. In tutto S ha girato di α + β.

### explain
Trascina P: α cambia, β resta quello. S segue P, sempre alla stessa distanza.

Guarda le tre altezze sotto la figura. Quella di S, FS, non è la somma delle altre due. Il secondo scatto rende di più o di meno **a seconda di dove comincia**: se parti quasi in cima, girare ancora ti fa addirittura scendere.

Quindi per sapere dove arrivi non basta l’altezza di partenza. Serve anche quanto sei di lato. Nella regola che cerchiamo dovranno comparire tutti e due, seno e coseno.

## section proof
title: Dimostrazione

Cominciamo dalla differenza, che è più comoda. L’idea è misurare **la stessa distanza due volte**, in due modi diversi, e poi mettere uguali i due risultati.

## step two-points
title: Due punti sul cerchio

P ha girato di α, Q di β. Quindi conosciamo le loro coordinate: P è (cos α, sin α) e Q è (cos β, sin β).

### explain
È la [definizione di seno e coseno](#/unit-circle/definition), usata due volte. Fra i due punti c’è un angolo: α − β, quanto P è più avanti di Q.

Trascina P e Q dove vuoi. La dimostrazione non dipende da dove stanno.

## step from-coordinates
title: Prima misura: con le coordinate

Quanto è lungo PQ? QK è la differenza fra le x, KP la differenza fra le y. Con Pitagora:

PQ² = (cos α − cos β)² + (sin α − sin β)²

### explain
È la [distanza fra due punti](#/coordinates/distance). Le differenze possono essere negative, ma vanno al quadrato, e il segno sparisce.

## step open-squares
title: Mettere in ordine

Apri i due quadrati e metti insieme i pezzi. Resta

PQ² = 2 − 2 (cos α cos β + sin α sin β)

### explain
Il primo quadrato fa cos² α − 2 cos α cos β + cos² β. Il secondo fa sin² α − 2 sin α sin β + sin² β.

Ora cerca le coppie. cos² α + sin² α fa 1, [per Pitagora](#/unit-circle/pythagoras). Anche cos² β + sin² β fa 1. Ecco il 2.

Gli altri due pezzi hanno tutti e due un −2 davanti, e si raccolgono. L’errore più facile è dimenticarli, e scrivere che il quadrato di una differenza è la differenza dei quadrati.

## step turn-back
title: Girare tutto indietro

Gira il triangolo POQ intorno a O, indietro di β. Q finisce in E. P finisce in R, che ha girato di α − β.

### explain
Perché farlo? Perché E ha coordinate facilissime: (1, 0). La seconda misura sarà più corta della prima.

Girando, la figura non cambia forma. Euclide lo direbbe senza muovere niente, con la I.4: i lati OP, OQ, OR, OE sono tutti raggi, e l’angolo fra i primi due è uguale all’angolo fra gli altri due. Quindi PQ = ER.

## step again
title: Seconda misura: dopo il giro

R è (cos (α − β), sin (α − β)) ed E è (1, 0). Con lo stesso conto di prima:

ER² = 2 − 2 cos (α − β)

### explain
Per esteso: ER² = (cos (α − β) − 1)² + sin² (α − β).

Il primo quadrato fa cos² (α − β) − 2 cos (α − β) + 1. Il coseno al quadrato e il seno al quadrato, insieme, fanno 1. Con l’altro 1 fanno 2.

## step compare
title: Le due misure sono uguali

PQ ed ER sono lunghi uguale, quindi anche i due conti danno lo stesso numero. Togli 2 da tutte e due le parti e dividi per −2:

**cos (α − β) = cos α cos β + sin α sin β**

### explain
Non abbiamo mai detto quanto sono grandi α e β, né in che quadrante stanno P e Q. La regola vale per due angoli qualsiasi.

Il trucco è da ricordare più della formula: quando una lunghezza si può calcolare in due modi, i due risultati devono coincidere, e da lì esce qualcosa di nuovo.

## section others
title: Le altre tre

Dalla prima regola vengono tutte, senza altre figure.

**cos (α + β) = cos α cos β − sin α sin β**

**sin (α + β) = sin α cos β + cos α sin β**

**sin (α − β) = sin α cos β − cos α sin β**

### explain
**La somma.** Aggiungere β è come togliere −β. Metti −β al posto di β nella prima regola: [il coseno resta uguale e il seno cambia segno](#/unit-circle/below). Per questo compare un meno.

**Il seno.** Il seno di un angolo è [il coseno di quello che gli manca](#/unit-circle/diagonal) per arrivare a 90°. E 90° − (α + β) è uguale a (90° − α) − β: una differenza, quindi vale la prima regola.

Nel coseno i segni sono scambiati: somma a sinistra, meno a destra. Nel seno no. Se hai un dubbio, prova con un caso che conosci. Con β = 0 tutte e quattro devono ridare sin α o cos α.

### more
Con β uguale ad α si ottiene il doppio di un angolo: sin 2α = 2 sin α cos α, e cos 2α = cos² α − sin² α. Quindi raddoppiare l’angolo non raddoppia il seno: c’è di mezzo anche il coseno.

## question check-ninety
Prova la regola con α = 45° e β = 45°. Quanto viene cos α cos β − sin α sin β?

### answer
0. Seno e coseno di 45° sono uguali, quindi si toglie un numero da se stesso. E infatti cos 90° = 0.

## section ptolemy
title: Con le corde

Gli astronomi greci avevano già queste regole, senza le parole «seno» e «coseno».

### explain
*Storia documentata.* Tolomeo, l’astronomo greco, preparò una tabella delle **corde** di un cerchio. Divideva il cerchio in 360 gradi e il diametro in 120 parti.

Per riempire una tabella così serve un modo di passare da due angoli alla loro somma, e Tolomeo ce l’aveva. Lo diceva con le corde, non con il seno.

È lo stesso lavoro che fai tu quando da 30° e 45° ricavi 75°: pochi valori sicuri, e una regola per ottenere gli altri.

Che legame c’è fra una corda e un seno: [Il seno torna a casa](#/sines/back-to-chords).

## section two-clicks
title: I due scatti

Torniamo sulla ruota: uno scatto di 30°, poi uno di 45°. Ora sappiamo calcolare l’altezza.

Servono quattro numeri: sin 30° = 0,5 e cos 30° ≈ 0,87; sin 45° e cos 45° sono tutti e due ≈ 0,71.

## question seventy-five
Quanto vale sin 75°, con due cifre dopo la virgola?

### answer
Circa 0,97. Il conto è 0,5 · 0,71 + 0,87 · 0,71. Più di 0,71 e meno di 1, come deve essere: a 75° sei quasi in cima.
