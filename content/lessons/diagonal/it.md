<!--
Testo italiano della lezione sulla diagonale del quadrato. Ogni blocco comincia con "## <tipo> <id>",
come in lesson.yaml. Le lettere della dimostrazione sono quelle di Heath.
-->

# La diagonale del quadrato

## entry common-measure
title: Misura comune
search: commensurabile; incommensurabile; unità di misura; sottomultiplo; divisore comune

Una lunghezza che sta un numero intero di volte in due altre, senza avanzi. Se non esiste, le due lunghezze si dicono incommensurabili.

## entry diagonal-and-side
title: Diagonale e lato del quadrato
search: radice di 2; √2; numero irrazionale; irrazionali; incommensurabili; diagonale

Il lato e la diagonale di un quadrato non hanno una misura comune: nessuna unità, per quanto piccola, sta un numero intero di volte in tutti e due. Il loro rapporto è √2, un numero irrazionale: non può essere scritto come frazione di interi.

## given common-unit
title: per assurdo, c’è una misura comune

Supponiamo che una lunghezza u stia un numero intero di volte nel lato a, e un numero intero di volte nella diagonale d.

## section situation
title: Situazione

Hai una piastrella quadrata e un righello. Il lato è lungo giusto un certo numero di centimetri. La diagonale invece cade fra due tacche.

Prendi un righello con i millimetri: cade ancora fra due tacche. Basta trovare un righello abbastanza fine?

### explain
Di solito funziona così. Se una lunghezza non è un numero intero di centimetri, provi con i millimetri. Se non bastano, immagini tacche ancora più vicine.

Viene naturale pensare che prima o poi una tacca cada nel punto giusto. In questa lezione cerchiamo di capire se è vero.

## section ruler
title: Conta i quadretti

Il quadrato ha il lato lungo 5 quadretti. Il segmento sotto è la sua diagonale, distesa lungo la quadrettatura. Quanto è lunga?

### explain
In diagonale non puoi contare i quadretti che attraversi: ognuno è più lungo da un angolo all’altro che da un lato all’altro. Per questo la diagonale va prima distesa in orizzontale.

Puoi rifarlo su un foglio a quadretti, riportando la diagonale con il compasso o con una striscia di carta.

## question seven
less: Un po’ meno di 7
exactly: Esattamente 7
more: Un po’ più di 7

Quanti quadretti è lunga la diagonale?

### answer
Un po’ più di 7. A occhio sembra 7, e serve un conto per accorgersene.

Per il [teorema di Pitagora](#/i47/statement), il quadrato costruito sulla diagonale ha area 5 × 5 + 5 × 5 = 50. La lunghezza è positiva. Siccome 7² = 49 e 8² = 64, sta strettamente fra 7 e 8.

## section common-measure
title: Un’unità per due lunghezze

AB è lungo 10 quadretti e CD è lungo 6. Un bastoncino lungo 1 li misura tutti e due: ci sta 10 volte nel primo e 6 nel secondo, senza avanzi. È una **misura comune**.

### explain
Un bastoncino lungo 3 non va bene: sta 2 volte in CD, ma in AB avanza un pezzo.

C’è un modo per cercare. Togli il più corto dal più lungo: resta DE, lungo 4. Se un bastoncino sta un numero intero di volte in AB e in CD, ci sta anche in DE, perché 10 volte meno 6 volte fa sempre un numero intero di volte.

Tieni a mente questa idea, perché fra poco serve: **una misura comune misura anche la differenza**.

## question largest-unit

Qual è il bastoncino più lungo che misura sia AB sia CD?

### answer
Quello lungo 2: sta 5 volte in AB e 3 volte in CD.

Continua a togliere il più corto dal più lungo: 10 e 6, poi 6 e 4, poi 4 e 2, poi 2 e 2. Ogni unità comune all’inizio misura anche ciascun resto, quindi misura 2. Nessuna può essere più lunga di 2. Abbiamo già verificato che 2 misura entrambe le barre originali.

## section fold
title: Piega il quadrato

Segna i vertici A e C sul foglio quadrato e piegalo in modo che il lato AB finisca sulla diagonale. Il punto B arriva in F. La piega è AE.

### explain
Un foglio quadrato si ottiene facilmente da uno rettangolare: porta un lato corto su quello lungo, e taglia la striscia che avanza.

Dopo la piega riapri il foglio. Cerca il triangolo piccolo con i vertici C, F ed E, anche dopo aver ruotato il foglio. Prova a confrontare i suoi lati con una striscia di carta.

## question same-as-the-fold

Quale di questi segmenti è lungo quanto BE?

### answer
CF, il pezzo di diagonale che avanza. BE, piegandosi, va su EF. E il triangolo CFE è metà di un quadrato, quindi EF e CF sono uguali.

Trascina A o B per cambiare la grandezza del foglio: succede sempre. La ragione è nella dimostrazione.

## section statement
title: Nessun righello basta

In un quadrato il lato a e la diagonale d **non hanno una misura comune**. Il rapporto d/a è √2, un numero **irrazionale**: nessuna frazione di interi lo esprime esattamente.

### explain
Se esistesse un’unità positiva u, potresti scrivere a = nu e d = mu con interi positivi n e m. Dividendo avresti d/a = m/n. Viceversa, se d/a fosse m/n, l’unità u = a/n misurerebbe il lato n volte e la diagonale m volte. Per esempio, un rapporto esatto 7/5 darebbe un righello con tacche distanti un quinto del lato.

Per la I.47, d² = 2a². Dividendo per a² e prendendo la radice positiva ottieni d/a = √2. Il lato e la diagonale sono **incommensurabili**. La diagonale resta una lunghezza precisa, che puoi disegnare e approssimare.

## section proof
title: Perché

Partiamo dall’idea contraria: che una misura comune ci sia. Poi pieghiamo il quadrato, e vediamo dove porta.

### explain
Provare con tanti righelli non basta: ne resterebbero sempre altri da provare. Serve un ragionamento che li escluda tutti insieme.

## step suppose
title: Supponiamo che ci sia

Supponiamo che un’unica unità positiva u misuri sia il lato a sia la diagonale d. Fissa a = nu e d = mu, con n e m interi positivi.

### explain
La lunghezza di u è arbitraria e resta la stessa a ogni piega. La contraddizione riguarderà l’ipotesi che misuri entrambe le lunghezze.

## step first-fold
title: La piega

Per la I.47 AC > AB. Porta AB sulla diagonale: AF = AB, quindi F è interno ad AC. La piega AE divide a metà l’angolo in A. I triangoli ABE e AFE hanno due lati uguali e uguale l’angolo compreso: per la I.4 sono uguali. Quindi EF = BE, e AFE è retto come ABE. FA e FC sono semirette opposte, dunque anche CFE è retto.

### explain
È quello che fa la carta: il triangolo ABE si ribalta e copre AFE. La I.4 dice la stessa cosa senza bisogno di piegare.

## step small-square
title: Compare un quadrato piccolo

ABC e ADC sono congruenti per la I.8: AB = AD, BC = DC e AC è comune. La diagonale divide l’angolo in C in due angoli di 45°. In CFE l’angolo in F è retto, quindi quello in E è 45° per la I.32 e CF = EF per la I.6.

### explain
Completa il quadrato su CF dal lato di E (I.46). Il vertice accanto a F è E perché FE è perpendicolare a CF e ha la stessa lunghezza. Ottieni il quadrato CFEG con diagonale CE. Parte del quadrato può uscire dal foglio iniziale.

## step same-unit
title: La stessa unità misura anche lui

CF = d − a. Inoltre CE = a − BE e BE = CF, quindi CE = 2a − d. Sono lunghezze positive, misurate entrambe dalla stessa unità u.

### explain
Nel quadrato piccolo il lato conta m − n tacche e la diagonale ne conta 2n − m. La sottrazione conserva il numero intero di tacche. Qui conta che u sia ancora l’unità fissata all’inizio.

## step less-than-half
title: È meno della metà

Nel triangolo CFE l’angolo retto è in F, quindi CE è più lungo di CF: per la I.47 il suo quadrato è la somma degli altri due. Il lato BC è fatto di BE e di CE. BE è uguale a CF, e CE è più lungo. Quindi CF è meno della metà del lato grande.

### explain
Quindi ogni volta il lato si riduce di più della metà. Un lato di 10 centimetri diventa meno di 5, poi meno di 2 e mezzo, e così via.

## step again
title: E si ricomincia

Il quadrato piccolo è nella stessa situazione di quello grande: u misura il suo lato e la sua diagonale. Si può piegare anche lui, e ne esce uno ancora più piccolo. Poi un altro, e un altro, senza fine. E u li misura tutti.

### explain
Nella figura ce ne sono tre. Il terzo si ottiene piegando il secondo, nello stesso modo. Ingrandisci vicino a C per vederlo meglio.

### more
**Una prova numerica separata.** La coppia (100; 141) è già incompatibile con la I.47: 141² = 19.881, mentre 2 × 100² = 20.000. Se applichi ugualmente le sottrazioni ottieni (41; 59), (18; 23) e (5; 13). Sono calcoli su un’approssimazione, indipendenti dalla dimostrazione.

## step impossible
title: È impossibile

Il conteggio del lato parte da n tacche e a ogni piega scende di almeno una tacca intera. Dopo al più n ripetizioni non può più essere positivo. Ma ogni lato, misurato con u, dovrebbe avere almeno una tacca. L’ipotesi di una misura comune è impossibile.

### explain
Il confronto con la metà rende visibile il calo. Scegliere una nuova unità a ogni piega cambierebbe il significato dei conteggi. La contraddizione usa sempre lo stesso u.

### more
Abbiamo usato la I.32, che dipende dal quinto postulato. È una dimostrazione del piano di Euclide, dove i quadrati ci sono e se ne possono fare di ogni grandezza con la stessa forma. [Altrove non si può](#/hyperbolic-triangles/no-models).

## section history
title: Un altro ragionamento per assurdo

*Storia documentata.* Negli *Analitici primi* I.23 Aristotele cita un argomento diverso dalla piega: se lato e diagonale fossero commensurabili, si arriverebbe a uguagliare numeri pari e dispari.

### explain
La piega è una ricostruzione riportata da Heath a partire da un manuale di algebra. Riprende la sottrazione delle grandezze del Libro X. Qui ogni quadrato fornisce un nuovo lato e una nuova diagonale, misurati dall’unità fissata all’inizio.

## section in-practice
title: E in pratica?

Chi taglia una mensola in diagonale non si ferma per questo. Sceglie quanto vuole essere preciso, e si accontenta del numero più vicino.

Il rapporto esatto è √2 per ogni quadrato. Circa 1,414 è un valore utile per tagliare una mensola.

### explain
Il rapporto è lo stesso per tutti i quadrati, perché [hanno tutti la stessa forma](#/similarity/sides). Basta cercarlo una volta.

Resta una domanda più profonda. Se il rapporto fra due lunghezze non è sempre una frazione, che cosa vuol dire che due rapporti sono uguali? [Confrontare multipli](#/vi2/no-common-unit) permette di ragionare sui rapporti anche senza una misura comune.

## question one-metre

Una piastrella quadrata ha il lato di 100 centimetri. Quanto è lunga la diagonale, arrotondata al centimetro?

### answer
141 cm. Il quadrato della diagonale vale 20.000 cm². Siccome 140,5² < 20.000 < 141,5², il centimetro più vicino è 141. Al millimetro il valore più vicino è 1.414 mm.
