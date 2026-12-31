<!--
Testo italiano della lezione su Euclide nel piano iperbolico. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
θ è l'angolo alterno in P; γ è l'angolo nel semicerchio; α quello del triangolo di corda.
-->

# Euclide nel piano iperbolico

## entry euclid-hyperbolic
title: Geometria iperbolica e Euclide
search: Euclide iperbolico; geometria iperbolica; I.28; I.29; geometria assoluta; geometria neutra

Il piano iperbolico soddisfa le ipotesi condivise della geometria neutra. La I.27–28 resta valida. La conclusione sugli angoli alterni della I.29 e il quinto postulato hanno controesempi.

## section situation
title: Situazione

Una classe nel [piano iperbolico](#/hyperbolic-plane/two-parallels) riceve una copia degli Elementi. Per un punto esterno a una retta trova molte rette disgiunte. Come deve controllare le pagine del libro?

### explain
Distingui tre casi: l’argomento funziona ancora, l’argomento dipende da una premessa da rivedere, oppure esiste un controesempio alla conclusione. Sapere che una prova usa il quinto postulato ti dice dove controllare. Per concludere che il risultato è falso, cerca un controesempio.

## section try-it
title: Provalo

Le rette in M e Q sono perpendicolari alla stessa trasversale. I due piedi sono distinti. Nel piano iperbolico le rette si incontrano?

### explain
In M prendi il raggio lungo la trasversale verso Q. In Q prendi quello verso M e il raggio perpendicolare dall’altro lato della trasversale. I due alterni interni sono retti: per I.27 le rette sono disgiunte. Inverti l’ordine dei piedi. La coppia segnata segue sempre i due versi interni e opposti.

Sono [ultraparallele](#/hyperbolic-parallels/two-kinds). MQ è la perpendicolare comune e la loro distanza minima. Sulla sfera veniva meno [il confronto con l’angolo esterno](#/euclid-on-the-sphere/what-falls).

## question do-they-meet
once: In un punto
twice: In due punti
never: Mai

Quante volte si incontrano le due perpendicolari distinte nel piano iperbolico?

### answer
Mai. Un incontro contraddirebbe la I.27 con questi due angoli alterni uguali.

## section postulates
title: I postulati, letti qui

I primi quattro postulati valgono in questo modello. Per il quinto puoi trovare angoli la cui somma è minore di 180° senza un incontro dalla parte indicata.

### explain
Per l’indipendenza serve un modello che soddisfi anche le ipotesi condivise su incidenza, ordine, congruenza e continuità. Il [modello del disco](#/consistency/proof) permette di verificarle. Sulla [sfera](#/euclid-on-the-sphere/postulates) cambia anche l’unicità di alcune rette, e il caso dei due angoli retti non soddisfa la premessa stretta del quinto.

### more
**1.** Per due punti distinti si può tracciare una retta. Qui è anche unica.

**2.** Puoi prolungare il segmento di qualunque distanza finita. I suoi due estremi ideali restano esclusi.

**3.** Puoi tracciare un cerchio per qualunque centro e raggio positivo finito. Il centro iperbolico può essere diverso dal centro disegnato.

**4.** Un movimento rigido allinea un punto e un raggio con un altro punto e un altro raggio. Una riflessione permette di scambiare i due versi intorno al raggio. Gli angoli retti corrispondono.

**5.** [Controlla il quinto](#/euclid-in-the-hyperbolic-plane/fifth-test): la somma è strettamente minore di 180° e le rette rimangono disgiunte.

## section equilateral
title: La prima proposizione

Per I.1, dati due punti distinti A e B, traccia i cerchi con centri A e B e raggio d = AB. Cerca un punto C comune.

### explain
Il cerchio intorno ad A contiene B, a distanza zero da B. Contiene anche il punto opposto a B attraverso A, che sta sulla stessa retta a distanza 2d da B. Su ciascuna metà del cerchio la distanza da B cambia con continuità. È questa ipotesi in più che garantisce un punto a distanza d su ciascuna metà. Al punto C scelto, AC = BC = AB per la costruzione con i raggi.

Con lato 1 gli angoli misurano circa 52,6°, con lato 2 circa 37,8°. Con A = B il raggio è zero e non si costruisce un triangolo.

## question always-built
always: Sempre
not-too-far: Solo se A e B non sono troppo lontani

E nel piano iperbolico, quando riesce?

### answer
Sempre. Allontana A e B quanto vuoi: le due circonferenze si incontrano. I lati sono uguali, anche se la mappa rimpicciolisce quelli vicini al bordo. Gli angoli però non sono di 60°: più il triangolo è grande, più sono stretti.

## section up-to-28
title: Gli argomenti fino alla I.28

Euclide usa per la prima volta il quinto postulato nella I.29. Gli argomenti precedenti si svolgono nel quadro di incidenza, ordine, congruenza e continuità condiviso dalla geometria neutra.

### explain
La I.27–28 ricava il parallelismo da condizioni sugli angoli. La clausola sugli alterni di I.29 parte da due rette disgiunte e conclude che gli angoli alterni sono uguali. Qui si possono controllare le due direzioni separatamente.

### more
Per esempio, nella I.15 due rette si incrociano. Le coppie di semirette opposte formano angoli piatti. Sottraendo l’angolo adiacente in comune si ottiene l’uguaglianza degli opposti al vertice.

## section i29
title: Confronta gli alterni

La retta per P verso I non incontra la retta AB nel piano. La trasversale PQ forma in P l’angolo QPI. In Q guarda PQ dal vertice Q e continua sulla retta di base **verso J**: l’angolo è PQJ.

### explain
QPI e PQJ sono alterni. Sono diversi, quindi la clausola della I.29 sugli alterni è falsa in questo esempio. La I.27 richiederebbe alterni uguali come ipotesi.

Per [controllare il quinto](#/euclid-in-the-hyperbolic-plane/fifth-test), cambia solo il raggio inferiore.

## question alternate-equal
equal: Sì, sono uguali
different: No, sono diversi

Gli alterni QPI e PQJ sono uguali?

### answer
No. PQJ è retto. Nella figura iniziale θ, l’[angolo di parallelismo](#/hyperbolic-parallels/angle), è circa 32,2°.

## section fifth-test
title: Controlla il quinto

Tieni QPI in P. In Q sostituisci il raggio verso J con il raggio **verso I**. PQI resta retto. Ora i due angoli sono interni dalla stessa parte.

### explain
All’inizio sommano circa 122,2°, quindi soddisfano la premessa «meno di 180°». Le rette, però, hanno in comune solo l’estremo ideale I, fuori dal piano. È un controesempio al quinto postulato.

[Torna agli alterni](#/euclid-in-the-hyperbolic-plane/i29) e confronta i raggi in Q. [Sulla sfera](#/euclid-on-the-sphere/postulates) i meridiani davano una somma di 180°, fuori dalla premessa. Puoi poi confrontare [il quarto angolo nelle tre geometrie](#/fifth-postulate/rectangle).

## section changed
title: Le altre pagine da controllare

Nei triangoli iperbolici non degeneri la somma è [minore di 180°](#/hyperbolic-triangles/statement). Con due cateti di 3 e 4, l’ipotenusa è circa 6,31. Con 0,3 e 0,4 è circa 0,505. La [regola iperbolica per i triangoli retti](#/cosines/three-spaces) permette questo confronto.

### explain
Per confrontare III.31, prendi C sulla circonferenza, distinto dai due estremi del diametro. Segui il raggio OC disegnato nella figura.

### more
OA = OC, quindi OAC = ACO. OB = OC, quindi OBC = OCB. In C il raggio divide l’angolo γ in queste due parti. Ne segue γ = α + β. Il triangolo ha somma 2γ < 180°, perciò γ < 90°. Per confrontare due raggi del cerchio, tieni fissa la direzione da O a C.

## question semicircle-angle
greater: Più grande di 90°
right: Di 90°, come nel piano
smaller: Più piccolo di 90°

E nel piano iperbolico, com’è γ?

### answer
Più piccolo di 90°, ovunque metti C. Trascinalo lungo la circonferenza. Se fai il cerchio più grande, γ si stringe ancora; se lo fai piccolissimo, si avvicina a 90°.

## section wallis
title: L’idea di Wallis

*Storia documentata.* Wallis partì dalla possibilità di costruire un triangolo simile con un fattore di scala positivo qualunque. Nel quadro della geometria neutra l’ipotesi è equivalente al quinto postulato.

### explain
Nel piano iperbolico due triangoli con gli stessi angoli corrispondenti sono [congruenti](#/hyperbolic-triangles/no-models). Puoi costruire una copia della stessa misura o ingrandire il disegno su uno schermo. Controlla in ciascun caso se sono cambiate le lunghezze **intrinseche**. [Il quinto travestito](#/fifth-postulate/equivalent).

## section rope
title: Dove lo ritrovi

Nel piano euclideo la [corda di 3, 4 e 5 parti](#/i48) produce un angolo retto. Qui fissa gli stessi cateti, 3 e 4 unità intrinseche, e confronta due aperture.

### explain
Con un retto il lato opposto misura circa 6,31. Per la stretta [regola della cerniera](#/i48/open-and-close), a due lati fissati un lato opposto più corto corrisponde a un angolo più piccolo. Quindi 5 dà un angolo acuto. A un decimo di scala lo scarto diventa più piccolo in questo esempio.

## question rope-angle
right: Retto lo stesso
narrower: Più stretto di un retto
wider: Più largo di un retto

Con la stessa corda, nel piano iperbolico, che angolo viene?

### answer
Più stretto, ed è α. Trascina U per cambiare la lunghezza di una parte. Con parti lunghe 1 l’angolo è di circa 43°. Con parti lunghe 0,1 è quasi 89°. Se il tuo mondo è molto grande rispetto alla corda, non ti accorgi di niente: la geometria di Euclide è quella che si vede da vicino.
