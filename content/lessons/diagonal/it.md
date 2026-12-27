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

Il lato e la diagonale di un quadrato non hanno una misura comune: nessuna unità, per quanto piccola, sta un numero intero di volte in tutti e due.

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

Per il [teorema di Pitagora](#/i47/statement), il quadrato costruito sulla diagonale ha area 5 × 5 + 5 × 5 = 50. Se la diagonale fosse 7, avrebbe area 7 × 7 = 49. Manca poco, ma manca.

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

Continua a togliere il più corto dal più lungo: 10 e 6, poi 6 e 4, poi 4 e 2, poi 2 e 2. Quando i due pezzi sono uguali, l’hai trovato.

## section fold
title: Piega il quadrato

Prendi un foglio quadrato e piegalo in modo che il lato AB finisca sulla diagonale. Il punto B arriva in F. La piega è AE.

### explain
Un foglio quadrato si ottiene facilmente da uno rettangolare: porta un lato corto su quello lungo, e taglia la striscia che avanza.

Dopo la piega riapri il foglio. In alto a destra, fra F, E e C, c’è un triangolo piccolo. Prova a confrontare i suoi lati con una striscia di carta.

## question same-as-the-fold

Quale di questi segmenti è lungo quanto BE?

### answer
CF, il pezzo di diagonale che avanza. BE, piegandosi, va su EF. E il triangolo CFE è metà di un quadrato, quindi EF e CF sono uguali.

Trascina A o B per cambiare la grandezza del foglio: succede sempre. La ragione è nella dimostrazione.

## section statement
title: Nessun righello basta

In un quadrato il lato a e la diagonale d **non hanno una misura comune**. Nessuna unità, per quanto piccola, sta un numero intero di volte in tutti e due.

### explain
Non vuol dire che la diagonale non ha una lunghezza. Ce l’ha: è lì, ferma, e la puoi disegnare.

Vuol dire che non esiste un righello adatto a tutti e due. Se una tacca cade sulla fine del lato, nessuna tacca cade sulla fine della diagonale.

Si può anche dire con le frazioni. Nessuna frazione, moltiplicata per il lato, dà la diagonale: né 7/5, né 141/100, né una frazione con numeri enormi. Il numero che ci vorrebbe si scrive √2.

### more
Le lunghezze senza una misura comune si chiamano **incommensurabili**. I numeri che non si possono scrivere come frazione, come √2, si chiamano **irrazionali**. Qui la parola non vuol dire «senza ragione», ma «senza rapporto» fra numeri interi.

## section proof
title: Perché

Partiamo dall’idea contraria: che una misura comune ci sia. Poi pieghiamo il quadrato, e vediamo dove porta.

### explain
Provare con tanti righelli non basta: ne resterebbero sempre altri da provare. Serve un ragionamento che li escluda tutti insieme.

## step suppose
title: Supponiamo che ci sia

Supponiamo che una lunghezza u, magari piccolissima, stia un numero intero di volte nel lato a e un numero intero di volte nella diagonale d.

### explain
Non diciamo quanto è lunga u. Così il ragionamento varrà per qualunque righello.

## step first-fold
title: La piega

Porta AB sulla diagonale: B va in F, e AF = AB. La piega AE divide a metà l’angolo in A. I triangoli ABE e AFE hanno due lati uguali e uguale l’angolo compreso: per la I.4 sono uguali. Quindi EF = BE, e l’angolo in F è retto come quello in B.

### explain
È quello che fa la carta: il triangolo ABE si ribalta e copre AFE. La I.4 dice la stessa cosa senza bisogno di piegare.

## step small-square
title: Compare un quadrato piccolo

La diagonale divide il quadrato in due triangoli con i tre lati uguali: per la I.8 sono uguali, quindi l’angolo retto in C è tagliato a metà, 45° e 45°. Il triangolo CFE ha un angolo retto in F e uno di 45° in C. Per la I.32 anche quello in E è di 45°, e per la I.6 CF = EF.

CF ed EF sono due lati di un quadrato piccolo, CFEG. La sua diagonale è CE.

### explain
Il triangolo CFE ha gli angoli di 90°, 45° e 45°, come i due in cui la diagonale divide il quadrato grande. È la stessa forma, [rimpicciolita](#/similarity/similar).

Il quadrato piccolo esce un po’ dal foglio, ed è girato. Non importa: è un quadrato, con il suo lato e la sua diagonale.

## step same-unit
title: La stessa unità misura anche lui

Il lato piccolo CF è quello che resta togliendo da d un pezzo lungo a. La differenza fra due lunghezze misurate da u è misurata da u: quindi u misura CF.

La diagonale piccola CE è quello che resta togliendo BE dal lato a. BE è lungo quanto CF, quindi u misura anche CE.

### explain
È l’idea dei bastoncini. Se u sta 100 volte in a e 141 volte in d, sta 41 volte nel lato piccolo, e 100 − 41 = 59 volte nella diagonale piccola.

I numeri sono solo un esempio. Conta che restano interi.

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

Con i numeri di prima: 100 e 141, poi 41 e 59, poi 18 e 23, poi 5 e 13. Qui qualcosa non va: la diagonale 13 è più del doppio del lato 5. Il righello che sembrava giusto era solo quasi giusto.

## step impossible
title: È impossibile

Il lato si riduce ogni volta a meno della metà. Dopo abbastanza pieghe è più corto di u. Ma u dovrebbe starci un numero intero di volte, almeno una: in un segmento più corto di u non ci sta. Quindi una misura comune non c’è.

### explain
Se u è piccolissima ci vogliono più pieghe, ma sempre un numero finito. Dimezzando, da un metro si scende sotto un milionesimo di metro in 20 passi.

Nessun righello si salva, perché di u non abbiamo detto niente: solo che c’era.

### more
Abbiamo usato la I.32, che dipende dal quinto postulato. È una dimostrazione del piano di Euclide, dove i quadrati ci sono e se ne possono fare di ogni grandezza con la stessa forma. [Altrove non si può](#/hyperbolic-triangles/no-models).

## section history
title: Chi l’ha scoperto

*Storia documentata.* Aristotele, nel IV secolo a.C., cita questo fatto come esempio di dimostrazione per assurdo: se la diagonale avesse una misura comune con il lato, dice, un numero dispari sarebbe uguale a uno pari. È un ragionamento diverso dal nostro, fatto con i numeri.

### explain
La scoperta è attribuita ai pitagorici. Non sappiamo con certezza chi sia stato, né quando, né come ci sia arrivato.

La dimostrazione con i quadrati sempre più piccoli l’abbiamo presa dal commento di Heath a Euclide, che a sua volta la prende da un manuale di algebra. Usa un’idea che in Euclide c’è: togliere più volte il più corto dal più lungo. Se non si finisce mai, una misura comune non c’è.

### more
**La leggenda dell’annegato.** Si racconta che un pitagorico, Ippaso, sia morto in mare per aver svelato il segreto. Le fonti antiche non dicono questo. La storia dell’annegato è tarda e ne esistono più versioni, e nessun autore antico lega Ippaso a questa scoperta. L’hanno fatto alcuni studiosi moderni, mettendo insieme racconti diversi.

## section in-practice
title: E in pratica?

Chi taglia una mensola in diagonale non si ferma per questo. Sceglie quanto vuole essere preciso, e si accontenta del numero più vicino.

La diagonale è lunga circa 1,414 volte il lato. Con più cifre si va più vicino: 1,41421. L’ultima cifra non arriva mai.

### explain
Il rapporto è lo stesso per tutti i quadrati, perché [hanno tutti la stessa forma](#/similarity/sides). Basta cercarlo una volta.

Resta una domanda più profonda. Se il rapporto fra due lunghezze non è sempre una frazione, che cosa vuol dire che due rapporti sono uguali? Per ingrandire una figura senza deformarla serve saperlo.

## question one-metre

Una piastrella quadrata ha il lato di 100 centimetri. Quanto è lunga la diagonale, arrotondata al centimetro?

### answer
141 centimetri: 100 × 1,414 fa 141,4. Con il righello dei millimetri diresti 1.414, e resterebbe ancora un pezzettino.
