<!--
Testo italiano della lezione su Euclide nel piano iperbolico. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
θ è l'angolo alterno in P; γ è l'angolo nel semicerchio; α quello del triangolo di corda.
-->

# Euclide nel piano iperbolico

## entry euclid-hyperbolic
title: Geometria iperbolica e Euclide
search: Euclide iperbolico; geometria iperbolica; I.28; I.29; geometria assoluta; geometria neutra

Nel piano iperbolico valgono i primi quattro postulati di Euclide e tutte le proposizioni del primo libro fino alla I.28, che non usano il quinto. Quelle che lo usano, dalla I.29 in poi, possono cambiare.

## section situation
title: Situazione

Torna nel mondo che si rimpicciolisce verso il bordo. Una scuola di laggiù riceve una copia degli *Elementi* di Euclide. I ragazzi leggono una proposizione alla volta e la controllano con riga e compasso.

Quante pagine dovranno strappare?

### explain
Gli *Elementi* sono costruiti come una torre: ogni proposizione si appoggia a quelle di sotto, e tutte ai postulati. Se un postulato non vale, non crolla per forza tutto: cadono, o cambiano, solo i piani che si appoggiano lì.

Quindi non serve ricontrollare ogni pagina da capo. Basta sapere, per ognuna, se da qualche parte ha usato il quinto postulato. È il lavoro che facciamo in questa lezione.

### more
Quel mondo è il [piano iperbolico](#/hyperbolic-plane), quello in cui per un punto passano almeno due parallele a una retta.

## section try-it
title: Provalo

Traccia una retta, e altre due che la tagliano ad angolo retto, in due punti diversi. Sul foglio non si incontrano mai. Sulla sfera, come due meridiani, si incontrano ai poli.

### explain
Le due rette formano con la prima angoli alterni uguali, tutti e due retti. È proprio il caso della I.27, che promette: allora sono parallele. Qui la promessa è mantenuta, sulla sfera no.

Attento però a non leggerci troppo. «Parallele» vuol dire che non si incontrano, non che restano alla stessa distanza. Queste due sono [ultraparallele](#/hyperbolic-parallels/two-kinds), e il pezzo di retta che le unisce è la loro perpendicolare comune.

## question do-they-meet
once: In un punto
twice: In due punti
never: Mai

E nel piano iperbolico?

### answer
Mai, come sul foglio. Trascina M e Q quanto vuoi. C’è però una differenza: qui le due rette si allontanano l’una dall’altra, da tutte e due le parti. Sono vicine solo lungo la retta che le taglia.

## section postulates
title: I postulati, letti qui

I primi quattro postulati valgono tutti, senza eccezioni. Il quinto no.

Sulla sfera era diverso: lì anche i primi tre avevano bisogno di qualche condizione.

### explain
Un postulato è una richiesta: «concedimi che si possa fare questo». Per controllarlo si guarda se in quel mondo si può fare davvero. Le rette, qui, sono gli archi che arrivano al bordo ad angolo retto, e i diametri: sono loro che devono obbedire, non le linee che sembrano dritte sulla mappa.

Che i primi quattro reggano, e il quinto no, è il fatto più importante. Se il quinto si potesse ricavare dai primi quattro, qui dovrebbe valere. Non vale: quindi nessuno potrà mai ricavarlo.

Come si traducono queste frasi in frasi su cerchi e rette del foglio: [Perché ci si può fidare](#/consistency/proof).

### more
**1.** Fra due punti passa una retta, e una sola.

**2.** Una retta si può prolungare senza fine. Sulla mappa sembra fermarsi al bordo, ma il bordo è infinitamente lontano.

**3.** Si può tracciare una circonferenza con qualunque centro e raggio.

**4.** Gli angoli retti sono tutti uguali, perché una figura si può spostare e ribaltare senza deformarla.

**5.** Due rette tagliate da una terza, con gli angoli interni da una parte minori di due retti, dovrebbero incontrarsi da quella parte. Qui possono non incontrarsi mai.

## section equilateral
title: La prima proposizione

È la I.1: due circonferenze di raggio AB, una con centro in A e una con centro in B. Dove si incrociano c’è C, e ABC ha i lati uguali. Sulla sfera la costruzione riusciva solo se A e B non erano troppo lontani.

### explain
Perché qui riesce sempre? Lontano da A e da B c’è sempre altro spazio: le circonferenze possono crescere quanto vuoi, e quella di centro A passa dentro e fuori da quella di centro B. Sulla sfera lo spazio finisce, e oltre un certo punto le circonferenze tornano a stringersi.

C’è un dettaglio che nel piano non si vede. Lì tutti i triangoli equilateri hanno la stessa forma, con angoli di 60°. Qui la forma cambia con la grandezza: con il lato lungo 1 gli angoli sono di circa 53°, con il lato lungo 2 di circa 38°. La costruzione è la stessa, il triangolo no.

## question always-built
always: Sempre
not-too-far: Solo se A e B non sono troppo lontani

E nel piano iperbolico, quando riesce?

### answer
Sempre. Allontana A e B quanto vuoi: le due circonferenze si incontrano. I lati sono uguali, anche se la mappa rimpicciolisce quelli vicini al bordo. Gli angoli però non sono di 60°: più il triangolo è grande, più sono stretti.

## section up-to-28
title: Ventotto pagine intatte

Euclide usa il quinto postulato per la prima volta nella I.29. Le prime ventotto proposizioni si appoggiano solo agli altri quattro, e a quello che si dimostra con loro. Quindi valgono tutte anche qui.

Restano la I.4 e la I.5, sui triangoli uguali e sugli isosceli. Resta la I.15, sugli angoli opposti al vertice. Resta la I.16, sull’angolo esterno, che sulla sfera cadeva. E resta la I.27: angoli alterni uguali danno rette parallele.

### explain
È strano che il postulato più discusso resti in disparte così a lungo. La I.27 e la I.28 parlano già di parallele, ma in una direzione sola: *se* gli angoli sono giusti, *allora* le rette non si incontrano. Per questo il quinto postulato non serve.

Serve per tornare indietro: sapere che le rette non si incontrano, e ricavarne gli angoli. Una frase e la sua inversa sembrano dire la stessa cosa, ma sono due affermazioni diverse. Qui la prima è vera e la seconda è falsa.

### more
La geometria che si fa senza usarlo né negarlo vale nel piano e nel piano iperbolico: ogni suo teorema è vero due volte.

## section i29
title: La prima pagina da correggere

La I.29 dice il contrario della I.27: se due rette sono parallele, una terza che le taglia forma angoli alterni uguali. La retta per P e quella per A e B non si incontrano: si avvicinano solo all’infinito, in I. La terza retta passa per P e taglia l’altra ad angolo retto.

### explain
Rileggi le due frasi. La I.27: angoli alterni uguali, dunque parallele. La I.29: parallele, dunque angoli alterni uguali. Nella figura le rette sono parallele e gli angoli sono diversi: la I.27 non è smentita, perché non dice niente di questo caso. La I.29 sì.

Il quinto postulato si vede fallire proprio qui. Dalla parte di I i due angoli interni sono θ e un angolo retto, e fanno insieme meno di 180°. Il postulato direbbe che le rette si incontrano da quella parte. Invece si avvicinano soltanto.

## question alternate-equal
equal: Sì, sono uguali
different: No, sono diversi

I due angoli alterni, quello in P e quello in Q, sono uguali?

### answer
No. Quello in Q è di 90°, θ è più piccolo: è l’[angolo di parallelismo](#/hyperbolic-parallels/angle). Le due rette sono parallele, ma gli alterni non sono uguali. Per questo la I.29 ha bisogno del quinto postulato.

## section changed
title: Le altre pagine da correggere

Cambiano le proposizioni che si appoggiano alla I.29. La I.32: la somma degli angoli di un triangolo è [minore di 180°](#/hyperbolic-triangles/statement). La I.47: il teorema di Pitagora vale solo quasi, per triangoli piccoli.

E la III.31? Nel piano di Euclide l’angolo nel semicerchio, con il vertice C sulla circonferenza, è retto.

### explain
Cambiare non vuol dire diventare falso a caso: ogni proposizione cambia in un modo preciso, sempre dalla stessa parte. Gli angoli di un triangolo fanno *meno* di 180°, l’angolo nel semicerchio è *meno* di un retto.

Con Pitagora l’ipotenusa è *più lunga* del previsto. Con i cateti di 3 e 4, nel piano l’ipotenusa è 5; qui è circa 6,3. Con cateti dieci volte più corti, 0,3 e 0,4, è circa 0,505 invece di 0,5: quasi giusta. La regola che vale qui è in [Pitagora in tre spazi](#/cosines/three-spaces).

Il motivo è uno solo. La I.29 serve per la somma degli angoli, e la somma degli angoli serve per quasi tutto il resto: se cambia lei, cambia tutto quello che le sta sopra.

### more
Il ragionamento è metà di quello di Euclide. OA, OB e OC sono raggi, quindi ci sono due triangoli isosceli, e l’angolo in C è la somma di quelli in A e in B. Questo resta vero. Ma i tre angoli insieme fanno meno di 180°, e l’angolo in C ne è la metà.

## question semicircle-angle
greater: Più grande di 90°
right: Di 90°, come nel piano
smaller: Più piccolo di 90°

E nel piano iperbolico, com’è γ?

### answer
Più piccolo di 90°, ovunque metti C. Trascinalo lungo la circonferenza. Se fai il cerchio più grande, γ si stringe ancora; se lo fai piccolissimo, si avvicina a 90°.

## section wallis
title: L’idea di Wallis

*Storia documentata.* Nel Seicento John Wallis dimostrò il quinto postulato partendo da un’idea che sembra innocua: di ogni triangolo se ne può fare uno simile, con gli stessi angoli, grande quanto si vuole.

Il ragionamento è giusto, ma l’idea di partenza vale quanto il postulato. Nel piano iperbolico i triangoli simili di grandezza diversa [non esistono](#/hyperbolic-triangles/no-models).

### explain
Quando [ingrandisci una foto](#/similarity) con due dita, tutto diventa più grande e gli angoli restano gli stessi. Ci sembra ovvio, ed è la stessa cosa che chiedeva Wallis.

Nel piano iperbolico non si può. Se allunghi i lati, gli angoli si stringono: un triangolo grande e uno piccolo non hanno mai la stessa forma. Non è un difetto della macchina fotografica, è lo spazio. Quindi l’idea di Wallis non può venire dai primi quattro postulati, che lì valgono tutti.

### more
Senza il quinto postulato non puoi fare una mappa in scala, un modellino, una fotografia ingrandita: le forme e le grandezze sono legate. Che nel nostro mondo si possa è un altro modo di dire il quinto postulato. Ce ne sono parecchi: [Il quinto travestito](#/fifth-postulate).

## section rope
title: Dove lo ritrovi

Per segnare un angolo retto per terra puoi usare una [corda divisa in 3, 4 e 5 parti](#/i48). Funziona grazie alla I.48, che viene dal teorema di Pitagora.

### explain
La corda non ha niente di sbagliato: i tre lati sono proprio di 3, 4 e 5 parti. È la I.48 che qui non vale, perché è sorella della I.47. Per avere un angolo retto con i cateti di 3 e 4 parti ci vorrebbe un lato più lungo di 5; con 5 sole parti il triangolo si chiude prima, e l’angolo resta stretto.

Ecco dunque la risposta alla domanda iniziale. Le pagine fino alla I.28 restano al loro posto. Quelle che usano il quinto postulato non sono da buttare: sono da correggere, e la correzione è tanto più piccola quanto più è piccola la figura.

## question rope-angle
right: Retto lo stesso
narrower: Più stretto di un retto
wider: Più largo di un retto

Con la stessa corda, nel piano iperbolico, che angolo viene?

### answer
Più stretto, ed è α. Trascina U per cambiare la lunghezza di una parte. Con parti lunghe 1 l’angolo è di circa 43°. Con parti lunghe 0,1 è quasi 89°. Se il tuo mondo è molto grande rispetto alla corda, non ti accorgi di niente: la geometria di Euclide è quella che si vede da vicino.
