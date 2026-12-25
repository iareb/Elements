<!--
Testo italiano della lezione sui triangoli iperbolici. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
α, β e γ sono gli angoli in A, B e C; T il triangolo, T₁ e T₂ le due parti in cui lo taglia AD.
-->

# Triangoli iperbolici

## entry defect
title: Difetto di un triangolo
search: difetto; difetto angolare; area del triangolo iperbolico; triangolo iperbolico; piano iperbolico

Nel piano iperbolico, quello che manca alla somma degli angoli di un triangolo per arrivare a 180°. È proporzionale all’area del triangolo.

## entry hyperbolic-angle-sum
title: Somma degli angoli nel piano iperbolico
search: somma degli angoli; triangolo iperbolico; geometria iperbolica; meno di 180

Nel piano iperbolico la somma degli angoli di un triangolo è sempre minore di 180°.

## given triangle
title: il triangolo

Un triangolo ABC del piano iperbolico, e un punto D sul lato BC.

## assumption area
title: l’area è proporzionale al difetto

Due triangoli uguali hanno lo stesso difetto, e i difetti si sommano come le aree. Da qui si dimostra che area e difetto sono proporzionali: qui lo prendiamo per buono.

## section situation
title: Situazione

Un pavimento ha piastrelle a forma di triangolo con i tre lati uguali. Intorno a ogni punto ce ne stanno sei, senza buchi: sei angoli da 60° fanno un giro intero.

E se volessi farcene stare sette?

### explain
Il conto da fare è semplice: quanti gradi servono, e quanti ce ne sono intorno a un punto.

Rimpicciolire le piastrelle non aiuta. Nel piano un triangolo con i tre lati uguali ha sempre gli angoli di 60°, che sia grande come una stanza o come un francobollo. La grandezza la scegli tu, gli angoli no.

Tieni a mente questa frase: fra poco smetterà di essere vera.

## section try-it
title: Provalo

Ritaglia dal cartoncino sette triangoli uguali, con i tre lati uguali. Uniscili con il nastro adesivo intorno a un punto, uno accanto all’altro. Con sei il foglio resta piatto. Ora apri il giro e aggiungi il settimo.

### explain
**Cinque, sei, sette.** Con cinque triangoli resta un vuoto: per chiudere il giro il foglio deve alzarsi. Con sei il conto torna. Con sette c’è carta di troppo, e l’unico posto che trova è un po’ in su e un po’ in giù.

**Che cosa cambia nella figura.** Lì nessuno ha increspato niente. I sette triangoli stanno distesi perché α è più piccolo di 60°. Nel piano, con tre lati uguali, non potrebbe.

## question seventh
flat: Resta piatto
dome: Diventa una cupola
ruffle: Si increspa

Che cosa fa il foglio?

### answer
Si increspa: sette angoli da 60° fanno 420°, più di un giro. Con cinque, invece, verrebbe una cupola.

Nel piano iperbolico ne stanno sette, distesi e senza buchi, come nella figura. Sono tutti uguali, anche se sulla mappa i lati esterni sono curvi. Ma gli angoli non sono più di 60°: ognuno è un settimo di giro, circa 51,4°.

## section grow
title: Un triangolo che cresce

In ognuno dei sette triangoli di prima gli angoli fanno, insieme, circa 154°: meno di 180°. Prendi un triangolo qualsiasi del piano iperbolico e allontana i vertici.

### explain
**Che cosa guardare.** Porta A verso il bordo, da solo, e segui α: diventa una punta sempre più sottile. I due lati che partono da A vanno quasi nella stessa direzione, e si aprono solo più avanti.

**Perché da piccolo sembra normale.** Un triangolo piccolo, visto da vicino, somiglia a uno del piano. Chi vivesse qui e misurasse solo triangoli piccoli potrebbe pensare di stare nel mondo di Euclide.

## question larger-sum
up: Aumenta
same: Resta uguale
down: Diminuisce

Quando il triangolo si allarga, che cosa fa la somma dei suoi angoli?

### answer
Diminuisce. Trascina i vertici verso il bordo: gli angoli si stringono, e la somma scende quanto vuoi. Avvicina i vertici fra loro: il triangolo diventa piccolo, e la somma torna vicina a 180°.

## section statement
title: Quello che manca è l’area

Nel piano iperbolico la somma degli angoli di un triangolo è **sempre minore di 180°**. Quello che manca si chiama **difetto**, ed è proporzionale all’area: un triangolo con il difetto doppio ha l’area doppia.

Sotto la figura l’area di T è scritta proprio così, in gradi di difetto.

### explain
**«Difetto» non vuol dire errore.** È quello che manca, come quando a un conto mancano dei soldi. Per trovarlo bastano i tre angoli: non servono né lati né altezze.

**Che cosa provare.** Trascina i vertici e guarda insieme la somma e T. Quando una scende, l’altra sale della stessa quantità.

**La differenza con il piano.** Lì a nessun triangolo manca niente, né ai piccoli né ai grandi. Dagli angoli non puoi sapere l’area. Qui sì.

### more
*Storia documentata.* Lo scrisse già Johann Heinrich Lambert, in un libro uscito dopo la sua morte. Osservò che sulla [sfera](#/spherical-triangles/statement) succede il contrario: lì la somma supera 180°, e l’area è proporzionale a quanto avanza. Il numero che lega le due cose è [la curvatura](#/curvature/definition).

Se gli angoli si misurano in radianti e le lunghezze sono quelle delle figure, l’area è proprio π − (α + β + γ).

## question missing
Un triangolo del piano iperbolico ha gli angoli di 50°, 60° e 40°. Quanti gradi misura il suo difetto?

### answer
50 + 60 + 40 = 150°, e 180 − 150 = 30°.

## section proof
title: Perché il difetto fa da area

Se tagli una figura in due, l’area dell’intero è la somma delle aree delle parti. Il difetto fa lo stesso.

### explain
**L’idea.** Il difetto si misura in gradi, l’area no: come fanno a essere la stessa cosa? Il primo indizio è come si comportano quando tagli.

Tagliamo il triangolo in due e controlliamo che non si perda niente. È l’unica parte che dimostriamo: da qui a «proporzionale» c’è ancora un passo, e lo prendiamo per buono, con le sue fonti.

## step cut
title: Taglia il triangolo

Unisci A a un punto D del lato BC. L’angolo in A si divide in due parti: α = α₁ + α₂. Gli angoli in B e in C restano come prima.

### explain
AD è un lato di tutti e due i triangoli nuovi. Guarda dove finiscono gli angoli di prima: β sta tutto da una parte, γ tutto dall’altra. Solo quello in A viene diviso, in α₁ e α₂.

Fin qui non si è perso niente e non si è aggiunto niente.

## step foot
title: I due angoli in D

In D nascono due angoli nuovi, uno accanto all’altro su una retta. Insieme fanno 180°. Questo vale anche nel piano iperbolico, perché la I.13 non usa il quinto postulato.

### explain
BC sulla mappa può sembrare curvo, ma è un pezzo di retta: in D va dritto. Per questo δ₁ e δ₂, uno accanto all’altro, fanno mezzo giro.

Trascina D: uno cresce, l’altro cala della stessa quantità.

Questi due angoli in T non c’erano. Sono gli unici nuovi, e sappiamo quanto fanno insieme.

## step add
title: Somma i due difetti

I due triangoli hanno in tutto gli angoli di T, più i due in D, che fanno 180°. Quindi alle loro due somme, per arrivare a 360°, manca quanto manca a T per arrivare a 180°. Il difetto di T₁ più quello di T₂ fa il difetto di T. Trascina D: il totale non cambia.

### explain
**Il conto, piano.** Gli angoli dei due triangoli, insieme, fanno α + β + γ + 180°. Se non mancasse niente farebbero 360°, cioè 180° per ognuno. Quindi manca 360 − (α + β + γ + 180), che è 180 − (α + β + γ): il difetto di T.

**L’errore da evitare.** Dimenticare i 180° in D. Se li salti, il conto non torna.

## step area
title: Come un’area

Il difetto si somma come l’area, è sempre maggiore di zero ed è uguale per triangoli uguali. Per questo l’area di un triangolo è proporzionale al suo difetto.

### explain
Che cosa chiediamo a una misura dell’area? Che non sia mai zero o meno, che sia uguale per figure uguali, e che si sommi quando si tagliano le figure. Il difetto fa tutte e tre le cose.

Resta la differenza che c’è fra metri quadrati e centimetri quadrati: cambia l’unità, non quello che si misura. Per questo qui l’area si può scrivere in gradi.

## section largest
title: Il triangolo più grande

Nel piano puoi disegnare triangoli grandi quanto vuoi. Qui i lati possono essere lunghi quanto vuoi. E l’area?

### explain
**Come può fermarsi l’area, se i lati no?** Verso i vertici il triangolo diventa sottile come una lama. Ogni pezzo che aggiungi è lungo quanto quello di prima, ma molto più stretto. Aggiungi sempre meno.

**Che cosa guardare.** A, B e C dicono solo in quale direzione stanno i vertici: quelli veri sono I, J e K, sul bordo.

**L’errore da evitare.** Leggere «limite» come «il più grande che puoi disegnare». Un triangolo con i vertici nel piano ha sempre un’area un po’ più piccola.

### more
Con i vertici all’infinito non è più un triangolo vero: i suoi vertici non stanno nel piano, e gli angoli sono tutti di 0°. È il confine a cui i triangoli veri si avvicinano.

*Storia documentata.* Carl Friedrich Gauss lo scrisse in una lettera del 1824: per quanto lunghi siano i lati, l’area del triangolo non supera mai un certo limite, e non lo raggiunge nemmeno.

## question how-large
endless: Cresce senza limite
limit: Non supera un certo limite

Se allunghi sempre di più i lati, che cosa fa l’area?

### answer
Non supera un certo limite. Gli angoli non possono scendere sotto 0°, quindi il difetto resta sempre sotto 180°. Nella figura i tre vertici sono all’infinito, e il difetto di T è proprio 180°. Trascina A, B e C: la forma sulla mappa cambia, l’area no.

## section no-models
title: Niente modellini

Un architetto fa un modellino [in scala](#/similarity/similar): i lati sono più corti, gli angoli uguali. Proviamo nel piano iperbolico, al contrario. Prendi il triangolo ABC e raddoppia i due lati che partono da A.

### explain
**Che cosa succederebbe nel piano.** AD è il doppio di AB, e AE il doppio di AC. Con Euclide DE sarebbe il doppio di BC, e gli angoli resterebbero uguali. Il triangolo grande sarebbe il modellino ingrandito di quello piccolo.

**Che cosa succede qui.** Cambiando grandezza cambia anche la forma. Ingrandire senza deformare non si può.

**Che cosa provare.** Avvicina B e C ad A, finché i triangoli sono piccoli. La differenza fra gli angoli quasi sparisce, e i modellini tornano quasi possibili.

### more
Due triangoli con gli stessi tre angoli sono sempre uguali, anche nei lati. Se uno fosse più grande, potresti metterci dentro l’altro: avanzerebbe un pezzo, con il suo difetto, e i due difetti non sarebbero uguali.

Quindi qui gli angoli bastano a dire quanto è grande un triangolo. Quello con tre angoli da un settimo di giro ha i lati lunghi 1,09: sempre, in tutto il piano. Nel piano di Euclide, per dirlo, serve un metro.

## question double-sides
same: Uguali a quelli in B e C
larger: Più grandi, insieme
smaller: Più piccoli, insieme

Come sono gli angoli del triangolo grande in D e in E?

### answer
Più piccoli, e di molto: confronta le misure sotto la figura. Il triangolo grande contiene quello piccolo, quindi ha un’area più grande e un difetto più grande. L’angolo in A è lo stesso, e quello che manca manca in D e in E.

## section circles
title: Cerchi che esplodono

I cerchi hanno raggio 1, 2, 3 e 4. Nel piano di Euclide, un cerchio di raggio 10 ha la circonferenza lunga circa 63.

### explain
**Aggiungere e moltiplicare.** Nel piano di Euclide, a ogni unità in più di raggio la circonferenza si allunga sempre della stessa quantità, circa 6,28. Qui invece si moltiplica. All’inizio la differenza si nota poco, poi diventa enorme.

**Perché la figura non lo mostra.** Il cerchio più grande sembra solo un po’ più largo degli altri. Ma sta vicino al bordo, dove il metro sulla mappa è minuscolo: lungo quella linea ce ne stanno moltissimi.

### more
Nel piano di Euclide, se il raggio cresce da 9 a 10, si aggiunge il 19% dell’area. Qui se ne aggiunge il 63%: quasi tutta l’area di un cerchio grande sta vicino al bordo.

La circonferenza è 2π · senh r, cioè π · (eʳ − e⁻ʳ). Quando r è piccolo, è quasi uguale a 2πr: da vicino, i due piani si somigliano.

## question how-long
same: Circa 63
ten-times: Circa 630
thousand-times: Circa 69.000

Quanto è lunga, nel piano iperbolico, la circonferenza di un cerchio di raggio 10?

### answer
Circa 69.000, più di mille volte tanto. Quando il cerchio è grande, a ogni unità in più di raggio la circonferenza diventa quasi il triplo: si moltiplica per circa 2,7. Nella figura i cerchi sembrano fermarsi contro il bordo, ma OA, AB, BC e CD sono lunghi uguali.

## section paper
title: Dove lo ritrovi

Riprendi il cartoncino e continua: sette triangoli intorno a ogni punto, anche a quelli nuovi. Il foglio si increspa sempre di più, perché deve far stare tanto spazio vicino al bordo.

Conta i punti a 1, 2, 3 passi dal centro. Con sei triangoli per punto sono 6, 12 e 18. Con sette sono 7, 21 e 56.

### explain
**Come si conta.** Un passo è un lato di triangolo. I sette punti intorno al centro sono a 1 passo. Quelli a 2 passi si raggiungono da questi, e non prima.

La figura si ferma al primo giro. Per vedere gli altri serve il cartoncino.

**Prima di scegliere.** Con sei triangoli, da un giro all’altro si aggiungono sempre 6 punti. Controlla se anche con sette si aggiunge sempre la stessa quantità, e decidi di conseguenza.

## question next-ring
seventy-seven: 77
one-hundred: 100
one-forty-seven: 147

Con sette triangoli per punto, quanti punti ci sono a 4 passi dal centro?

### answer
147, contro i 24 di quando i triangoli sono sei. Ogni giro ha più del doppio dei punti di quello prima: è la stessa crescita dei cerchi iperbolici, fatta con il cartoncino.
