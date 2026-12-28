<!--
Testo italiano della lezione su vertici, spigoli e facce. Ogni blocco comincia con
"## <tipo> <id>", come in lesson.yaml.
-->

# Vertici, spigoli, facce

## entry polyhedron-parts
title: Vertici, spigoli e facce di un poliedro
search: vertice; spigolo; faccia; parti del cubo

In un poliedro, un vertice è un punto in cui si incontrano più spigoli. Uno spigolo è il segmento comune a due facce. Una faccia è uno dei poligoni che delimitano il solido.

## entry euler-formula
title: Formula di Eulero per i solidi
search: formula di Eulero; V − E + F; vertici spigoli facce; poliedri; caratteristica di Eulero; relazione di Eulero

In un solido senza rientranze, con le facce piane, i vertici meno gli spigoli più le facce fanno 2.

## given convex
title: il solido non ha rientranze

Le facce sono piane, e il segmento fra due punti qualunque del solido resta dentro il solido.

## assumption onto-the-sphere
title: Il solido si gonfia su una sfera

Una luce al centro di un solido senza rientranze proietta gli spigoli su una sfera attorno. Ogni punto della sfera riceve un punto solo del solido, e gli spigoli diventano archi di cerchio massimo.

## section situation
title: Situazione

Vuoi costruire un solido con stecchini e palline di pasta: una pallina per ogni vertice, uno stecchino per ogni spigolo. Quanti stecchini devi comprare?

Prima di contare, prova a indicare su una scatola dove metteresti una pallina, dove uno stecchino e dove un pezzo di carta.

### explain
Le palline segnano i vertici, gli stecchini seguono gli spigoli. Con la carta puoi chiudere le facce.

Se dimentichi uno stecchino sul retro, come puoi accorgertene senza ricontare tutto?

## section three-words
title: Smonta il cubo

Smonta il cubo con il cursore e tocca le lettere.

- Un **vertice** V è un punto in cui si incontrano più spigoli.
- Uno **spigolo** E è il segmento comune a due facce.
- Una **faccia** F è uno dei poligoni che delimitano il solido.

### explain
Rimonta il cubo. Parti da un punto viola e segui un segmento in oro fino al punto successivo. Hai percorso uno spigolo. Ora guarda uno dei due quadrati rosa che lo condividono. La faccia comprende anche tutto l’interno del quadrato.

Guarda come si attaccano, nel cubo:

- ogni spigolo ha 2 vertici, uno per estremità, e sta fra 2 facce;
- in ogni vertice si incontrano 3 spigoli e 3 facce;
- ogni faccia ha 4 spigoli e 4 vertici.

Nella formula le lettere indicano **quanti** pezzi ci sono di ciascun tipo. Per gli spigoli usiamo E, dall’inglese «edge».

## question finger
corner: Un vertice
edge: Uno spigolo
face: Una faccia

Passi il dito su un dado, da una punta a quella accanto, seguendo il bordo. Che cosa hai percorso?

### answer
Uno spigolo. Sei partito da un vertice e sei arrivato a un altro vertice. Ai due lati del dito c’erano due facce.

## section count
title: Conta quelli del cubo

Il cubo è di nuovo intero. Conta gli spigoli E, in oro. Quelli nascosti sono punteggiati: gira la figura, e non contare due volte lo stesso.

### explain
Un trucco: ogni faccia ha 4 spigoli, e le facce sono 6. Ma così ogni spigolo viene contato due volte, una per ognuna delle due facce che si toccano lì.

## question cube-edges

Quanti spigoli ha un cubo?

### answer
Dodici: 4 sopra, 4 sotto e 4 in piedi. Oppure con il trucco: 6 facce per 4 lati fa 24, diviso 2 fa 12.

## section try-others
title: Prova con altri solidi

Scegli un solido e guarda i tre numeri, ognuno con il colore dei suoi pezzi. Fai questo conto: vertici V, meno spigoli E, più facce F.

### explain
Il cubo ha 8 vertici, 12 spigoli e 6 facce: 8 − 12 + 6 fa **2**. E gli altri?

Guarda il cubo tagliato. Al posto di una punta c’è un triangolino.

- Vertici: uno sparisce e ne nascono 3. Sono **2 in più**.
- Spigoli: nascono i 3 lati del triangolino. Sono **3 in più**.
- Facce: il triangolino è una faccia nuova. È **1 in più**.

2 − 3 + 1 fa 0: **il risultato non cambia**.

## scene cube
title: Cubo

Sei facce quadrate.

## scene tetrahedron
title: Tetraedro

Quattro triangoli.

## scene pyramid
title: Piramide

Un quadrato e quattro triangoli.

## scene prism
title: Prisma

Due triangoli e tre rettangoli.

## scene cut-cube
title: Cubo tagliato

Un cubo a cui manca una punta.

## section statement
title: La formula

In un poliedro senza rientranze, indica con V il numero di vertici, con E quello degli spigoli e con F quello delle facce. Allora

**V − E + F = 2.**

### explain
In parole: se metti insieme i vertici e le facce, sono sempre **due in più** degli spigoli. Nel cubo 8 + 6 fa 14, e gli spigoli sono 12.

Si chiama **formula di Eulero**. Non parla di lunghezze né di angoli, ma solo di quanti pezzi ci sono e di come sono attaccati.

Serve a contare di meno. Il dodecaedro ha 12 pentagoni, quindi 12 × 5 : 2 = 30 spigoli. I vertici si trovano senza guardarli: V = 2 + 30 − 12 = 20.

## question icosahedron-corners

L’icosaedro ha 20 facce, tutte triangoli. Quanti vertici ha?

### answer
Dodici. Gli spigoli sono 20 × 3 : 2 = 30. Poi V = 2 + 30 − 20 = 12.

## section air
title: Soffiaci dentro

Immagina che il cubo sia di gomma, e gonfialo con il cursore. Gli spigoli si curvano, le facce diventano pezzi di sfera. **I numeri non cambiano.**

### explain
Quando il cubo è tutto gonfio, gli spigoli sono archi di cerchio massimo: le «rette» della [sfera](#/great-circles).

È un gran vantaggio. Sulla sfera conosciamo un fatto preciso: quanto fanno gli angoli di un [triangolo](#/spherical-triangles). Con quello si dimostra la formula.

## section proof
title: Perché fa sempre 2

L’idea è sommare gli stessi angoli in due modi: vertice per vertice, e triangolo per triangolo.

### explain
La figura mostra un cubo gonfiato, ma il ragionamento vale per ogni solido senza rientranze.

## step blow-up
title: Sulla sfera

Gonfia il solido fino a farlo diventare una sfera. V, E ed F sono quelli di prima.

### explain
Se V − E + F fa 2 sulla sfera, fa 2 anche sul solido.

## step cut
title: Solo triangoli

Taglia ogni faccia in triangoli, con delle diagonali. Ogni diagonale aggiunge **uno spigolo e una faccia**. Nel conto V − E + F uno si toglie e l’altro si aggiunge: non cambia niente.

### explain
Il cubo ha sei facce, quindi bastano sei diagonali, qui in oro come tutti gli spigoli della lezione. Ora V = 8, E = 18, F = 12, e 8 − 18 + 12 fa ancora 2.

## step three-sides
title: Tre lati per triangolo

Ogni triangolo ha tre lati, e ogni lato è di due triangoli. Quindi **3 × F = 2 × E**, cioè E = 3F/2.

### explain
Lo spigolo AQ, in oro, è del triangolo ABQ e anche del triangolo AQP. Contando i lati triangolo per triangolo, ognuno si conta due volte.

## step corners
title: Gli angoli, vertice per vertice

Attorno al vertice A gli angoli fanno un giro: 360°. È così in ogni vertice. In tutto gli angoli fanno **360° × V**.

### explain
Sulla sfera un giro attorno a un punto è sempre di 360°, come nel piano. Sul cubo prima di gonfiarlo non sarebbe vero: lì gli angoli attorno a un vertice fanno 270°.

## step triangles
title: Gli angoli, triangolo per triangolo

Sulla sfera gli angoli di un triangolo fanno più di 180°. Il di più è 720° per la parte di sfera che il triangolo copre. I triangoli insieme coprono tutta la sfera, una volta. In tutto gli angoli fanno **180° × F + 720°**.

### explain
È la formula di Girard. Qui ogni triangolo copre un dodicesimo della sfera, e il di più è 720° : 12 = 60°.

Non importa se i triangoli sono uguali o no: i di più si sommano, e le parti di sfera fanno la sfera intera.

## step put-together
title: Il conto

I due totali sono uguali: 360° × V = 180° × F + 720°. Dividi tutto per 360°: **V = F/2 + 2**.

Ora metti insieme: V − E + F = F/2 + 2 − 3F/2 + F = **2**.

### explain
Metà di F, meno tre metà, più due metà: fa zero, e resta solo il 2.

Da dove viene quel 2? Da 720°, che sono due giri. È la curvatura di tutta la sfera, e non dipende da come la dividi.

## section hole
title: E se c’è un buco?

Una cornice di legno è fatta di quattro pezzi, incollati agli angoli. Al centro c’è un buco.

### explain
Una cornice non si può gonfiare fino a farla diventare una sfera. Diventerebbe una ciambella.

## question with-a-hole
two: Ancora 2
less: Meno di 2
more: Più di 2

Quanto fa V − E + F per la cornice?

### answer
Meno di 2: fa 0. I vertici sono 16, gli spigoli 32, le facce 16. Ogni buco toglie 2. Con g buchi, V − E + F = 2 − 2g.

Così il numero dice qualcosa della forma, anche se la pieghi o la gonfi: **quanti buchi ha**.

## section five-again
title: Di nuovo cinque

La formula dà un’altra strada per i [cinque solidi regolari](#/regular-solids), senza misurare angoli.

### explain
Ogni faccia ha n lati, e ogni vertice ha k spigoli. Contando gli spigoli dalle facce, 2E = n × F. Contandoli dai vertici, 2E = k × V.

Quindi V = 2E/k ed F = 2E/n. Mettili nella formula e dividi per 2E:

**1/k + 1/n = 1/2 + 1/E.**

A destra c’è più di 1/2. Con n e k da 3 in su, ci sono solo cinque coppie che ci riescono: 3 e 3, 3 e 4, 4 e 3, 3 e 5, 5 e 3.

### more
Per esempio n = 3 e k = 5: 1/5 + 1/3 = 8/15, e 8/15 − 1/2 = 1/30. Quindi E = 30: è l’icosaedro.

Con n = 3 e k = 6 viene 1/6 + 1/3 = 1/2, e non resta niente per 1/E: sono i sei triangoli che coprono il piano.

## section history
title: Una lettera del 1750

*Storia documentata.* Leonhard Euler, in italiano Eulero, scrive la formula nel 1750 in una lettera all’amico Christian Goldbach. In un primo articolo ammette di non saperla dimostrare. Nel secondo dà una dimostrazione, che però aveva un difetto.

### explain
Una dimostrazione completa la dà Legendre nel 1794, con gli angoli sulla sfera: è quella di questa lezione.

Nel 1813 Lhuilier si accorge che con i buchi la formula cambia. Da domande così è nata una parte nuova della matematica, la **topologia**, che studia ciò che resta uguale quando una forma si piega e si allunga senza strapparla.

## section football
title: Le cuciture di un pallone

Il pallone classico ha 12 pentagoni e 20 esagoni. Fra un pezzo e l’altro c’è una cucitura, in oro. Le cuciture si incontrano nei punti viola.

### explain
Prova a contarle sulla figura: è quasi impossibile non sbagliare. Con la formula bastano due conti.

## question seams

Quante sono le cuciture? Ricorda che ognuna è di due pezzi.

### answer
Novanta. I lati dei pezzi sono 12 × 5 + 20 × 6 = 180, e ogni cucitura ne unisce due: 180 : 2 = 90.

## question meeting-points

In quanti punti si incontrano le cuciture? Le facce sono 12 + 20 = 32.

### answer
Sessanta: V = 2 + 90 − 32 = 60. Non c’è stato bisogno di contarli.
