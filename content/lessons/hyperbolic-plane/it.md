<!--
Testo italiano della lezione sul piano iperbolico. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
s è la strada più breve fra A e B; α, β e γ sono gli angoli del triangolo sulle quattro mappe.
-->

# Il piano iperbolico

## entry hyperbolic-plane
title: Piano iperbolico
search: piano iperbolico; geometria iperbolica; geometria non euclidea; non euclidea; Lobačevskij; Lobachevsky; Bolyai; disco di Poincaré; Klein

Uno spazio in cui valgono le ipotesi della geometria neutra. Per un punto esterno a una retta passano infinite rette disgiunte da essa, invece della sola parallela richiesta dalla formulazione di Playfair.

## entry point-at-infinity
title: Punto all’infinito
search: punto all’infinito; punti all’infinito; punto ideale; infinito; bordo del disco

Nel piano iperbolico, uno dei due punti del bordo della mappa a cui arriva una retta. Non appartiene al piano: camminando sulla retta ci si avvicina senza raggiungerlo mai.

## section situation
title: Situazione

Immagina un modello a forma di disco. Nella storia fa sempre più freddo verso il bordo, e ogni oggetto, compreso il tuo metro, si rimpicciolisce sul disegno. Di quale metro ti fideresti per confrontare due passi?

### explain
Chi guarda il disegno può confrontare i centimetri sulla carta. Chi cammina confronta ciascun passo con il metro che porta con sé. Individua quale dei due osservatori vede cambiare la lunghezza disegnata.

## section try-it
title: Provalo

Con la matita, vai dal centro a metà della strada che manca al bordo. Ripeti prendendo metà di quel che resta. Con un numero finito di tratti raggiungi il bordo?

### explain
La regola della matita dimezza il resto sul foglio. Nella figura, OA e DE misurano invece lo stesso numero di unità del piano iperbolico: i trattini li identificano come uguali. La distanza al bordo resta infinita in questa misura.

### more
*Storia documentata.* Poincaré descrisse un mondo simile in *La scienza e l’ipotesi*.

Con raggio disegnato di 10 cm, dieci dimezzamenti lasciano circa 0,09766 mm. Dieci passi di una unità iperbolica, dal centro e verso il bordo, lasciano circa 0,00908 mm. Il secondo calcolo usa 100 × (1 − tanh 5) millimetri. Il passo OA nella figura si può cambiare.

## question reach-edge
ten: Una decina
thousand: Un migliaio
never: Non ci arrivi mai

Quanti passi servono per arrivare al bordo?

### answer
Non ci arrivi mai: manca sempre un pezzo. E non te ne accorgi, perché il tuo metro rimpicciolisce con te. Nella figura i passi sono tutti uguali, misurati con il metro di quel mondo. Trascina A per cambiare il passo.

## section shortest
title: La strada più breve

Nel disegno iniziale A e B sono a pari altezza, sopra il centro O. La corda orizzontale che li unisce non passa per O. Quale percorso sulla mappa richiede meno passi nel piano iperbolico?

### explain
P parte dal punto medio della corda disegnata. M è invece il punto medio del **segmento geodetico** s. Sposta P da un punto all’altro e confronta AP + PB con s. La disuguaglianza triangolare diventa un’uguaglianza solo quando P sta sul segmento chiuso da A a B.

Prova «Sul diametro» e «Oltre B». In entrambi i casi i punti sono allineati sulla mappa. Nel secondo percorso superi B e torni indietro.

### more
La retta geodetica continua oltre A e B nelle due direzioni. Sulla carta tende a due punti ideali. [Confronta l’angolo al bordo e l’incrocio interno](#/hyperbolic-plane/rim-angle).

## question which-side
straight: Dritta, lungo la riga da A a B
centre: Piegando verso il centro
edge: Piegando verso il bordo

Con le posizioni iniziali, quale percorso è il più breve nel piano?

### answer
Il segmento s piega verso il centro sulla carta. Passando per il punto medio della corda disegnata fai più strada. Se la retta passa per O, s è invece un tratto di diametro.

## entry disk-geodesic
title: Geodetica nel disco di Poincaré
search: geodetica disco; retta di Poincaré; diametro; arco ortogonale; geodetica iperbolica

Nel disco di Poincaré una retta si disegna come un diametro o un arco di circonferenza perpendicolare al bordo ai due estremi ideali. Nel piano appartengono alla retta solo i punti interni.

## section rim-angle
title: Al bordo e all’incrocio

Segui il diametro orizzontale fino a I. In I confronta il raggio OI e la tangente al bordo, lungo CI. Formano un angolo retto sulla carta. In quale punto puoi appoggiare il goniometro se viaggi nel piano iperbolico?

### explain
Per la retta curva scegli la circonferenza con centro C, sulla tangente al disco in I, a distanza di un raggio da I. Il tratto interno va da I a J. In entrambi gli estremi i due raggi sono perpendicolari. Ruotali di un quarto di giro: ottieni le due tangenti, ancora perpendicolari. La simmetria rispetto a OC scambia I e J.

Questo verifica la regola di disegno di Poincaré nell’esempio. I e J sono punti ideali al bordo. Un viaggiatore non arriva lì. In O, invece, due diametri si incrociano dentro il piano e l’apertura può essere diversa da 90°. [Confronta i due modelli all’incrocio](#/hyperbolic-plane/true-angles).

## question inside-angle

Al centro O il raggio obliquo forma 35° con OI. Quanti gradi misura l’angolo fra questi due diametri, seguendo i raggi indicati?

### answer
35°. In O le tangenti sono le direzioni dei due diametri. Il retto in I riguarda la tangente alla retta e la tangente al bordo, in un altro punto sulla carta.

## section two-parallels
title: Almeno due parallele

Questo è il **piano iperbolico**. Per un punto esterno a una retta passano infinite rette disgiunte. Nella formulazione di Playfair la parallela dovrebbe essere una sola. Per controllare la condizione originale di Euclide, [confronta gli angoli interni](#/euclid-in-the-hyperbolic-plane/fifth-test).

Qui la retta è quella per A e B, e il punto è P.

### explain
**Che cosa provare.** Porta C verso il basso, piano. Per un bel po’ non succede niente: la retta gira e non incontra l’altra. Poi, da un certo punto in avanti, compare X.

Nel piano di Euclide non ci sarebbe questo spazio di manovra. La parallela per P è una sola, e appena la giri incontra l’altra retta, magari lontanissimo.

**L’errore da evitare.** Pensare che le rette finiscano al bordo, e che per questo non facciano in tempo a incontrarsi. Vanno avanti senza fine: è la mappa che finisce.

### more
Dove sta il confine fra le rette che la incontrano e quelle che non la incontrano? È la domanda della lezione [Due tipi di parallele](#/hyperbolic-parallels).

## question how-many
two: Due e basta
endless: Infinite

Quante rette complete passano per P senza incontrare quella per A e B?

### answer
Infinite. Le due rette iniziali sono esempi. Dal punto P mira ai due estremi ideali di AB: sono le due direzioni limite. Fra le rette limite c’è un intero intervallo di rette disgiunte. Un trascinamento ne mostra soltanto alcune. [Confronta le tre posizioni](#/hyperbolic-parallels/try-it).

## section history
title: Chi l’ha scoperto

*Storia documentata.* Nel 1733 Gerolamo Saccheri studiò che cosa segue cambiando l’ipotesi sulle parallele. Nell’Ottocento Nikolaj Lobačevskij e János Bolyai pubblicarono le loro costruzioni della geometria iperbolica.

### explain
Saccheri cercava una contraddizione. Un risultato sorprendente, da solo, non è una contraddizione. Per verificare la coerenza serve un modello con regole precise. [Perché ci si può fidare](#/consistency).

## section four-maps
title: Quattro mappe

Segui il lato AB nelle quattro mappe dello stesso triangolo. Sul disegno può essere un arco o un tratto diritto.

### explain
Le letture sotto la figura sono misure **intrinseche**. Per esempio, mostrano quanti passi di lunghezza unitaria servono per percorrere AB nel piano iperbolico. La lunghezza sullo schermo può cambiare da carta a carta.

## question what-changes
lengths: Le lunghezze dei lati
angles: Gli angoli
nothing: Nessuna misura

Quando passi da una mappa all’altra, che cosa cambia nelle misure del triangolo?

### answer
Niente: cambia il disegno, non il triangolo. Passa da una mappa all’altra e guarda le misure sotto la figura. Poi trascina un vertice su una mappa: lo ritrovi spostato sulle altre.

## scene triangle
title: Poincaré

Le rette sono diametri o archi che raggiungono il bordo perpendicolarmente. I cerchi grigi segnano le distanze intrinseche 1, 2 e 3 dal centro.

## scene klein
title: Klein

Le rette sono dritte: corde del disco.

## scene half
title: Semipiano

Il bordo è orizzontale. Le rette sono semicirconferenze perpendicolari al bordo oppure semirette verticali.

## scene bowl
title: Iperboloide

Si vede il foglio superiore. Le rette sono sezioni di piani che passano per l’origine sotto quel foglio.

## section true-angles
title: Angoli veri

Rifletti P nella retta AB e chiama P′ il punto ottenuto. Il segmento PP′ incontra la retta nel suo punto medio Q. La riflessione fissa Q e scambia i versi QP e QP′.

### explain
La direzione QI lungo AB resta ferma, dove I è l’estremo ideale verso cui si procede da A a B. I due angoli adiacenti ai lati di QI sono uguali per riflessione. Insieme fanno 180°, quindi ciascuno vale 90°. QI resta definito anche se Q coincide con A o B.

Per confrontare le carte, segui in Q le due tangenti verso P e verso I. Prova prima «Piede in B», poi «Lontano dal centro». Al centro anche Klein può mostrare un retto. Fuori centro l’aspetto può cambiare, mentre la misura intrinseca resta 90°.

### more
Se una carta fedele mostrasse tutti e tre i lati di ogni triangolo come segmenti dritti e conservasse tutti gli angoli, la somma sarebbe 180°. Nei [triangoli iperbolici](#/hyperbolic-triangles/statement) non degeneri la somma è strettamente minore.

## question which-map
poincare: Quella di Poincaré
klein: Quella di Klein
both: Tutte e due

Quale carta conserva ogni angolo, in ogni posizione?

### answer
Quella di Poincaré. Nel modello di Klein le rette sono corde, ma soltanto qualche incrocio mantiene la stessa apertura sul disegno.

## scene corner
title: Poincaré

In Q guarda la direzione delle due rette.

## scene corner-klein
title: Klein

Le stesse due rette, e lo stesso angolo in Q.

## section name
title: Perché «iperbolico»

Segui la retta da A verso B per avvicinarti a I. Poi inverti il verso e cerca J. Conta i due **estremi ideali**.

### explain
I e J stanno sulla mappa ma fuori dal piano iperbolico. In nessuno dei due versi esiste un ultimo passo che ti porti al bordo.

### more
In geometria proiettiva, i due versi di una retta euclidea individuano un solo punto all’infinito. Qui contiamo due punti ideali distinti. L’iperboloide è invece il nome della superficie su cui si rappresenta lo stesso piano.

## question how-many-ends
none: Nessuno
one: Uno
two: Due

Quanti estremi ideali distinti ha una retta?

### answer
Due, I e J. Invertire il viaggio li scambia.

## section clocks
title: Dove lo ritrovi

Tre orologi partono insieme da uno stesso punto e viaggiano ciascuno a velocità costante. Segna il luogo e l’istante in cui ciascuno indica un’ora di tempo proprio. La posizione è disegnata in orizzontale e il tempo dell’osservatore in verticale.

### explain
Per l’osservatore fermo con A, il segno di A è il più basso. Rispetto a un osservatore che viaggia con B cambiano le coordinate, e B diventa il più basso. La geometria iperbolica qui viene dalla metrica dello spaziotempo sulla superficie, non dalla misura euclidea su una ciotola.

### more
La velocità della luce è un limite. Nessuno degli orologi materiali della figura la raggiunge.

## question clock-at-rest
bottom: Nel punto più basso
side: A mezza altezza
rim: Sul bordo

Per l’osservatore che viaggia con A, dov’è il segno di A?

### answer
Nel punto più basso. Per A passa un’ora mentre i suoi compagni in moto impiegano più tempo, nel sistema di riferimento di A, per segnare la loro ora.
