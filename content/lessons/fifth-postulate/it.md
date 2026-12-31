<!--
Testo italiano della lezione sulle frasi che valgono quanto il quinto postulato. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Nella dimostrazione la retta data passa per Q e R, PM è la perpendicolare a PQ in P, PH un'altra retta per P; δ è l'angolo fra PM e PH.
-->

# Il quinto travestito

## entry equivalent
title: Frasi equivalenti
search: equivalente; equivalenti; rettangolo; Playfair; tre punti; Legendre

Due frasi sono **equivalenti** se, dati gli altri postulati, da ciascuna si può dimostrare l’altra. «Per un punto passa una sola parallela», «la somma degli angoli di un triangolo è 180°» ed «esiste un rettangolo» sono equivalenti al quinto postulato.

## given angle-sum
title: la somma è 180°

In ogni triangolo gli angoli fanno insieme 180°. Qui non è un teorema: è la frase da cui partiamo.

## section situation
title: Situazione

Prendi un foglio e una squadra. Disegna un lato, e ai suoi estremi due lati perpendicolari. Su uno dei due scegli un punto, e da lì traccia un’altra perpendicolare, fino a chiudere la figura.

Hai usato la squadra tre volte. Il quarto angolo non l’hai scelto tu: viene da sé.

### explain
Prova a misurarlo: è retto, o quasi, se hai la mano ferma. Nessuno se ne stupisce. È un rettangolo, e i rettangoli sono fatti così.

Ma **perché** il quarto angolo è retto? Tu ne hai costruiti tre. Che anche l’ultimo lo sia è un’altra affermazione, e qualcuno deve garantirla. Tieni la previsione e, se sei arrivato qui dal globo, [torna alla rotta sulla sfera](#/great-circles/situation). Per confrontare subito tre modelli, vai alla prossima sezione.

## section rectangle
title: Provalo

Rifai la stessa costruzione in tre spazi. Gli angoli in A, B e D sono retti per costruzione, dovunque trascini i punti. In C la figura si chiude.

### explain
Guarda γ, l’angolo in C, mentre cambi la grandezza della figura.

**Nel disco** γ è acuto, e più allarghi la figura più si stringe. Se la allarghi troppo, C sparisce: le due perpendicolari non si incontrano più, e la figura non si chiude.

**Sulla sfera** γ è ottuso, e cresce insieme alla figura.

In tutti e due gli spazi, se la figura è piccola γ è quasi retto. Quasi: 90° esatti non li fa mai.

## scene plane
title: Piano

Dovunque metti i punti, γ è 90°. È un rettangolo.

## scene disk
title: Disco

I lati sono segmenti del piano iperbolico, e qui appaiono come archi. Allontana B da A e guarda γ. A un certo punto C sparisce.

## scene sphere
title: Sfera

I lati sono archi di cerchi massimi. Allontana B e D da A e guarda γ.

## question fourth-angle
always: È sempre retto, in tutti e tre
only-plane: È retto solo nel piano
never: Dipende dalla figura, anche nel piano

Tre angoli sono retti. E il quarto, nel piano, nel disco e sulla sfera?

### answer
È retto solo nel piano. Nel disco è sempre acuto, sulla sfera sempre ottuso. Un quadrilatero con quattro angoli retti, lì, non esiste.

## section equivalent
title: Una frase che vale quanto il quinto

«Se tre angoli di un quadrilatero sono retti, lo è anche il quarto.» Sembra una cosa da niente. Eppure, aggiunta agli altri postulati, permette di dimostrare il quinto. E dal quinto si dimostra lei. Le due frasi si dicono **equivalenti**.

Ce ne sono molte altre:

- per un punto fuori da una retta passa una sola parallela;
- c’è un triangolo in cui gli angoli fanno 180°;
- c’è un rettangolo;
- per tre punti che non sono in fila passa sempre un cerchio.

### explain
**Che cosa vuol dire equivalenti.** Non che dicono la stessa cosa: una parla di rettangoli, l’altra di rette che non si incontrano. Vuol dire che, se accetti gli altri postulati, non puoi accettarne una e rifiutare l’altra. O tutte, o nessuna.

**Perché è una trappola.** Il quinto postulato di Euclide è lungo e poco evidente, e molti hanno cercato di dimostrarlo partendo da cose più semplici. Ma chi scrive «disegniamo un rettangolo» ha già usato il quinto, travestito. La sua dimostrazione gira in tondo, e non se ne accorge. Anche il foglio a quadretti è fatto di rettangoli: [che cosa c’è sotto le coordinate](#/coordinates/rectangles).

**Come si smaschera.** Porta la frase nel piano iperbolico, dove gli altri postulati valgono e il quinto no. Se lì la frase è falsa, non può venire dagli altri postulati da soli.

### more
Due di questi travestimenti li hai forse già visti: due parallele restano sempre [alla stessa distanza](#/hyperbolic-parallels/proclus), e di ogni figura ce n’è una simile [grande quanto vuoi](#/euclid-in-the-hyperbolic-plane/wallis).

**E la sfera?** Per smascherare una frase non è una buona prova: lì cadono anche altri postulati, non solo il quinto. Infatti sulla sfera per tre punti passa sempre un cerchio, eppure rettangoli non ce ne sono.

Che queste frasi siano tutte equivalenti qui lo riportiamo dalle fonti. Di una lo dimostriamo, [più avanti](#/fifth-postulate/proof).

## section three-points
title: Un cerchio per tre punti

Prendi tre punti che non siano in fila. Il centro del cerchio deve essere lontano uguale da A e da B, quindi sta sulla retta che taglia a metà AB ad angolo retto. Deve essere lontano uguale anche da B e da C: sta anche sulla retta che taglia a metà BC.

Il centro O è dove queste due rette si incontrano.

### explain
Nel piano prova ad appiattire il triangolo, portando B quasi in fila con A e C. Il centro scappa lontanissimo e il cerchio diventa enorme, ma c’è sempre.

Nel disco fai la stessa cosa. A un certo punto O sparisce, e il cerchio con lui: le due rette non si incontrano più.

La parola nascosta era «si incontrano». Che due rette si incontrino, prima o poi, è proprio quello che promette il quinto postulato.

Quel cerchio serve anche a misurare: [Il triangolo dice il diametro](#/sines/statement).

## scene circle-plane
title: Piano

Trascina B in basso, verso la linea fra A e C. Il cerchio cresce, ma non sparisce finché i tre punti non sono in fila.

## scene circle-disk
title: Disco

Trascina B in basso, un po’ alla volta. Guarda che cosa succede a O.

## question always-a-circle
always: Sì, sempre
not-always: No, non sempre

Nel piano, per tre punti che non sono in fila, passa sempre un cerchio. E nel piano iperbolico?

### answer
Non sempre. Se i tre punti sono vicini a stare in fila, le due rette che dovrebbero dare il centro non si incontrano, e il cerchio non c’è.

## section inside-an-angle
title: Un punto dentro un angolo

Ecco un angolo con il vertice in V, e un punto D al suo interno. Vuoi una linea che passi per D e tocchi tutti e due i lati.

Sul foglio, con un angolo stretto come questo, ci riesci sempre: se D è lontano, basta allungare i lati. Qui sei nel piano iperbolico. X e Y scorrono sui due lati: prova a far passare XY per D.

### explain
Spingi X e Y più lontano che puoi, verso il bordo. Ricorda che il bordo è infinitamente lontano, quindi di spazio ce n’è quanto ne vuoi. Poi prova con X lontano e Y vicino, e al contrario.

## question through-d
yes: Sì, con un po’ di pazienza
far: Sì, ma solo con X e Y lontanissimi
no: No, non ci si arriva

Riesci a far passare XY per D, senza spostare D?

### answer
No. Per quanto allontani X e Y, il segmento si avvicina a un confine e non lo supera, e D sta dall’altra parte. Ora trascina D verso V: da un certo punto in poi ci riesci.

## section legendre
title: Il passo di Legendre

La linea tratteggiata unisce le estremità I e J dei due lati, all’infinito. È il confine: ogni segmento con un estremo su un lato e uno sull’altro resta dalla parte di V.

*Storia documentata.* Adrien-Marie Legendre cercò di dimostrare che gli angoli di un triangolo non possono fare meno di 180°. A un certo punto gli serviva questo: per un punto dentro un angolo minore di 60° passa sempre una retta che incontra tutti e due i lati. Vale quanto il quinto postulato.

### explain
**A che cosa gli serviva.** Supponi che a un triangolo manchi un po’ per arrivare a 180°. Legendre ne costruiva uno più grande, che contenesse due copie del primo: a quello manca almeno il doppio. Poi un altro, a cui manca almeno il quadruplo. Raddoppia e raddoppia, prima o poi mancherebbero più di 180°. È assurdo, perché la somma sarebbe minore di zero.

**Dove si rompe.** Per costruire il triangolo più grande bisogna tracciare, per un certo punto dentro l’angolo, una retta che tocchi tutti e due i lati. Nel disco hai visto che può non esserci. Il raddoppio si ferma, e l’assurdo non arriva.

Il ragionamento è bello e quasi tutto giusto. C’è una sola frase di troppo, e sembra la più innocua.

### more
Legendre conosceva questa difficoltà: nella nona edizione del suo libro abbandonò la dimostrazione e tornò a quella di Euclide. Nella dodicesima ci riprovò per un’altra strada.

Perché il segmento XY non supera il confine? X e Y sono sui lati del triangolo VIJ, che ha due vertici all’infinito. Un segmento che unisce due punti di un triangolo resta dentro il triangolo, e il confine è il suo terzo lato.

## section proof
title: Dalla somma alla parallela

Smascheriamo una frase fino in fondo. Supponi che in ogni triangolo gli angoli facciano 180°, senza usare il quinto postulato. Dimostriamo che, per un punto P fuori da una retta, passa **una sola** parallela.

### explain
Il piano è questo. Una parallela per P la sappiamo costruire. Dobbiamo mostrare che ogni altra retta per P, anche se è inclinata pochissimo rispetto a quella, finisce per incontrare la retta di partenza.

Per riuscirci segniamo sulla retta di partenza dei punti sempre più lontani, R, S, T. Visti da lì, P e Q stanno in un angolo sempre più piccolo. Anche questa dimostrazione viene da Legendre.

## step one-parallel
title: Una parallela c’è

Da P traccia PQ perpendicolare alla retta, e poi PM perpendicolare a PQ. I due angoli in P e in Q sono retti: per la I.28 la retta PM e quella per Q sono parallele.

### explain
Fin qui il quinto postulato non serve: la I.28 viene prima. Quindi una parallela c’è di sicuro. La domanda è se ce ne sono altre.

## step first-triangle
title: Un angolo di 45°

Sulla retta per Q segna R, con QR uguale a PQ. Il triangolo PQR ha due lati uguali, quindi per la I.5 anche due angoli uguali. In Q l’angolo è retto: agli altri due resta 90°, cioè 45° a testa.

### explain
È il primo punto in cui usiamo la frase di partenza. Senza sapere che la somma è 180°, potremmo dire solo che i due angoli sono uguali, non quanto misurano.

## step half
title: La metà

Prosegui sulla stessa retta e segna S, con RS uguale a PR. Anche il triangolo PRS ha due lati uguali e due angoli uguali. Insieme quei due angoli fanno quanto l’angolo QRP, cioè 45°. L’angolo in S è la metà.

### explain
Perché proprio quanto QRP? In R ci sono due angoli, uno accanto all’altro, che per la I.13 fanno 180°: QRP e l’angolo del triangolo PRS. Ma anche i tre angoli del triangolo PRS fanno 180°. Togli da tutti e due l’angolo in comune: quello che resta è uguale.

## step again
title: E ancora la metà

Fai lo stesso con T, prendendo ST uguale a PS: l’angolo in T è la metà di quello in S. Puoi continuare quanto vuoi. A ogni passo l’angolo si dimezza.

### explain
45°, 22,5°, 11,25°, e così via. Dimezzando, prima o poi scendi sotto qualunque angolo, per piccolo che sia.

I punti intanto si allontanano in fretta, e dopo pochi passi escono dal foglio. Non importa: la retta non finisce.

## step meets
title: Ogni altra retta la incontra

Prendi un’altra retta per P, quella più spessa, che fa con PM un angolo δ. Vai avanti sulla retta per Q finché l’angolo in T è minore di δ. Allora la retta spessa entra nel triangolo PQT, e può uscirne solo dal lato QT. Quindi incontra la retta per Q, nel punto H.

### explain
Perché PH entra nel triangolo? L’angolo in Q è retto, quindi quello in P è 90° meno l’angolo in T. La retta PH fa con PQ un angolo di 90° meno δ, che è più piccolo. Dunque parte da P fra i due lati del triangolo.

Qui δ è 16° e T basta, perché 11,25° è meno di 16°. Con un δ più piccolo servirebbe qualche passo in più. Se la retta scende dall’altra parte di PQ, si fa la stessa cosa a sinistra.

Ogni retta diversa da PM incontra quella per Q: la parallela è una sola. **La frase sui triangoli conteneva già il quinto postulato.**

### more
Che una retta entrata in un triangolo debba uscirne sembra ovvio, e nemmeno Euclide lo dice. È una delle cose che Hilbert mise fra gli assiomi.

E nel piano iperbolico? Gli angoli in R, in S e in T si rimpiccioliscono anche lì, ma quello in P non arriva mai vicino a 90°: si ferma all’[angolo di parallelismo](#/hyperbolic-parallels/angle). Le rette che stanno più su non incontrano quella per Q.

## section courtyard
title: Dove lo ritrovi

Chi traccia un cortile rettangolare misura tre angoli retti e trova retto anche il quarto. Succede ogni volta.

### explain
La Terra, però, è quasi una sfera. Con i lati di circa 1.000 km il quarto angolo supera 90° di più di un grado. In un cortile di 100 metri per 60 la differenza c’è ancora, ma è di circa un centomilionesimo di grado: nessuno strumento da cantiere la vede.

È anche il motivo per cui queste frasi sembrano ovvie. Le abbiamo imparate da figure piccole, dove ogni spazio somiglia al piano. Per decidere se il nostro è davvero quello di Euclide servirebbe una figura enorme.

## question does-it-prove
proves: Sì: il quarto angolo è retto
too-small: No: la figura è troppo piccola

Quattro angoli retti in un cortile dimostrano che lì vale il quinto postulato?

### answer
No. Una misura non è mai esatta, e in una figura così piccola la differenza sarebbe invisibile. Nella figura i lati sono lunghi circa 1.000 km: guarda γ, poi avvicina B e D ad A.
