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

In un poliedro convesso, i vertici meno gli spigoli più le facce fanno 2. Convesso significa che il segmento fra due punti qualsiasi del solido resta tutto nel solido.

## given convex
title: il solido non ha rientranze

Le facce sono piane, e il segmento fra due punti qualunque del solido resta dentro il solido.

## assumption onto-the-sphere
title: Il solido si gonfia su una sfera

Da una luce interna al poliedro convesso, ogni raggio esce una sola volta prima di raggiungere la sfera che lo circonda. A ogni punto della sfera corrisponde quindi un solo punto della **superficie** del poliedro. Gli spigoli si proiettano in archi di cerchio massimo.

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

Immagina di tagliare via una punta del cubo con un solo taglio piano. Al posto della punta compare una piccola faccia triangolare. Prova a prevedere come cambiano i tre conteggi.

### explain
Nel cubo conta i vertici V, togli gli spigoli E e aggiungi le facce F. Ottieni 8 − 12 + 6 = **2**.

Confronta il cubo intero con quello tagliato.

- Vertici: uno sparisce e ne nascono 3. Sono **2 in più**.
- Spigoli: nascono i 3 lati del triangolino. Sono **3 in più**.
- Facce: il triangolino è una faccia nuova. È **1 in più**.

2 − 3 + 1 fa 0. Il risultato resta 2. Scegli ora il tetraedro, la piramide o il prisma. Che cosa ritrovi ogni volta?

## question clip-corner
two: Due in più
three: Tre in più
four: Quattro in più

Quanti spigoli in più avrà il cubo tagliato?

### answer
Tre. I tre spigoli che arrivavano alla punta si accorciano, ma rimangono. Si aggiungono i tre lati del triangolino. Scegli «Cubo tagliato» per riconoscerli.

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

Un poliedro è **convesso** se il segmento fra due punti qualsiasi del solido resta tutto nel solido. Per ogni poliedro convesso, con V vertici, E spigoli e F facce, vale

**V − E + F = 2.**

### explain
In parole: se metti insieme i vertici e le facce, sono sempre **due in più** degli spigoli. Nel cubo 8 + 6 fa 14, e gli spigoli sono 12.

Si chiama **formula di Eulero**. Non parla di lunghezze né di angoli, ma solo di quanti pezzi ci sono e di come sono attaccati.

Serve a contare di meno. Il dodecaedro ha 12 pentagoni, quindi 12 × 5 : 2 = 30 spigoli. I vertici si trovano senza guardarli: V = 2 + 30 − 12 = 20.

## question icosahedron-corners

L’icosaedro ha 20 facce, tutte triangoli. Quanti vertici ha?

### answer
Dodici. Gli spigoli sono 20 × 3 : 2 = 30. Poi V = 2 + 30 − 20 = 12.

## section ray
title: Una luce dentro il cubo

Una sfera racchiude un cubo trasparente. Al centro di entrambi, in O, c’è una lampadina. Un taglio per O parallelo a una faccia mostra un quadrato dentro una circonferenza.

Trascina P lungo il lato destro. Segui la luce da O fino a Q.

### explain
Il raggio passa per X mentre è ancora dentro il cubo. Incontra poi il bordo del quadrato e prosegue fino alla circonferenza. Per proiettare la superficie del cubo sulla sfera, quale punto devi abbinare a Q?

## question exit
inside: X, all’interno del cubo
border: P, sulla superficie del cubo
outer: Q, sulla sfera

In quale punto il raggio esce dal cubo?

### answer
In P. Una volta uscito, il raggio non può rientrare. Altrimenti, unendo O al punto in cui rientra, un pezzo del segmento resterebbe fuori dal cubo. Questo è escluso dalla convessità.

Se parti da Q e torni verso O ritrovi proprio P. Lo stesso vale in tutte le direzioni, anche fuori dal piano del disegno. Così ogni punto della superficie del cubo ha un posto sulla sfera e viceversa.

## section air
title: Soffiaci dentro

Immagina che il cubo sia di gomma, e gonfialo con il cursore. Gli spigoli si curvano, le facce diventano pezzi di sfera. **I numeri non cambiano.**

### explain
Immagina di ripetere la [proiezione dalla lampadina](#/euler-formula/ray) per ogni punto della superficie. I vertici diventano punti sulla sfera. Due facce che condividevano uno spigolo continuano a condividerne l’immagine.

Ogni spigolo e la lampadina determinano un piano. Quel piano passa per il centro della sfera, quindi la taglia lungo un [cerchio massimo](#/great-circles). Ecco perché lo spigolo diventa un arco di quel cerchio.

È un gran vantaggio. Sulla sfera conosciamo un fatto preciso: quanto fanno gli angoli di un [triangolo](#/spherical-triangles). Con quello si dimostra la formula.

## section proof
title: Perché fa sempre 2

L’idea è sommare gli stessi angoli in due modi: vertice per vertice, e triangolo per triangolo.

### explain
La figura mostra un cubo gonfiato, ma il ragionamento vale per ogni solido senza rientranze.

## step blow-up
title: Sulla sfera

Proietta la superficie del poliedro convesso sulla sfera da una luce nel centro della sfera, interno al poliedro. Ogni raggio esce una sola volta. Vertici, spigoli e facce si corrispondono uno a uno.

### explain
Puoi seguire [un raggio alla volta](#/euler-formula/ray). Ogni punto di uscita ha una sola immagine e da ogni immagine puoi risalire al punto di uscita. Le facce coprono la sfera senza lasciare spazi e senza sovrapporre i loro interni. I conteggi V, E ed F restano quelli del poliedro.

## step cut
title: Solo triangoli

Dividi ogni faccia in triangoli con diagonali che non si incrociano. Ogni diagonale spezza una faccia in due. Aggiungi **uno spigolo e una faccia**, senza creare vertici.

### explain
Su ogni faccia convessa puoi partire da un vertice e unirlo a tutti i vertici che non gli sono vicini. Sulla sfera vedi le immagini di queste diagonali in oro.

Per distinguere i nuovi conteggi scriviamo **E′** e **F′**, da leggere «E primo» e «F primo». Confronta il cubo prima e dopo le sei diagonali.

- Prima, 8 vertici, 12 spigoli e 6 facce. Il conto è 8 − 12 + 6 = 2.
- Dopo, 8 vertici, 18 spigoli e 12 triangoli. Il conto è 8 − 18 + 12 = 2.

Per ogni diagonale togli 1 in più per lo spigolo e aggiungi 1 in più per la faccia. Quindi **V − E + F = V − E′ + F′** per qualunque poliedro di partenza.

## step three-sides
title: Tre lati per triangolo

Ora contiamo i lati degli F′ triangoli. Ciascuno ne ha tre e ogni spigolo è condiviso da due triangoli. Quindi **3 × F′ = 2 × E′**. Dividendo per due ottieni **E′ = 3F′/2**.

### explain
Lo spigolo AQ, in oro, è del triangolo ABQ e anche del triangolo AQP. Contando i lati triangolo per triangolo, ognuno si conta due volte.

Sul cubo iniziale la regola funzionerebbe? Le 6 facce erano quadrati. Infatti 3 × 6 fa 18, mentre 2 × 12 fa 24. Solo dopo le diagonali i due conti coincidono, perché 3 × 12 e 2 × 18 fanno entrambi 36.

## step corners
title: Gli angoli, vertice per vertice

Attorno al vertice A gli angoli fanno un giro: 360°. È così in ogni vertice. In tutto gli angoli fanno **360° × V**.

### explain
Sulla sfera un giro attorno a un punto è sempre di 360°, come nel piano. Sul cubo prima di gonfiarlo non sarebbe vero: lì gli angoli attorno a un vertice fanno 270°.

## step triangles
title: Gli angoli, triangolo per triangolo

Per la formula di Girard ogni triangolo dà 180° più una quota di 720° proporzionale alla parte di sfera che copre. Gli F′ triangoli coprono la sfera intera una volta sola. Il totale è **180° × F′ + 720°**.

### explain
È la formula di Girard. Qui ogni triangolo copre un dodicesimo della sfera, e il di più è 720° : 12 = 60°.

Non importa se i triangoli sono uguali o no: i di più si sommano, e le parti di sfera fanno la sfera intera.

## step put-together
title: Il conto

Abbiamo sommato gli stessi angoli una volta per vertice e una volta per triangolo. Quindi 360° × V = 180° × F′ + 720°. Dividi ogni termine per 360° e ottieni **V = F′/2 + 2**.

### explain
Sostituisci V con F′/2 + 2 ed E′ con 3F′/2 nel conto dei triangoli.

**V − E′ + F′ = F′/2 + 2 − 3F′/2 + F′ = 2.**

Metà di F′ meno tre metà più due metà fa zero. Restano i due giri di 360° contenuti nei 720°.

Togli ora le diagonali. Ogni volta perdi uno spigolo e una faccia, quindi il risultato resta uguale. Anche la proiezione ha lasciato invariati i conteggi. Per il poliedro di partenza vale dunque **V − E + F = 2**.

## section hole
title: E se c’è un buco?

Una cornice di legno è fatta di quattro pezzi, incollati agli angoli. Al centro c’è un buco.

### explain
Immagina di passare un dito attraverso la cornice. Il passaggio va da parte a parte, ma il legno è rivestito da una superficie chiusa, anche sulle pareti interne del passaggio.

### more
Per una superficie chiusa, tutta connessa e orientabile, divisa in facce senza buchi, si può contare il numero di **manici** come quello di una tazza. Orientabile significa che, scegliendo un lato della superficie e seguendolo lungo un percorso chiuso, torni sempre dallo stesso lato.

Il numero dei manici si chiama **genere** e si indica con g. La formula generale è **V − E + F = 2 − 2g**. Qui la usiamo senza dimostrarla. Una sfera ha genere 0, la superficie della cornice ha genere 1. Una scatola senza coperchio ha un bordo libero, quindi la formula per le superfici chiuse non si applica.

## question with-a-hole
two: Ancora 2
less: Meno di 2
more: Più di 2

Quanto fa V − E + F per la cornice?

### answer
Fa 0. Conta anche le giunzioni fra i pezzi come spigoli, perfino dove le due facce sono sullo stesso piano. Trovi 16 vertici, 32 spigoli e 16 facce. Quindi 16 − 32 + 16 = 0.

Pensa invece a un cubo di cartoncino da cui togli una faccia lasciando il bordo. Restano tutti gli 8 vertici e i 12 spigoli, ma solo 5 facce. Ottieni 8 − 12 + 5 = **1**. Togliere il coperchio lascia un bordo libero. Nella cornice il passaggio è rivestito di facce anche all’interno.

## section five-again
title: Di nuovo cinque

La formula dà un’altra strada per i [cinque solidi regolari](#/regular-solids), senza misurare angoli.

### explain
In un poliedro regolare ogni faccia ha lo stesso numero n di lati e in ogni vertice arriva lo stesso numero k di spigoli. Entrambi sono almeno 3. Ogni spigolo appartiene a due facce, quindi n × F = 2E. Ha anche due estremi, quindi k × V = 2E.

Dividi per k e per n rispettivamente. Ottieni V = 2E/k e F = 2E/n. La formula di Eulero diventa 2E/k − E + 2E/n = 2. Aggiungi E a entrambi i membri e dividi tutto per 2E, che è positivo.

**1/k + 1/n = 1/2 + 1/E.**

A destra c’è **più di 1/2**, perché 1/E è positivo. Che cosa succederebbe se n e k fossero entrambi almeno 4? Ogni frazione a sinistra varrebbe al massimo 1/4. Insieme arriverebbero al massimo a 1/2. Dunque uno dei due numeri deve essere 3.

Supponi che n sia 3. Togli 1/3 da entrambi i lati della disuguaglianza. Rimane 1/k > 1/2 − 1/3 = 1/6. Se k fosse 6 o più, 1/k sarebbe al massimo 1/6. Restano quindi 3, 4 e 5.

Se invece k è 3, lo stesso ragionamento vale per n. Scrivendo prima n e poi k, senza ripetere (3, 3), restano **cinque coppie**.

- (3, 3), (3, 4) e (3, 5) corrispondono a tetraedro, ottaedro e icosaedro.
- (4, 3) e (5, 3) corrispondono a cubo e dodecaedro.

Il conto esclude altre coppie. I [cinque modelli](#/regular-solids/statement) mostrano che ciascuna di queste si realizza.

### more
Per esempio n = 3 e k = 5: 1/5 + 1/3 = 8/15, e 8/15 − 1/2 = 1/30. Quindi E = 30: è l’icosaedro.

Con n = 3 e k = 6 viene 1/6 + 1/3 = 1/2, e non resta niente per 1/E: sono i sei triangoli che coprono il piano.

## section history
title: Una lettera del 1750

*Storia documentata.* Leonhard Euler, in italiano Eulero, scrive la formula nel 1750 in una lettera all’amico Christian Goldbach. In un primo articolo ammette di non saperla dimostrare. Nel secondo dà una dimostrazione, che però aveva un difetto.

### explain
Eppstein attribuisce a Legendre, nel 1794, una dimostrazione completa con gli angoli sulla sfera. È l’idea che abbiamo seguito qui.

Nel 1813 Lhuilier si accorge che con i buchi la formula cambia. Da domande così è nata una parte nuova della matematica, la **topologia**, che studia ciò che resta uguale quando una forma si piega e si allunga senza strapparla.

## section kit
title: Bastano gli stecchini?

Vuoi costruire un prisma con due basi pentagonali e cinque facce rettangolari. Quanti stecchini e quante palline servono? Prova a fare i conti prima di aprire la scatola.

## question kit-check
enough: Basta tutto, perché il conto dà 2
missing: Mancano uno stecchino e una pallina
excess: Avanzano uno stecchino e una pallina

Nella scatola trovi 14 stecchini e 9 palline. Per 7 facce il conto torna, perché 9 − 14 + 7 = 2. Il materiale è giusto?

### answer
I lati delle facce sono 2 × 5 + 5 × 4 = 30. Ogni spigolo è contato due volte, quindi servono 15 stecchini. Le palline sono 2 + 15 − 7 = 10. Puoi anche contare cinque punte per base.

Mancano una pallina e uno stecchino. Togliere 1 dai vertici abbassa il risultato di 1, ma togliere 1 dagli spigoli lo rialza di 1. **Due errori si compensano.** Se il conto fallisce sai che qualcosa è sbagliato. Se torna, devi ancora controllare i singoli numeri.

## section football
title: Le cuciture di un pallone

Il pallone classico ha 12 pentagoni e 20 esagoni. Fra un pezzo e l’altro c’è una cucitura, in oro. Le cuciture si incontrano nei punti viola.

### explain
Prova a contare le cuciture sulla figura. Poi prova partendo dai lati dei pezzi. Per quale dei due problemi qui sotto ti serve la formula di Eulero se parti da quei lati?

## question seams

Quante sono le cuciture? Ricorda che ognuna è di due pezzi.

### answer
Novanta. I lati dei pezzi sono 12 × 5 + 20 × 6 = 180, e ogni cucitura ne unisce due. Basta il doppio conteggio, 180 : 2 = 90.

## question meeting-points

In quanti punti si incontrano le cuciture? Le facce sono 12 + 20 = 32.

### answer
Qui usiamo la formula di Eulero. Con 90 cuciture e 32 facce otteniamo V = 2 + 90 − 32 = **60**. Puoi tornare alla figura e riconoscere in ogni punto viola un vertice del modello.
