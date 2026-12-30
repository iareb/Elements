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

## entry difference-sine
title: Seno di una differenza
search: seno della differenza; sin (α − β)

sin (α − β) = sin α cos β − cos α sin β, per due angoli qualsiasi.

## section situation
title: Situazione

Parti dal lato destro di una ruota di raggio 1, all’altezza del centro. Gira in senso antiorario di 30°, poi di altri 45°.

Il primo scatto porta l’ordinata a sin 30° = 0,5. In una prova separata, partendo di nuovo da destra, uno scatto di 45° porta l’ordinata a sin 45° = √2/2.

## question just-add
yes: Sì
no: No

Dopo tutti e due gli scatti, l’altezza è la somma, 0,5 + 0,71?

### answer
No. La somma 0,5 + √2/2 è circa 1,21 e supera la massima ordinata possibile, 1. Quindi la regola fallisce in generale. Se uno dei due scatti è nullo, la somma dà invece il valore giusto.

## section two-turns
title: Due scatti, ordinate diverse

P ha girato di α. S è dove arriva P girando ancora di β. In tutto S ha girato di α + β.

### explain
Trascina P: α cambia, β resta quello. S segue P, sempre alla stessa distanza.

La lettura sin β riguarda la prova isolata, che parte da E. Prova α = 30° e α = 150° lasciando β a 45°. P parte alla stessa ordinata, 0,5, ma S finisce a 75° nel primo caso e a 195° nel secondo. A 195° l’ordinata è negativa. FS è una lunghezza e vale il suo valore assoluto.

Quindi per sapere dove arrivi non basta l’altezza di partenza. Serve anche quanto sei di lato. Nella regola che cerchiamo dovranno comparire tutti e due, seno e coseno.

## section proof
title: Dimostrazione

**cos (α − β) = cos α cos β + sin α sin β**

Calcoliamo la stessa distanza in due modi e uguagliamo i risultati.

## step two-points
title: Due punti sul cerchio

P ha girato di α, Q di β. Quindi conosciamo le loro coordinate: P è (cos α, sin α) e Q è (cos β, sin β).

### explain
È la [definizione di seno e coseno](#/unit-circle/definition), usata due volte. Per portare il raggio da Q a P puoi girare di α − β. Il risultato può essere negativo e puoi aggiungere un giro completo senza cambiare l’arrivo.

Trascina P e Q dove vuoi. La dimostrazione non dipende da dove stanno.

## step from-coordinates
title: Prima misura: con le coordinate

K prende la x di P e la y di Q. QK misura il valore assoluto del cambiamento di x, KP quello del cambiamento di y. Con Pitagora:

PQ² = (cos α − cos β)² + (sin α − sin β)²

### explain
È la [distanza fra due punti](#/coordinates/distance). I quadrati eliminano il segno. Se una coordinata coincide basta il segmento nell’altra direzione. Se coincidono entrambe, la distanza è zero.

## step open-squares
title: Mettere in ordine

Apri i due quadrati e metti insieme i pezzi. Resta

PQ² = 2 − 2 (cos α cos β + sin α sin β)

### explain
Moltiplica (u − v)(u − v): ottieni u² − uv − vu + v², cioè u² − 2uv + v². Così il primo quadrato dà cos² α − 2 cos α cos β + cos² β e il secondo dà sin² α − 2 sin α sin β + sin² β.

Ora cerca le coppie. cos² α + sin² α fa 1, [per Pitagora](#/unit-circle/pythagoras). Anche cos² β + sin² β fa 1. Ecco il 2.

Raccogli −2 dai due prodotti. Controlla con u = 3 e v = 2: (3 − 2)² fa 1, mentre 3² − 2² fa 5.

## step turn-back
title: Girare tutto indietro

Ruota P e Q insieme intorno a O di −β. Q finisce in E e P in R. Partendo da E, il giro orientato che porta a R è δ = α − β.

### explain
E ha coordinate (1; 0), così il secondo conto è più semplice. La rotazione conserva la distanza, quindi PQ = ER. Quando i due triangoli esistono, puoi anche usare la I.4: i quattro lati che partono da O sono raggi e le due aperture comprese sono uguali.

Quando P e Q coincidono, PQ ed ER valgono 0. Se sono opposti, entrambi i segmenti sono diametri e valgono 2. In questi due casi basta confrontare i segmenti.

## step again
title: Seconda misura: dopo il giro

R è (cos (α − β), sin (α − β)) ed E è (1, 0). Con lo stesso conto di prima:

ER² = 2 − 2 cos (α − β)

### explain
Per esteso: ER² = (cos (α − β) − 1)² + sin² (α − β).

Il primo quadrato fa cos² δ − 2 cos δ + 1. Cos² δ e sin² δ insieme fanno 1. Con l’altro 1 fanno 2.

### more
Prova α = 30° e β = 75°. Il giro δ è −45° (↻ in senso orario), quindi R è sotto l’asse. Un giro di 315° (↺ in senso antiorario) arriva allo stesso punto. +45° dà la stessa apertura di 45° e lo stesso coseno, ma arriva sopra l’asse, con seno opposto. Confronta il [giro completo nel grafico](#/waves/drawing).

## step compare
title: Le due misure sono uguali

PQ ed ER sono lunghi uguale, quindi anche i due conti danno lo stesso numero. Togli 2 da tutte e due le parti e dividi per −2:

**cos (α − β) = cos α cos β + sin α sin β**

### explain
Se P e Q coincidono, i due membri della formula valgono 1. Se sono opposti, l’uno ha le coordinate opposte dell’altro, quindi il membro di destra vale −(cos² α + sin² α) = −1, come il coseno di mezzo giro. I giri completi lasciano le coordinate invariate.

Il trucco è da ricordare più della formula: quando una lunghezza si può calcolare in due modi, i due risultati devono coincidere, e da lì esce qualcosa di nuovo.

## section others
title: Le altre tre

Dalla prima regola vengono tutte, senza altre figure.

**cos (α + β) = cos α cos β − sin α sin β**

**sin (α + β) = sin α cos β + cos α sin β**

**sin (α − β) = sin α cos β − cos α sin β**

### explain
**La somma.** Aggiungere β è come togliere −β. Metti −β al posto di β nella prima regola: [il coseno resta uguale e il seno cambia segno](#/unit-circle/below). Per questo compare un meno.

**Il seno della somma.** Per lo [scambio di coordinate](#/unit-circle/diagonal), sin (α + β) = cos ((90° − α) − β). La formula della differenza dà cos (90° − α) cos β + sin (90° − α) sin β. Sostituisci cos (90° − α) con sin α e sin (90° − α) con cos α.

**Il seno della differenza.** Nella formula appena ottenuta sostituisci β con −β. Cos (−β) = cos β, quindi il primo prodotto resta uguale. Sin (−β) = −sin β, quindi cambia segno solo il secondo. Con β = 0 ritrovi sin α. Per controllare un segno confronta anche cos (45° + 45°) = 0 e cos (45° − 45°) = 1.

### more
Con β uguale ad α si ottiene il doppio di un angolo: sin 2α = 2 sin α cos α, e cos 2α = cos² α − sin² α. Quindi raddoppiare l’angolo non raddoppia il seno: c’è di mezzo anche il coseno.

## question check-ninety
Prova la regola con α = 45° e β = 45°. Quanto viene cos α cos β − sin α sin β?

### answer
0. Seno e coseno di 45° sono uguali, quindi si toglie un numero da se stesso. E infatti cos 90° = 0.

## section ptolemy
title: Con le corde

Individua PQ. Il segmento che unisce due punti distinti della circonferenza si chiama **corda**. Muovi P e Q e guarda come cambia la sua lunghezza.

### explain
La formula della differenza confronta il quadrato di questa corda prima e dopo una rotazione. Due raggi opposti danno la corda più lunga, il diametro.

Che legame c’è fra una corda e un seno: [Il seno torna a casa](#/sines/back-to-chords).

## section two-clicks
title: I due scatti

Torniamo sulla ruota: uno scatto di 30°, poi uno di 45°. Ora sappiamo calcolare l’altezza.

Usa i valori esatti. Sin 30° = 1/2, cos 30° = √3/2, e sin 45° e cos 45° valgono √2/2.

## question seventy-five
Quanto vale sin 75°, con due cifre dopo la virgola?

### answer
Sin 75° = (1/2)(√2/2) + (√3/2)(√2/2) = (√2 + √6)/4. Questo vale circa 0,9659258. Arrotonda solo alla fine: 0,97.
