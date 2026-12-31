<!--
Testo italiano della lezione sui triangoli iperbolici. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
α, β e γ sono gli angoli in A, B e C; T il triangolo, T₁ e T₂ le due parti in cui lo taglia AD.
-->

# Triangoli iperbolici

## entry defect
title: Difetto di un triangolo
search: difetto; difetto angolare; area del triangolo iperbolico; triangolo iperbolico; piano iperbolico

Per un triangolo iperbolico finito e non degenere, 180° meno la somma degli angoli. A curvatura fissata il difetto è proporzionale all’area.

## entry hyperbolic-angle-sum
title: Somma degli angoli nel piano iperbolico
search: somma degli angoli; triangolo iperbolico; geometria iperbolica; meno di 180

Nel piano iperbolico la somma degli angoli di un triangolo è sempre minore di 180°.

## given triangle
title: il triangolo

ABC è finito e non degenere. D sta strettamente fra B e C sul segmento geodetico BC.

## assumption area
title: l’area è proporzionale al difetto

Usiamo il teorema dell’area come risultato aggiuntivo. A curvatura −1 l’area in unità quadrate è il difetto espresso in radianti.

## section situation
title: Situazione

Sei piastrelle triangolari equilaterali si incontrano in un vertice: sei settori da 60° fanno un giro. Se le piastrelle fossero sette, quanti gradi dovrebbe occupare ciascun settore?

## section try-it
title: Provalo

Ritaglia sette triangoli equilateri identici di cartoncino. Unisci i lati adiacenti attorno allo stesso vertice, senza sovrapporre le facce. Prima di chiudere il giro con l’ultimo pezzo, prevedi che forma prenderà.

### explain
Cinque facce lasciano una lacuna se le appoggi sul tavolo. Sei coprono 360°. Sette danno 420° e la carta deve uscire dal piano. Ciascun angolo sulla carta resta 60°. Nella figura iperbolica, invece, ciascuna piastrella dà 360°/7, circa 51,43°, e le sette coprono il giro nel piano iperbolico.

## question seventh
flat: Resta piatto
dome: Diventa una cupola
ruffle: Si increspa

Che cosa fa il foglio?

### answer
Si increspa: sette angoli da 60° fanno 420°, più di un giro. Con cinque, invece, verrebbe una cupola.

Nel piano iperbolico ne stanno sette, distesi e senza buchi, come nella figura. Sono tutti uguali, anche se sulla mappa i lati esterni sono curvi. Ma gli angoli non sono più di 60°: ognuno è un settimo di giro, circa 51,4°.

## section grow
title: Un triangolo dentro l’altro

Parti da ABC. Tieni A fisso e prolunga i due lati da A fino a D ed E al doppio delle rispettive distanze. Quale triangolo contiene l’altro?

### explain
Il triangolo ADE contiene ABC, quindi ha area maggiore. Per isolare l’effetto dell’area, confronta le somme sotto questa figura. Poi fai una [prova libera](#/hyperbolic-triangles/statement): allontanare i vertici fra loro può anche appiattire un triangolo e ridurne l’area.

## question larger-sum
up: Aumenta
same: Resta uguale
down: Diminuisce

Passando da ABC al triangolo che lo contiene strettamente, che cosa fa la somma degli angoli?

### answer
Diminuisce: alla stessa curvatura, una maggiore area corrisponde a un maggiore difetto rispetto a 180°.

## section statement
title: Quello che manca è l’area

In un triangolo iperbolico finito e non degenere la somma degli angoli è minore di 180°. Sottraila da 180° per ottenere il **difetto angolare**. A curvatura fissata, un difetto doppio corrisponde a un’area doppia.

### explain
La figura esprime il difetto in gradi. Per ricavare l’area con la curvatura −1 usata qui, converti il difetto in radianti. L’area si esprime in unità quadrate.

### more
Sulla [sfera](#/spherical-triangles/statement) si misura invece l’eccesso sopra 180°. Il confronto dipende dalla [curvatura](#/curvature/definition).

## question missing
Un triangolo del piano iperbolico ha gli angoli di 50°, 60° e 40°. Quanti gradi misura il suo difetto?

### answer
50 + 60 + 40 = 150°, e 180 − 150 = 30°.

## section proof
title: Il difetto si somma

Taglia il triangolo in due. Qui dimostriamo che la somma dei difetti dei pezzi è uguale al difetto iniziale. Il teorema che lega il difetto all’area entra come risultato aggiuntivo.

## step cut
title: Taglia il triangolo

Per il postulato I unisci A a D, interno al lato BC. Il raggio AD è interno all’angolo in A, quindi α₁ + α₂ = α. I raggi da B verso D e da C verso D seguono i lati originali e conservano gli altri due angoli.

## step foot
title: I due angoli in D

DB e DC partono in direzioni opposte lungo BC. Per I.13, ADB e ADC sono supplementari. Allontana D dalla posizione iniziale per vedere che possono essere diversi pur sommando 180°.

## step add
title: Somma i due difetti

I due triangoli hanno in tutto gli angoli di T, più i due in D, che fanno 180°. Quindi alle loro due somme, per arrivare a 360°, manca quanto manca a T per arrivare a 180°. Il difetto di T₁ più quello di T₂ fa il difetto di T. Trascina D: il totale non cambia.

### explain
**Il conto, piano.** Gli angoli dei due triangoli, insieme, fanno α + β + γ + 180°. Se non mancasse niente farebbero 360°, cioè 180° per ognuno. Quindi manca 360 − (α + β + γ + 180), che è 180 − (α + β + γ): il difetto di T.

**L’errore da evitare.** Dimenticare i 180° in D. Se li salti, il conto non torna.

## step area
title: Che cosa sappiamo dell’area

Il taglio ha dimostrato l’additività del difetto. La positività viene dalla somma minore di 180°. La congruenza conserva gli angoli. Per trasformare il difetto in area usiamo a parte il teorema indicato nelle fonti.

### explain
Con curvatura −1, la conversione in radianti dà il valore numerico dell’area in unità quadrate.

## section largest
title: Il triangolo più grande

Ogni vertice finito contribuisce un angolo positivo. Il difetto del triangolo finito è quindi strettamente minore di 180°.

### explain
A, B e C sono maniglie. Indicano le direzioni dal centro verso gli estremi ideali I, J e K. Devono indicare tre direzioni distinte. Se due si sovrappongono, manca un triangolo con tre vertici ideali distinti e la figura mantiene l’ultima posizione valida.

### more
Avvicinando i vertici a tre punti ideali distinti, gli angoli tendono a zero. Il triangolo ideale di quelle direzioni ha area π nelle unità del modello.

## question how-large
endless: Cresce senza limite
limit: Non supera un certo limite

Quale possibilità resta per l’area dei triangoli con vertici finiti, anche se i lati possono essere molto lunghi?

### answer
È strettamente minore di π. Il valore π appartiene al triangolo ideale con tre estremi distinti.

## section no-models
title: Niente modellini

In ABC e ADE i due lati che partono da A seguono gli stessi raggi. AD e AE sono lunghi il doppio di AB e AC. L’apertura in A è la stessa.

### explain
ADE contiene ABC e ha più area. Il suo difetto è maggiore, perciò la somma degli angoli alla base diminuisce.

### more
Un teorema distinto dice che due triangoli iperbolici con uguali angoli corrispondenti sono congruenti. La stessa area da sola determina soltanto la somma degli angoli. Per esempio, un triangolo equilatero con angoli di 360°/7 ha lato circa 1,09, in qualunque posizione.

## question double-sides
same: È la stessa
larger: Aumenta
smaller: Diminuisce

Che cosa fa la somma in D ed E rispetto alla somma in B e C?

### answer
Diminuisce. L’angolo in A resta fermo e l’aumento del difetto riguarda la somma degli altri due. La conclusione non stabilisce come cambi ciascuno separatamente.

## section circles
title: Cerchi che esplodono

I cerchi disegnati hanno raggi intrinseci 1, 2, 3 e 4. Confronta le loro circonferenze in unità di lunghezza.

### explain
- Raggio 1: circa 7,38.
- Raggio 2: circa 22,79, pari a 3,09 volte la precedente.
- Raggio 3: circa 62,94, pari a 2,76 volte la precedente.
- Raggio 4: circa 171,47, pari a 2,72 volte la precedente.

Il moltiplicatore cambia. Per raggi grandi si avvicina al numero e, circa 2,718.

### more
Confronta due dischi di raggio 9 e 10. Quale frazione del **disco finale** sta fuori dal disco di raggio 9? Dividi la differenza delle aree per l’area di raggio 10. In geometria euclidea è 19%. Qui è circa 63,2%.

La circonferenza è 2π × senh r. Il seno iperbolico è senh r = (eʳ − e⁻ʳ)/2. Per raggi piccoli la circonferenza si avvicina a 2πr.

## question how-long
same: Circa 63
ten-times: Circa 630
thousand-times: Circa 69.000

Quale stima si avvicina di più alla circonferenza per raggio 10?

### answer
Circa 69.000. La formula dà circa 69.198 unità, contro circa 63 nel piano euclideo.

## section paper
title: Dove lo ritrovi

Conta i vertici a 1, 2, 3 o più passi dal centro. Ogni passo segue il lato di una piastrella. Usa sempre il cammino con meno passi. Con sette piastrelle per vertice, i primi tre anelli hanno 7, 21 e 56 vertici.

### explain
Nel dettaglio P ha due vicini più interni, U e V. Q ne ha uno solo, V. P e Q sono vicini sullo stesso anello. Il triangolo esterno sul loro lato ha un vertice R che appartiene all’anello successivo ed è condiviso da entrambi. Nel reticolo ci sono due vicini sul proprio anello, uno o due più interni e tutti gli altri all’esterno.

Ogni lato del secondo anello dà un vertice condiviso nel terzo. Nel terzo ci sono quindi 21 vertici con due vicini più interni e 35 con uno. Al primo gruppo restano 3 lati verso fuori, al secondo 4. Togli dal conto i 56 vicini esterni contati due volte, uno per ciascun lato del terzo anello.

## question next-ring
seventy-seven: 77
one-hundred: 100
one-forty-seven: 147

Con sette triangoli per vertice, quanti punti ci sono a quattro passi dal centro?

### answer
147. Il conto è 21 × 3 + 35 × 4 − 56. Con sei triangoli per vertice il quarto anello ne ha 24. Qui conti passi discreti sugli spigoli. Per le circonferenze precedenti misuravi una lunghezza continua.
