<!--
Testo italiano della lezione sulla coerenza della geometria iperbolica. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Il bordo del disco ha centro in O; K è il centro dell'arco che fa da retta; R è il punto fuori dal bordo legato a P da OP · OR = OT².
-->

# Perché ci si può fidare

## entry model
title: Se regge Euclide, regge anche il piano iperbolico
search: contraddizione; coerenza; modello; dizionario; Beltrami

Il disco si costruisce dentro il piano di Euclide, con cerchi e rette. Per questo una contraddizione nella geometria iperbolica sarebbe anche una contraddizione in quella di Euclide.

## given two-points
title: due punti dentro il bordo

P e Q sono due punti dentro il bordo del disco, non allineati con il centro O.

## section situation
title: Situazione

Scrivi i numeri da 1 a 9 su nove foglietti. Si gioca in due: a turno ognuno prende un numero. Vince chi per primo ha in mano tre numeri che sommati fanno 15.

Fai una partita con qualcuno, oppure da solo, giocando per tutti e due.

### explain
Non è facile. Devi tenere a mente le tue somme e quelle dell’altro, e trovare in tempo il numero da portargli via.

Eppure questo gioco lo conosci già, con un altro nome. Alla fine della lezione lo ritroverai, e giocarlo diventerà semplicissimo.

L’idea è questa: **la stessa cosa si può raccontare in due lingue**. Se fra le due c’è un dizionario, quello che sai in una lo sai anche nell’altra.

## section on-paper
title: Un disegno sul foglio

Nel piano iperbolico succedono cose strane, e viene un dubbio: siamo sicuri che prima o poi non si contraddica?

Per rispondere partiamo da un disegno di Euclide. C’è un cerchio di centro O, che chiamiamo **bordo**, e c’è un arco che lo attraversa ad angolo retto.

### explain
In T si incontrano due raggi: OT, del bordo, e KT, dell’arco. Formano un angolo retto, ed è questo che vuol dire «i due cerchi si tagliano ad angolo retto».

Trascina T lungo il bordo. Poi trascina K lungo la retta tratteggiata, che tocca il bordo in T senza attraversarlo: l’arco cambia, l’angolo retto resta.

Più K è lontano da T, più l’arco si raddrizza. Il caso limite è un diametro.

Fin qui solo cerchi, rette e angoli: niente che Euclide non conoscesse.

## section dictionary
title: Lo stesso disegno, in un’altra lingua

Tieni la parte dell’arco che sta dentro il bordo, e cambia le parole. Quello che sul foglio era un arco adesso si chiama **retta**: è la retta del piano iperbolico per A e B.

### explain
Ecco il dizionario: prima la parola del piano iperbolico, poi che cosa vuol dire sul foglio.

**Punto**: un punto dentro il bordo. Quelli sul bordo non contano.

**Retta**: la parte interna di un cerchio che taglia il bordo ad angolo retto, oppure un diametro.

**Angolo**: l’angolo fra le due curve, cioè fra le loro tangenti. È quello che si vede.

**Distanza**: non quella del righello. Si calcola con un’altra regola, e cresce senza limite verso il bordo.

Nelle spiegazioni ci sono solo parole di Euclide. Del piano iperbolico non è rimasto niente.

## question straight-chord
yes: Sì, è un segmento dritto
no: No

Sul foglio, con il righello, tracci dentro il bordo una linea dritta che **non** passa per il centro. Nel dizionario è una retta del piano iperbolico?

### answer
No. Taglia il bordo, ma non ad angolo retto. Nel dizionario le uniche linee dritte che valgono come rette sono i diametri.

## section proof
title: Tradurre il primo postulato

Il primo postulato dice che per due punti passa una retta. Tradotto con il dizionario diventa: **per due punti dentro il bordo passa un cerchio che taglia il bordo ad angolo retto**.

Adesso è una frase di Euclide, e si dimostra con riga e compasso.

### explain
È il cuore della lezione. Non ci fidiamo di come appare la mappa: prendiamo una frase, la traduciamo parola per parola, e la dimostriamo nel piano che conosciamo.

Se P e Q sono allineati con il centro O è già tutto fatto: la retta è il diametro. Resta il caso in cui non lo sono.

Puoi trascinare P e Q, tenendoli dentro il bordo.

## step partner
title: Un compagno per P

In P alza la perpendicolare a OP, fino al bordo in T. In T alza la perpendicolare a OT: incontra la retta OP in R, fuori dal bordo. Allora il rettangolo di lati OP e OR è grande quanto il quadrato su OT.

### explain
Il triangolo OTR ha l’angolo retto in T, e TP è perpendicolare al lato lungo OR. È la figura di Pitagora: [il quadrato su un lato corto](#/i47/proof/left-side) è uguale al rettangolo fatto dal lato lungo e dal suo pezzo vicino. Qui il lato corto è OT, il pezzo è OP.

In breve OP · OR = OT². Più P è vicino al bordo, più R gli è vicino, dall’altra parte. Se P va verso il centro, R scappa lontano.

## step centre
title: Il cerchio per tre punti

Trova il punto K alla stessa distanza da P, Q e R: sta sulla perpendicolare a metà di PR e su quella a metà di PQ. Il cerchio di centro K passa per tutti e tre.

### explain
Chi sta sulla perpendicolare a metà di un segmento ha la stessa distanza dai due estremi: lo dice la I.4, con i due triangoli ai lati.

Le due perpendicolari si incontrano, perché P, Q e R non sono allineati. Se lo fossero, Q starebbe sulla retta OP, e quel caso lo abbiamo già messo da parte.

## step crossing
title: Taglia il bordo ad angolo retto

Il cerchio passa per P, che è dentro il bordo, e per R, che è fuori: quindi lo attraversa. Chiama V uno dei punti d’incontro. L’angolo OVK è retto.

### explain
M è a metà di PR, e in M c’è un angolo retto. Usiamo la I.47 due volte.

Nel triangolo OMK: OK² = OM² + KM². Nel triangolo PMK: KP² = PM² + KM². Se togli la seconda dalla prima, KM² sparisce: OK² − KP² = OM² − PM².

OM² − PM² è (OM − PM) · (OM + PM), cioè OP · OR. Per il primo passo è OT², e OT è un raggio del bordo, come OV. Anche KP e KV sono raggi dello stesso cerchio. Quindi OK² = OV² + KV².

Per la I.48, il triangolo OVK ha l’angolo retto in V.

## step only-one
title: Ce n’è uno solo

Ogni cerchio che passa per P e taglia il bordo ad angolo retto passa anche per R. Se passa pure per Q, il suo centro è alla stessa distanza da P, Q e R: è K, e il cerchio è quello.

### explain
Perché deve passare per R? È il conto di prima, fatto al contrario. Se l’angolo con il bordo è retto, la differenza OK² − KP² è per forza OT². Allora l’altro punto in cui il cerchio incontra la retta OP sta a una distanza da O che, moltiplicata per OP, dà OT². Quel punto è R.

E K è uno solo, perché due rette diverse si incontrano in un punto solo.

Fatto: «per due punti passa una retta, e una sola» vale nel piano iperbolico. Non perché lo vediamo sulla mappa, ma perché la sua traduzione è un teorema di Euclide.

## section the-others
title: Gli altri postulati

Anche gli altri si traducono, uno per uno. Prendi il terzo: con qualunque centro e raggio si può tracciare un cerchio. Che forma ha, sul foglio, un cerchio del piano iperbolico?

### explain
**Il terzo.** Sul foglio è ancora un cerchio vero, tutto dentro il bordo. Solo il centro non sta in mezzo: trascina C e guarda. La parte vicina al bordo è disegnata più piccola.

**Il secondo.** Una retta si può prolungare quanto si vuole: sul foglio l’arco si ferma al bordo, ma con la distanza del dizionario il bordo non si raggiunge mai.

**Il quarto.** Gli angoli sono quelli del foglio, e lì gli angoli retti sono tutti uguali.

**Il quinto.** La sua traduzione è falsa. Per un punto fuori da un arco passano tanti archi che non lo toccano: li hai visti [nel disco delle fondamenta](#/foundations/in-the-disk).

### more
Che valgano i primi quattro e non il quinto l’abbiamo già [letto sulla mappa](#/euclid-in-the-hyperbolic-plane/postulates). Qui cambia il perché: ogni frase, tradotta, è una frase su cerchi e rette del foglio.

Per il secondo e il terzo riportiamo il risultato dalle fonti, senza rifare i conti sulla distanza.

## question where-centre
middle: Un cerchio, con il centro in mezzo
nearer-edge: Un cerchio, con il centro spostato verso il bordo
nearer-centre: Un cerchio, con il centro spostato verso il centro del disco

Come appare sul foglio un cerchio del piano iperbolico?

### answer
Un cerchio, con il centro spostato verso il bordo. Dalla parte del bordo le stesse lunghezze sono disegnate più corte.

## section argument
title: Una contraddizione viaggia

Immagina che qualcuno trovi una contraddizione nella geometria iperbolica: un ragionamento giusto che dimostra una cosa e anche il suo contrario.

Traducilo con il dizionario, riga per riga. Diventa un ragionamento giusto su cerchi e rette del foglio.

### explain
Ogni regola di partenza del piano iperbolico, tradotta, è un teorema di Euclide. L’abbiamo dimostrato per il primo postulato. Ogni passo del ragionamento resta un passo valido, perché la logica non cambia quando si cambiano le parole.

Quindi non serve controllare uno per uno i teoremi del piano iperbolico, che sono infiniti. Basta controllare le regole di partenza e il dizionario.

## question what-falls
only-one: Cade solo la geometria iperbolica
both: Cade anche la geometria di Euclide
neither: Non cade nessuna delle due

Che cosa succede se nella geometria iperbolica c’è una contraddizione?

### answer
Cade anche quella di Euclide, perché la traduzione della contraddizione vive sul suo foglio. **Se ti fidi di Euclide, devi fidarti anche del piano iperbolico.**

## section how-far
title: Che cosa abbiamo dimostrato, e che cosa no

Non abbiamo dimostrato che la geometria iperbolica è senza contraddizioni. Abbiamo dimostrato che lo è **se** lo è quella di Euclide. Stanno in piedi insieme.

### explain
Da qui segue anche un’altra cosa. Il quinto postulato non si può ricavare dagli altri quattro. Se si potesse, varrebbe anche nel disco, dove gli altri quattro valgono e lui no.

E chi garantisce per Euclide? Si può fare lo stesso gioco un’altra volta. Hilbert traduce i punti in coppie di numeri: una contraddizione nella geometria diventerebbe una contraddizione nell’aritmetica. A un certo punto, però, da qualche parte bisogna cominciare a fidarsi.

## section history
title: Storia

*Storia documentata.* Il primo a dimostrarlo fu forse Nikolaj Lobačevskij. Più tardi Eugenio Beltrami diede una dimostrazione più pulita, costruendo il piano iperbolico dentro quello di Euclide: un modello, come il nostro disco.

### explain
L’idea del modello era già di Lobačevskij, ma al contrario: dentro lo spazio iperbolico aveva trovato una superficie su cui vale la geometria di Euclide.

Per il suo sistema di assiomi Hilbert ripete l’argomento nello spazio. Prende l’interno di una sfera fissa e chiama «punti», «rette» e «piani» solo quello che sta lì dentro.

## section same-game
title: Dove lo ritrovi

Torna ai nove foglietti, e mettili così. In ogni riga, in ogni colonna e nelle due diagonali la somma fa 15.

### explain
Conta le terne di numeri diversi, da 1 a 9, che sommati fanno 15. Sono otto. E in questo quadrato le file da tre sono otto: tre righe, tre colonne, due diagonali. Sono proprio le stesse.

Quindi prendere un numero è mettere un segno in una casella, e fare 15 è fare tris. **Il gioco dei foglietti è il tris, detto in un’altra lingua.** Chi non perde mai a tris non perde mai nemmeno qui.

È quello che abbiamo fatto con il disco: una cosa nuova, tradotta in una che conosciamo bene.

## question winning-move
Hai già preso il 2 e il 5. Quale numero ti fa vincere? Toccalo nel quadrato.

### answer
L’8, perché 2 + 5 + 8 = 15. Nel quadrato è la diagonale: è un tris.
