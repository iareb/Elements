<!--
Testo italiano della lezione I.15. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
α sono i due angoli a sinistra e a destra, β quelli sopra e sotto.
-->

# Angoli opposti al vertice

## entry vertical-angles
title: Angoli opposti al vertice (I.15)
search: angoli al vertice; rette che si incrociano; rette incidenti; I.15

Se due rette si incrociano, gli angoli che stanno uno di fronte all’altro sono uguali.

## given crossing-lines
title: due rette che si incrociano

I segmenti AB e CD si tagliano nel punto E.

## section situation
title: Situazione

Apri un paio di forbici. Da una parte del perno si aprono le lame, dall’altra i manici.

Non puoi aprire le lame tenendo chiusi i manici. I due angoli sono legati: ma quanto?

### explain
I due pezzi delle forbici sono rigidi: ognuno è lama da una parte del perno e manico dall’altra. Quando giri un manico, la sua lama gira con lui.

Quindi l’angolo davanti e quello dietro cambiano insieme. Resta da capire se sono proprio uguali, o se uno cresce più in fretta dell’altro.

## section try-it
title: Provalo

Metti due matite una sull’altra, a croce, sopra un foglio. Tienile ferme con un dito dove si incrociano, e segna i bordi. Hai quattro angoli.

Gira una matita: due angoli si allargano, gli altri due si stringono.

### explain
Guarda un angolo e i suoi due vicini. Se lui si allarga, tutti e due i vicini si stringono: la stessa matita che apre da una parte chiude dall’altra.

Quello di fronte invece si allarga con lui. Puoi controllarlo con un foglietto: ricopia un angolo, ritaglialo e appoggialo su quello opposto.

## question handles
less: Meno di 40°
same: 40°
more: Più di 40°

Immagina forbici fatte di due aste dritte. Le lame formano un angolo di 40°. Che angolo formano i manici?

### answer
40°, lo stesso. Le aste sono dritte, quindi se una gira di un po’ da una parte, gira di altrettanto dall’altra.

## section half-turn
title: Due angoli vicini

Guarda i due angoli segnati. Stanno dalla stessa parte di AB, uno accanto all’altro: insieme formano mezzo giro.

### explain
AB è dritto. Se ti metti in E, guardi verso A e poi ti giri fino a guardare verso B, hai fatto mezzo giro. Il segmento EC spezza quel mezzo giro in due parti: i due angoli segnati.

Trascina C. Una parte cresce, l’altra cala, ma la somma resta la stessa. Per questo basta conoscerne una.

## question neighbour

L’angolo α misura {AEC}. Quanto misura l’angolo con il punto interrogativo?

### answer
Mezzo giro è 180°, quindi misura 180° − α, cioè {CEB}. I valori sono arrotondati al grado, perciò la tua risposta può differire di 1.

## section statement
title: Enunciato

Se due rette si incrociano, gli angoli che stanno uno di fronte all’altro sono uguali: nella figura i due α fra loro, e i due β fra loro. Si chiamano **angoli opposti al vertice**.

Puoi vederlo girando la figura di mezzo giro intorno a E: ogni retta torna su se stessa, e ogni angolo finisce su quello di fronte.

### explain
Quattro angoli, ma due sole misure. Anzi, una: se conosci α conosci anche β, perché insieme fanno mezzo giro. Un solo angolo decide tutto l’incrocio.

Attenzione a non confondere le coppie. Due angoli **vicini** fanno insieme 180°, e di solito sono diversi. Due angoli **opposti** sono uguali. Le due cose coincidono solo quando le rette si incrociano ad angolo retto.

### more
Trascina A o C: gli angoli cambiano, ma restano uguali a due a due.

## section proof
title: Perché vale

Euclide non gira la figura. Confronta gli angoli vicini, che insieme fanno 180°.

### explain
L’idea è scegliere un angolo che sia vicino a tutti e due quelli da confrontare. Con ognuno dei due fa mezzo giro. Allora i due non possono essere diversi: a tutti e due manca la stessa cosa per arrivare a 180°.

## step first-half-turn
title: Lungo CD

AE arriva su CD e forma due angoli vicini, α e β. Insieme fanno mezzo giro: α + β = 180°.

### explain
AE si appoggia su CD nel punto E. I due angoli α e β riempiono tutto quello che c’è da una parte di CD, senza buchi e senza sovrapporsi. Per questo la loro somma è mezzo giro: è la I.13.

### more
Euclide non usa i gradi: dice che i due angoli insieme valgono due angoli retti.

## step second-half-turn
title: Lungo AB

Anche DE arriva su AB e forma due angoli vicini: β e quello con il punto interrogativo. Insieme fanno di nuovo 180°.

### explain
È la stessa osservazione, ma questa volta la retta che fa da base è AB. L’angolo β è sempre lui: prima stava accanto ad α, adesso sta accanto all’angolo che non conosciamo.

## step same-sum
title: Due somme uguali

Le due somme sono uguali, perché tutte e due fanno 180°. E l’angolo β sta in tutte e due.

### explain
Metti le due somme una sotto l’altra:

α + β = 180°

β + ? = 180°

Non abbiamo misurato niente. Sappiamo solo che i due totali sono uguali, e che un pezzo è lo stesso.

## step take-away
title: Togli β

Togli β dalle due somme. Quello che resta è uguale: l’angolo con il punto interrogativo è un altro α.

### explain
È come avere due piatti della bilancia in equilibrio, con lo stesso peso su tutti e due. Se togli quel peso da una parte e dall’altra, l’equilibrio resta. È la terza nozione comune: se da cose uguali togli cose uguali, i resti sono uguali.

Non importa quanto è grande β. Per questo il risultato vale per ogni incrocio.

## step other-pair
title: L’altra coppia

Con lo stesso ragionamento, partendo da un altro angolo, sono uguali anche i due β.

### explain
Adesso l’angolo in comune è un α. Insieme a uno dei due β fa mezzo giro, e insieme all’altro anche. Togli α dalle due somme, e restano i due β, uguali.

Non è una dimostrazione nuova: è la stessa, con le lettere scambiate.

## section who-proved-it
title: Chi l’ha dimostrato

*Tradizione.* Secondo Eudemo, citato da Proclo, il primo a scoprire questo teorema fu Talete. La dimostrazione rigorosa però la dà Euclide.

### more
È un buon esempio della differenza fra accorgersi di una cosa e dimostrarla. Con le forbici in mano lo vedono tutti; per dire perché succede sempre servono la I.13 e le nozioni comuni.

## section other-spaces
title: In altri spazi

La dimostrazione usa solo angoli intorno a un punto. Non parla di parallele, né di lunghezze.

### explain
Rileggi i passi. Abbiamo usato che una retta, vista da un suo punto, divide il giro in due metà. E abbiamo sommato e tolto angoli. Sono cose che succedono tutte intorno a E, senza guardare lontano.

Uno spazio curvo è diverso dal piano quando ci si allontana. Intorno a un punto solo, gli angoli si sommano nello stesso modo.

### more
Anche il mezzo giro funziona in tutti e due gli spazi: intorno a un punto qualsiasi, ogni «retta» che passa di lì torna su se stessa.

Sulla sfera questa proposizione serve a misurare l'area dei triangoli: [Triangoli sulla sfera](#/spherical-triangles/proof).

## scene disk
title: Disco

Le rette del piano iperbolico appaiono come archi. Nel punto E gli angoli di fronte sono uguali.

## scene sphere
title: Sfera

Due cerchi massimi si incrociano in E. Anche qui gli angoli di fronte sono uguali.

## question where-it-holds
everywhere: In tutti e due
disk-only: Solo nel piano iperbolico
plane-only: In nessuno dei due

Gli angoli opposti al vertice sono uguali anche nel piano iperbolico e sulla sfera?

### answer
In tutti e due. Scegli lo spazio qui sopra, trascina i punti e controlla.

## section again
title: Dove lo ritrovi

Vuoi misurare l’angolo fra due muri di una casa, ma da dentro non si può entrare. Da fuori tendi due corde, ognuna lungo un muro, e le fai proseguire oltre lo spigolo.

### explain
Le corde devono proseguire dritte: è tutto lì. Se una corda piega sullo spigolo, l’angolo fuori non è più l’opposto di quello dentro.

C’è anche un’altra strada: prolungare un muro solo, e misurare l’angolo vicino. Poi però bisogna toglierlo da 180°.

## question corner-of-a-house

Oltre lo spigolo le due corde formano un angolo di 105°. Quanti gradi misura l’angolo fra i due muri?

### answer
105°. Le corde proseguono dritte i due muri, quindi i due angoli sono opposti al vertice. Nessuno ha dovuto entrare.
