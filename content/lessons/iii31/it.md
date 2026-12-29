<!--
Testo italiano della lezione III.31. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
BC è il diametro, E il centro, A il punto sulla circonferenza; α e β sono gli angoli in B e in C.
-->

# L’angolo nel semicerchio

## entry semicircle-angle
title: L’angolo nel semicerchio (III.31)
search: semicerchio; angolo retto; diametro; Talete; teorema di Talete; triangolo inscritto; III.31

Se unisci un punto della circonferenza, distinto dai due estremi di un diametro, a entrambi gli estremi, ottieni un angolo retto.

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

Segui ciascun lato del foglio dentro il piatto fino al punto in cui esce. Segna le due uscite X e Y e uniscile con la riga. Il segmento XY è una **corda**: unisce due punti del bordo.

### explain
Conta una cosa sola: la punta del foglio deve stare *sul* bordo del piatto, non dentro e non fuori. Come giri il foglio non importa, purché i due lati attraversino il piatto.

Un foglio di carta ha gli angoli retti. È l’unico strumento che usi, oltre alla riga.

## question through-what
centre: Dal centro
edge: Vicino al bordo
anywhere: Ogni volta in un posto diverso

Da dove passa la linea che hai disegnato?

### answer
Dal centro. La corda che passa per il centro si chiama [diametro](#/figures/circle). Prova a cambiare anche le uscite. Più avanti vedrai perché funziona.

## section running-point
title: Un punto che corre

BC è un diametro. Ripassa con il dito il bordo da B a C da una parte, poi dall’altra. Ciascun tratto di circonferenza è un **arco**. Sul piatto, colora la regione fra uno di questi archi e BC: è un **semicerchio**.

Trascina A lungo uno dei due archi e confronta le aperture prima di leggere la misura.

### explain
Quando A corre lungo il bordo, un lato si accorcia e l’altro si allunga. Le due direzioni cambiano tutte e due.

Per capire che cosa succede all’angolo non guardare quanto sono lunghi i lati: guarda solo l’apertura fra loro.

### more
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

Se unisci un punto della circonferenza, distinto dai due estremi di un diametro, a entrambi gli estremi, ottieni un angolo retto.

Si dice che l’angolo è **nel semicerchio**, perché il diametro e i due lati stanno in una delle due metà del cerchio.

### explain
BC deve essere un diametro. A può stare su entrambi gli archi. Se A raggiunge B o C, uno dei lati scompare e non c’è un angolo da misurare. Il disegno conserva l’ultima posizione valida.

### more
Euclide confronta anche una corda BC che non passa dal centro. Dal bordo puoi andare da B a C per un arco più lungo o per uno più corto. Se A sta sul più lungo l’angolo è acuto, se sta sul più corto è ottuso.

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
E è fra B e C, quindi AE passa all’interno dell’angolo BAC. Sommiamo le due parti per la seconda nozione comune. Una è uguale ad α in B e l’altra a β in C.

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
La prima nozione comune dà l’uguaglianza perché i due angoli valgono la stessa somma. AB e AF sono semirette opposte e AC è il lato comune. Per la definizione di angolo retto, le due aperture adiacenti uguali sono rette.

L’angolo dentro e quello fuori si dividono la retta BF in parti uguali: ognuno è metà di mezzo giro. Se vuoi dirlo in gradi, 180 diviso 2 fa 90.

## section inside-outside
title: Dentro e fuori

Sulla stessa linea che parte da B ci sono tre punti: G è dentro il cerchio, A è sul bordo, H è fuori. Trascina A.

### explain
I tre angoli guardano tutti lo stesso segmento, BC. Cambia solo il posto da cui lo guardano: più vicino, sul bordo, più lontano.

Qui il diametro BC è già noto. Cerca che cosa cambia passando da G ad A e poi a H. Nel problema del foglio, invece, conoscerai l’angolo e dovrai ancora stabilire se la corda è un diametro.

### more
Nell’ordine B, G, A, H, l’angolo BGC è esterno al triangolo GAC. Per la I.16 è maggiore dell’angolo GAC, che coincide con BAC ed è retto. Nel triangolo AHC è invece BAC l’angolo esterno. Per la stessa I.16 supera AHC, che coincide con BHC. Perciò in H l’angolo è acuto. Il confronto richiede triangoli con tre punti distinti e non allineati.

## question obtuse-one

Uno di questi tre angoli è ottuso. Qual è?

### answer
Quello in G, dentro il cerchio. Quello in A è retto, e quello in H, fuori, è acuto.

## section whose
title: È di Talete?

*Tradizione.* Una testimonianza tarda attribuita a Panfila lega il risultato a Talete. Le fonti antiche tramandano anche un’attribuzione a Pitagora. Heath e Molinsky discutono l’incertezza del racconto.

### more
*Storia documentata.* Aristotele discute perché l’angolo nel semicerchio è retto nella `Metafisica` e negli `Analitici secondi`. Iwata esamina i due passi e le loro possibili letture.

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
Maggiore di 90°: è la metà della somma, che supera 180°. Trascina A e controlla. Poi guarda il disco, dove succede il contrario.

## scene sphere
title: Sfera

Il cerchio è disegnato sulla sfera. Usiamo il tratto più breve del cerchio massimo da B a C, con E fra i due estremi e B e C non agli antipodi. α e β insieme superano 90°.

## scene disk
title: Disco

La mappa del piano iperbolico. Qui gli angoli in B e in C, presi insieme, non arrivano a 90°.

## section centre
title: Il centro del tavolo

Qui ci sono due fogli. Trascina P o Q per spostare una punta lasciando fisse le sue uscite. Trascina X o Z per cambiare la coppia di uscite e la direzione del diametro.

### explain
Sul piatto conosciamo l’angolo retto XPY. Dimostriamo che XY è un diametro. Servono due uscite distinte dalla punta: se P coincide con X o Y, uno dei lati dell’angolo manca e il disegno conserva l’ultima posizione valida. Lo stesso vale per Q con Z e W.

Prova a sovrapporre i due diametri. Anche scambiando le uscite, la stessa retta non individua un incrocio unico. Cerca invece due direzioni per far comparire M, il centro.

### more
**Perché la corda è un diametro.** Per ragionare, immagina il diametro che parte da X e chiama Y′ il suo altro estremo. Se Y′ fosse P, la perpendicolare a XP per P toccherebbe il bordo solo in P (III.16). Il lato PY invece ha una seconda uscita.

Con P distinto da X e Y′, la III.31 dà l’angolo retto XPY′. Per P passa una sola retta perpendicolare a XP: sullo stesso lato di XP due direzioni rette coinciderebbero (altrimenti una sarebbe una parte dell’altra pur avendo la stessa apertura), e sui due lati sono opposte. Dunque PY e PY′ stanno sulla stessa retta. Questa incontra il bordo al massimo due volte. Una volta è P, quindi Y e Y′ coincidono. La corda XY è proprio quel diametro. Nel [confronto con G e H](#/iii31/inside-outside) il diametro era un dato, qui è la conclusione.

Se puoi costruire un punto medio, basta anche un solo diametro. Se il cerchio è troppo grande per il foglio, puoi costruire l’angolo retto con la [corda del 3, 4, 5](#/i48/cord).

## question how-many

Se puoi soltanto intersecare le rette dei diametri, quanti diametri distinti ti servono per trovare il centro?

### answer
Ne servono 2. Ogni diametro passa per il centro e due rette distinte hanno al massimo un punto in comune: il loro incrocio è proprio il centro.
