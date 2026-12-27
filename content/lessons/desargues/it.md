<!--
Testo italiano della lezione su Desargues. Ogni blocco comincia con "## <tipo> <id>", come in
lesson.yaml. A′B′C′ è l'ombra, o l'immagine, di ABC.
-->

# Due triangoli in prospettiva

## entry desargues-theorem
title: Teorema di Desargues
search: Desargues; triangoli in prospettiva; triangoli omologici; tre punti allineati; geometria proiettiva

Se le rette che uniscono i vertici corrispondenti di due triangoli passano per uno stesso punto, i lati corrispondenti si incontrano in tre punti che stanno su una retta.

## given shadow
title: una sagoma, una lampada e un’ombra

La sagoma ABC sta su un foglio in piedi sul pavimento. La lampada è in O. L’ombra sul pavimento è A′B′C′.

## given drawing
title: due triangoli su un solo foglio, in prospettiva da O

A′ sta sulla retta OA, B′ sulla retta OB, C′ sulla retta OC.

## assumption sheets-share-a-line
title: due fogli che si tagliano hanno in comune una retta

Prendi due fogli piani, che continuano senza fine. Se si incontrano e non sono lo stesso foglio, i punti che hanno in comune formano una retta.

## section situation
title: Situazione

Un bastone è piantato per terra, e il sole gli fa ombra. L’ombra comincia proprio dal piede del bastone. È lì che bastone e ombra si toccano.

Se il bastone è storto, succede lo stesso. E se non arriva a terra? Allora basta prolungarlo con la mente, e prolungare anche l’ombra.

### explain
Da questa osservazione così semplice viene uno dei teoremi più importanti della geometria proiettiva. Porta il nome di Girard Desargues.

Di solito lo si incontra come un disegno piatto pieno di linee, e sembra una coincidenza. Nello spazio, invece, si vede.

## section shadow
title: Una sagoma e la sua ombra

Un triangolo di cartone, ABC, sta su un foglio in piedi. La lampada O lo proietta sul pavimento: l’ombra è A′B′C′.

Il lato BC e la sua ombra B′C′, prolungati, si toccano in X, proprio dove il foglio incontra il pavimento.

### explain
Gira la figura con un dito, e sposta i vertici della sagoma. L’ombra cambia, e X si muove, ma non lascia mai lo spigolo.

Il foglio in piedi e il pavimento sono come le due pagine di un libro aperto. Lo spigolo in comune è la costola del libro.

## question where-meet
on-floor-only: Sul pavimento, in un punto qualunque
on-spine: Sullo spigolo fra il foglio in piedi e il pavimento
never: Da nessuna parte

Un triangolo di cartone sta su un foglio in piedi, e una lampada ne fa l’ombra sul pavimento. Prolunga un lato del triangolo e prolunga la sua ombra. Dove si incontrano?

### answer
Sullo spigolo. Il lato, prolungato, resta sul foglio in piedi. L’ombra, prolungata, resta sul pavimento. Se si incontrano, può succedere solo dove i due fogli si toccano.

## section statement
title: Il teorema di Desargues

Due triangoli sono **in prospettiva** da O quando le rette AA′, BB′ e CC′ passano tutte per O.

Allora **i lati corrispondenti si incontrano in tre punti, X, Y e Z, che stanno su una stessa retta**.

### explain
Ecco chi incontra chi:

- BC e B′C′ si incontrano in X;
- CA e C′A′ si incontrano in Y;
- AB e A′B′ si incontrano in Z.

Sposta i vertici come vuoi: i tre punti si muovono, ma restano in fila. Qui è tutto su un foglio solo, e il motivo non si vede.

Se due lati sono paralleli, il loro incontro è un [punto all’infinito](#/points-at-infinity/direction). Il teorema vale ancora.

## section in-space
title: Nello spazio si vede

Partiamo dalla sagoma e dalla sua ombra: due triangoli su due fogli diversi. Qui il teorema si dimostra quasi solo guardando.

### explain
Servono due cose: capire perché un lato e la sua ombra si incontrano, e capire dove.

## step wall
title: Una parete per ogni lato

I raggi che passano per il lato BC formano una parete piatta. Contiene la lampada, il lato BC e la sua ombra B′C′.

### explain
Il triangolo OB′C′ è un pezzo di quella parete. B sta sul raggio OB′, C sta sul raggio OC′: quindi tutto il lato BC sta nella parete.

## step meet
title: Un lato incontra la sua ombra

BC e B′C′ sono due rette della stessa parete. Quindi si incontrano, in un punto X.

### explain
È il passaggio che conta. Due rette prese a caso nello spazio di solito non si incontrano: una passa sopra l’altra. Queste due sì, perché stanno su un piano comune.

Se fossero parallele, X sarebbe un punto all’infinito.

## step spine
title: Dove si incontrano

X sta sulla retta BC, quindi sta sul foglio in piedi. Sta anche sulla retta B′C′, quindi sta sul pavimento.

I punti che stanno su tutti e due i fogli formano una retta sola: lo spigolo. X è lì.

### explain
Dove sia la lampada non importa. Non importa neppure che forma ha la sagoma.

## step three
title: Tutti e tre sullo spigolo

Lo stesso discorso vale per gli altri due lati. Anche Y e Z stanno sullo spigolo.

Quindi X, Y e Z sono su una stessa retta.

### explain
Ogni lato ha la sua parete, e sono tre pareti diverse. Ma i fogli sono sempre gli stessi due, e hanno in comune una retta sola.

## section lifted
title: Su un foglio solo

E se i due triangoli stanno sullo stesso foglio? Lo spigolo non c’è più, e il ragionamento di prima si ferma.

L’idea è di sollevare il disegno. Troviamo nello spazio un triangolo solo, che faccia **tutti e due** i triangoli come ombre.

### explain
Un triangolo con due ombre ha bisogno di due lampade. Tutta la dimostrazione sta nel metterle nel posto giusto.

## step drawing
title: Il disegno per terra

Metti il disegno sul pavimento. A e A′ sono in fila con O, e così B e B′, C e C′.

### explain
È la stessa figura dell’enunciato, vista di sbieco. Le rette per O sono tratteggiate.

## step lamps
title: Due lampade su un palo

Pianta un palo in O, dritto. Metti una lampada in cima, T, e una più in basso, S.

I raggi TA e SA′ si incrociano in un punto P, a mezz’aria.

### explain
Perché si incrociano? Il palo e la retta OA stanno su un unico piano verticale. Su quel piano ci sono T, S, A e A′, quindi anche i due raggi.

La lampada più bassa fa ombre più lunghe: per questo S va con il punto più lontano da O, A′.

## step hanging
title: Un triangolo a mezz’aria

Fai lo stesso con B e con C, e trovi Q ed R. Il triangolo PQR è sospeso sopra il pavimento.

Accendi solo la lampada in alto, T. L’ombra di PQR è ABC.

### explain
P sta sul raggio TA, quindi la sua ombra cade in A. Nello stesso modo l’ombra di Q cade in B, e quella di R in C.

Qui si vedono solo i raggi di T, per non riempire la figura di linee.

## step second-shadow
title: Lo stesso triangolo, un’altra ombra

Ora spegni T e accendi la lampada in basso, S. Il triangolo sospeso non si è mosso, ma la sua ombra è A′B′C′.

### explain
P sta anche sul raggio SA′: l’avevamo scelto proprio dove i due raggi si incrociano. Quindi da S la sua ombra cade in A′. Per Q ed R è lo stesso.

I due triangoli del disegno sono due ombre di una cosa sola.

## step touch-down
title: Un lato tocca terra

Prolunga il lato QR fino al pavimento. Dove tocca terra, tocca anche la sua ombra, come il bastone.

Di ombre ne ha due, BC e B′C′. Quindi passano tutte e due per quel punto: è X.

### explain
Un punto che sta già per terra è l’ombra di sé stesso, con qualunque lampada. Ecco perché le due ombre si incontrano proprio lì.

Se QR non scende mai, perché è orizzontale, le due ombre sono parallele a QR, e X è all’infinito.

## step one-line
title: Una retta sola

Anche RP e PQ, prolungati, toccano terra: in Y e in Z. I tre punti stanno sul foglio del triangolo PQR, e stanno sul pavimento.

Due fogli diversi si tagliano in una retta. Quindi X, Y e Z sono in fila.

### explain
Lo spigolo del libro è tornato. È dove il foglio del triangolo sospeso incontra il pavimento. Nel disegno piatto non si vedeva, perché mancava una pagina.

### more
Il palo può essere piantato anche storto, e le lampade possono stare a qualunque altezza, purché diversa. Basta che nessuno dei raggi che servono risulti parallelo all’altro, e una scelta così si trova sempre.

## section parallel-sides
title: La via corta

C’è un’altra strada, che non esce dal foglio. Si guarda il disegno da un posto in cui la retta XY finisce [all’infinito](#/points-at-infinity/line).

Allora BC è parallelo a B′C′, e CA è parallelo a C′A′. Resta da mostrare che anche AB è parallelo ad A′B′.

### explain
Bastano i [triangoli simili](#/vi4):

- BC e B′C′ sono paralleli, quindi OB′ : OB = OC′ : OC;
- CA e C′A′ sono paralleli, quindi OC′ : OC = OA′ : OA;
- i tre rapporti sono uguali, quindi A′B′C′ è ABC ingrandito da O. Un ingrandimento manda ogni lato in un lato parallelo.

Così anche Z è all’infinito, insieme a X e Y: i tre punti stanno sulla retta all’infinito. Tornando al disegno di partenza restano in fila, perché cambiare punto di vista porta rette in rette.

### more
Se le rette AA′, BB′ e CC′ sono parallele, invece di passare per O, il conto cambia ma il risultato è lo stesso. AA′, BB′ e CC′ sono tre segmenti uguali e paralleli, e A′B′C′ è ABC che è scivolato.

## section bent
title: Un piano dove non è vero

Prendi il piano di sempre, e una retta orizzontale: il confine. Cambia una regola sola. Le rette che salgono verso destra, passato il confine, continuano **con metà della pendenza**.

Anche qui per due punti passa una retta sola. Ma il teorema di Desargues non vale più.

### explain
Nella figura quasi tutto sta sotto il confine, dove le rette sono quelle di sempre. Solo B′C′ sale verso destra e lo supera, quindi si piega.

Senza la piega incontrerebbe BC in W, in fila con Y e Z. Piegata lo incontra in X, che è fuori dalla fila.

*Storia documentata.* Questo piano porta il nome di Forest Ray Moulton, un astronomo americano. L’articolo in cui lo descrive è del 1902.

### more
Le altre rette, quelle orizzontali, verticali o che scendono verso destra, non si piegano. Un punto all’infinito resta uno per direzione, e si prende la direzione che la retta ha sotto il confine.

## section why-space
title: Che cosa c’entra lo spazio

Nella dimostrazione con le due lampade non abbiamo misurato niente. Né lunghezze, né angoli: solo punti, rette e fogli.

Quindi il teorema vale in **ogni** piano che sta dentro uno spazio. Il piano con le rette piegate non può essere il foglio di nessuno spazio.

### explain
*Storia documentata.* David Hilbert ne parla nel libro sui [fondamenti della geometria](#/hilbert). Dimostra che le regole del piano su punti, rette e ordine non bastano per avere il teorema.

Serve qualcosa in più, e ci sono due strade:

- le regole dello spazio, come nella dimostrazione con le lampade;
- tutte le regole sulle figure uguali, come nella via corta, che usa i triangoli simili.

È un fatto sorprendente. Un teorema che parla solo di un foglio può aver bisogno di uscire dal foglio.

## section door
title: L’ombra di una porta

Una porta è aperta, e una lampada ne fa l’ombra sul pavimento. Il bordo in alto, CD, è parallelo al pavimento.

La sua ombra C′D′ gli è parallela. È sempre lo stesso teorema, con l’incontro all’infinito.

### explain
Così si controlla un’ombra in un disegno. Prolunga un bordo e la sua ombra: devono incontrarsi dove l’oggetto, prolungato, tocca terra. Se il bordo è orizzontale, l’ombra deve essergli parallela.

Se non succede, l’ombra è sbagliata. Vale con una lampada, e vale con il sole.

C’è un altro teorema fatto solo di punti, rette e incroci: parte da [sei punti su un cerchio](#/pascal).

## question top-edge
towards: Si avvicina alla linea della porta da una parte
away: Dipende da dove sta la lampada
level: È parallela al bordo

Il bordo in alto di una porta è orizzontale. Com’è la sua ombra sul pavimento?

### answer
Parallela al bordo, dovunque sia la lampada. Il bordo non tocca mai terra, quindi non può incontrare la sua ombra: il loro punto comune è all’infinito.
