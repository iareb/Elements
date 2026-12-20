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

## section try-it
title: Provalo

Ritaglia dal cartoncino sette triangoli uguali, con i tre lati uguali. Uniscili con il nastro adesivo intorno a un punto, uno accanto all’altro. Con sei il foglio resta piatto. Ora apri il giro e aggiungi il settimo.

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

### more
*Storia documentata.* Lo scrisse già Johann Heinrich Lambert, in un libro uscito dopo la sua morte. Osservò che sulla [sfera](#/spherical-triangles/statement) succede il contrario: lì la somma supera 180°, e l’area è proporzionale a quanto avanza.

Se gli angoli si misurano in radianti e le lunghezze sono quelle delle figure, l’area è proprio π − (α + β + γ).

## question missing
Un triangolo del piano iperbolico ha gli angoli di 50°, 60° e 40°. Quanti gradi misura il suo difetto?

### answer
50 + 60 + 40 = 150°, e 180 − 150 = 30°.

## section proof
title: Perché il difetto fa da area

Se tagli una figura in due, l’area dell’intero è la somma delle aree delle parti. Il difetto fa lo stesso.

## step cut
title: Taglia il triangolo

Unisci A a un punto D del lato BC. L’angolo in A si divide in due parti: α = α₁ + α₂. Gli angoli in B e in C restano come prima.

## step foot
title: I due angoli in D

In D nascono due angoli nuovi, uno accanto all’altro su una retta. Insieme fanno 180°. Questo vale anche nel piano iperbolico, perché la I.13 non usa il quinto postulato.

## step add
title: Somma i due difetti

I due triangoli hanno in tutto gli angoli di T, più i due in D, che fanno 180°. Quindi alle loro due somme, per arrivare a 360°, manca quanto manca a T per arrivare a 180°. Il difetto di T₁ più quello di T₂ fa il difetto di T. Trascina D: il totale non cambia.

## step area
title: Come un’area

Il difetto si somma come l’area, è sempre maggiore di zero ed è uguale per triangoli uguali. Per questo l’area di un triangolo è proporzionale al suo difetto.

## section largest
title: Il triangolo più grande

Nel piano puoi disegnare triangoli grandi quanto vuoi. Qui i lati possono essere lunghi quanto vuoi. E l’area?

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

Un architetto fa un modellino in scala: i lati sono più corti, gli angoli uguali. Proviamo nel piano iperbolico, al contrario. Prendi il triangolo ABC e raddoppia i due lati che partono da A.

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

## question next-ring
seventy-seven: 77
one-hundred: 100
one-forty-seven: 147

Con sette triangoli per punto, quanti punti ci sono a 4 passi dal centro?

### answer
147, contro i 24 di quando i triangoli sono sei. Ogni giro ha più del doppio dei punti di quello prima: è la stessa crescita dei cerchi iperbolici, fatta con il cartoncino.
