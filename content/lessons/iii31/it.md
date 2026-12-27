<!--
Testo italiano della lezione III.31. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
BC è il diametro, E il centro, A il punto sulla circonferenza; α e β sono gli angoli in B e in C.
-->

# L’angolo nel semicerchio

## entry semicircle-angle
title: L’angolo nel semicerchio (III.31)
search: semicerchio; angolo retto; diametro; Talete; teorema di Talete; triangolo inscritto; III.31

Se unisci un punto di una circonferenza ai due estremi di un diametro, ottieni un angolo retto.

## given diameter
title: il diametro

Un cerchio di centro E, con un diametro BC e un punto A sulla circonferenza, diverso da B e da C.

## section situation
title: Situazione

Devi fare un buco proprio al centro di un tavolo rotondo, per infilarci l’ombrellone.

Il centro però non è segnato. Hai solo una matita, una riga e un foglio di carta.

### explain
Il centro ha la stessa distanza da tutti i punti del bordo. Cercarlo a occhio, o spostando il metro avanti e indietro, richiede molte prove.

Sarebbe meglio avere delle linee che passano di sicuro dal centro. Ma per tracciarle sembra di doverlo già conoscere.

## section try-it
title: Provalo

Prendi un piatto di carta. Appoggia un foglio in modo che un suo angolo stia proprio sul bordo.

I due lati del foglio attraversano il piatto e ne escono in due punti. Segnali, poi uniscili con la riga.

### explain
Conta una cosa sola: la punta del foglio deve stare *sul* bordo del piatto, non dentro e non fuori. Come giri il foglio non importa, purché i due lati attraversino il piatto.

Un foglio di carta ha gli angoli retti. È l’unico strumento che usi, oltre alla riga.

## question through-what
centre: Dal centro
edge: Vicino al bordo
anywhere: Ogni volta in un posto diverso

Da dove passa la linea che hai disegnato?

### answer
Dal centro, ogni volta. Quella linea è un diametro. Prova con un altro angolo del foglio, in un altro punto del bordo.

## section running-point
title: Un punto che corre

BC è un diametro del cerchio. Il punto A sta sulla circonferenza, unito a B e a C.

Trascina A lungo il bordo e guarda l’angolo.

### explain
Quando A corre lungo il bordo, un lato si accorcia e l’altro si allunga. Le due direzioni cambiano tutte e due.

Per capire che cosa succede all’angolo non guardare quanto sono lunghi i lati: guarda solo l’apertura fra loro.

### more
Il diametro divide il cerchio in due metà uguali: ognuna si chiama **semicerchio**. A può stare sull’una o sull’altra.

Un altro punto che corre su un cerchio, seguito questa volta con i numeri: [Un punto che gira](#/unit-circle).

## question how-it-changes
narrower: Si stringe
never: Non cambia mai
wider: Si allarga

Come cambia l’angolo in A, quando A si avvicina a B?

### answer
Non cambia mai: misura sempre 90°. I due lati si inclinano, ma si inclinano insieme.

## section statement
title: Enunciato

Se unisci un punto di una circonferenza ai due estremi di un diametro, ottieni un angolo retto.

Si dice che l’angolo è **nel semicerchio**, perché il diametro e i due lati stanno in una delle due metà del cerchio.

### explain
Le condizioni sono due. BC deve passare dal centro, cioè essere un diametro. E A deve stare sulla circonferenza. Se ne manca una, l’angolo in generale non è retto.

Non importa invece *dove* sta A, né quanto è grande il cerchio. Trascina A: i due lati cambiano, l’angolo retto resta.

### more
Euclide aggiunge che cosa succede se BC non è un diametro. Se A sta sull’arco più lungo l’angolo è acuto, se sta su quello più corto è ottuso.

Però anche allora, finché A resta sullo stesso arco, l’angolo [non cambia](#/sines/running).

## section why
title: Due triangoli isosceli

Unisci A con il centro E. I segmenti EA, EB ed EC sono raggi, quindi sono uguali.

Ci sono allora due triangoli isosceli, e in ciascuno gli angoli alla base sono uguali: due α e due β.

### explain
Il centro è il punto che fa funzionare tutto. Da E partono tre raggi: due formano il diametro, il terzo va in A e taglia in due il triangolo.

L’angolo in A viene diviso in due pezzi. Il pezzo dalla parte di B è uguale all’angolo in B, perché il triangolo ha due lati uguali: è la I.5. Dalla parte di C succede lo stesso.

## question alpha-and-beta

I tre angoli del triangolo grande sono α, β e, in A, α + β. Insieme fanno 180°. Quanti gradi fa α + β?

### answer
Fa 90. Contando tutto ci sono due α e due β, che insieme fanno 180°. Quindi un α e un β ne fanno la metà, e quello è l’angolo in A.

## section proof
title: La dimostrazione di Euclide

Euclide parte dagli stessi due triangoli, ma non conta i gradi. Mostra che l’angolo in A è uguale a quello che gli sta accanto.

### explain
Per Euclide un angolo è retto quando è uguale a quello che gli sta accanto, sulla stessa retta. È la definizione, e non parla di 90°.

Quindi il piano è questo: costruire l’angolo accanto a quello in A, e mostrare che i due sono uguali. Per confrontarli si usa una terza cosa, gli angoli in B e in C presi insieme.

## step three-radii
title: Tre raggi

Unisci A con il centro E. EA, EB ed EC sono uguali: sono tutti raggi dello stesso cerchio.

### explain
B, C e A stanno tutti e tre sulla circonferenza, quindi hanno la stessa distanza da E. Per B e C non è una sorpresa: il punto E sta a metà del diametro. La cosa nuova è EA, che è lungo come gli altri due dovunque si trovi A.

## step two-pairs
title: Due coppie di angoli

I triangoli EAB ed EAC sono isosceli. Gli angoli alla base sono uguali: α nel primo, β nel secondo.

### explain
In ogni triangolo i lati uguali sono i due raggi, e la base è il lato che non passa da E. Nel triangolo EAB la base è AB, quindi gli angoli uguali sono quelli in A e in B. Nel triangolo EAC la base è AC, e sono quelli in A e in C.

I due triangoli di solito hanno forma diversa, quindi α e β sono diversi. Diventano uguali solo quando A è a metà del semicerchio.

## step whole-angle
title: L’angolo intero

L’angolo BAC è fatto di un α e di un β. È quindi uguale agli angoli in B e in C, presi insieme.

### explain
Il raggio EA cade fra i due lati, e divide l’angolo BAC in due parti. Una è uguale ad α, che si trova anche in B. L’altra è uguale a β, che si trova anche in C.

L’angolo in A vale quindi quanto gli altri due insieme. È una proprietà rara: in un triangolo qualsiasi non succede.

## step outside
title: Fuori dal triangolo

Prolunga BA fino a F. FAC è un angolo esterno del triangolo ABC: anche lui è uguale agli angoli in B e in C, presi insieme.

### explain
È la I.32: l’angolo esterno è uguale ai due interni lontani. L’angolo FAC sta fuori, accanto a quello in A, e i due lontani sono proprio quelli in B e in C.

Così abbiamo due angoli diversi, uno dentro e uno fuori, che valgono la stessa somma.

## step so-right
title: Due angoli uguali

Gli angoli BAC e FAC sono uguali e stanno uno accanto all’altro, sulla retta BF. Per definizione sono retti.

### explain
Due cose uguali alla stessa cosa sono uguali fra loro. Qui la cosa in comune è la somma degli angoli in B e in C.

L’angolo dentro e quello fuori si dividono la retta BF in parti uguali: ognuno è metà di mezzo giro. Se vuoi dirlo in gradi, 180 diviso 2 fa 90.

## section inside-outside
title: Dentro e fuori

Sulla stessa linea che parte da B ci sono tre punti: G è dentro il cerchio, A è sul bordo, H è fuori. Trascina A.

### explain
I tre angoli guardano tutti lo stesso segmento, BC. Cambia solo il posto da cui lo guardano: più vicino, sul bordo, più lontano.

Finora abbiamo dimostrato che dal bordo l’angolo è retto. Resta da sapere se può esserlo anche da un altro posto. Se fosse così, il trucco del foglio non sarebbe sicuro.

### more
G sta fra B e A. L’angolo BGC è esterno al triangolo GAC, quindi è maggiore dell’angolo in A (I.16), che è retto. Per H è il contrario.

Quindi l’angolo è retto **solo** sul bordo. È per questo che l’angolo del foglio trova sempre un diametro.

## question obtuse-one

Uno di questi tre angoli è ottuso. Qual è?

### answer
Quello in G, dentro il cerchio. Quello in A è retto, e quello in H, fuori, è acuto.

## section whose
title: È di Talete?

*Tradizione.* Si racconta che il primo a scoprirlo sia stato Talete. Ma lo dice solo Panfila, circa 700 anni dopo di lui. Altri lo attribuivano a Pitagora, e per Heath il nome di Talete è più che dubbio.

### more
*Storia documentata.* Il teorema è più antico di Euclide: ne parla già Aristotele, che chiede due volte *perché* l’angolo nel semicerchio è retto.

## section other-spaces
title: In altri spazi

I primi tre passi della dimostrazione valgono anche su una sfera e nel piano iperbolico: l’angolo in A è uguale agli altri due, presi insieme.

### explain
Il cerchio e il suo centro ci sono in tutti e tre gli spazi. Anche i raggi sono uguali, e la I.5 vale ancora. Per questo l’inizio della dimostrazione non cambia.

L’angolo in A continua a valere quanto gli altri due insieme. Quello che cambia è *quanto* vale questa somma: dipende da quanto fanno i tre angoli di un triangolo.

### more
Il quarto passo usa la I.32, sull’angolo esterno, e quella vale solo nel piano. La somma dei tre angoli è due volte l’angolo in A. Sulla sfera supera 180°, quindi l’angolo in A supera 90°. Nel piano iperbolico non ci arriva.

Perché sulla sfera la somma supera 180°: [Triangoli sulla sfera](#/spherical-triangles/statement). Perché nel piano iperbolico non ci arriva: [Triangoli iperbolici](#/hyperbolic-triangles/statement).

## question on-a-ball
acute: Minore di 90°
still-right: Sempre di 90°
obtuse: Maggiore di 90°

Sulla sfera la somma degli angoli di un triangolo supera 180°. Com’è allora l’angolo in A?

### answer
Maggiore di 90°: è la metà della somma, che supera 180°. Trascina i punti e controlla. Poi guarda il disco, dove succede il contrario.

## scene sphere
title: Sfera

Il cerchio è disegnato sulla sfera, con il diametro lungo un cerchio massimo. α e β insieme superano 90°.

## scene disk
title: Disco

La mappa del piano iperbolico. Qui gli angoli in B e in C, presi insieme, non arrivano a 90°.

## section centre
title: Il centro del tavolo

L’angolo del foglio, appoggiato sul bordo, dà un diametro. Qui ci sono due fogli: trascina P e Q.

### explain
Qui l’enunciato si usa al contrario. Non partiamo da un diametro per trovare un angolo retto: partiamo dall’angolo retto del foglio, con la punta sul bordo, e troviamo un diametro.

Un diametro passa dal centro, ma da solo non dice in quale punto. Bisogna sapere dove, lungo la linea.

### more
Funziona con un piatto, un tavolo, un’aiuola rotonda. Se il cerchio è troppo grande per un foglio, l’angolo retto si può fare con la corda del 3, 4, 5.

## question how-many

Il centro sta su ogni diametro. Quanti diametri diversi devi disegnare, come minimo, per trovarlo?

### answer
Ne bastano 2: il centro è il punto in cui si incrociano.
