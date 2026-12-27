<!--
Testo italiano della lezione sul teorema di Pascal. Ogni blocco comincia con "## <tipo> <id>",
come in lesson.yaml. I lati opposti dell’esagono hanno lo stesso colore.
-->

# I sei punti di Pascal

## entry pascal
title: Teorema di Pascal
search: Pascal; esagono inscritto; esagramma mistico; sei punti; conica; ellisse; geometria proiettiva

Se sei punti A, B, C, D, E e F stanno su un cerchio, gli incroci delle rette AB e DE, BC ed EF, CD e FA stanno su una retta. Vale anche per le ombre del cerchio: ellisse, parabola e iperbole.

## given six-points
title: sei punti su un cerchio

A, B, C, D, E e F sono sei punti diversi di un cerchio, uniti in quest’ordine.

## section situation
title: Situazione

Segna sei punti a caso sul bordo di un piatto. Uniscili con un filo, in un ordine qualunque, fino a tornare al primo. Dove il filo si incrocia, può esserci una regola?

### explain
Un ordine qualunque vuol dire che il filo può andare avanti e indietro, da una parte all’altra del piatto. Viene fuori un groviglio di sei tratti.

La regola c’è, e nessuno se l’aspetta. Per dimostrarla ci serve quello che abbiamo imparato con i [quattro punti in fila](#/cross-ratio).

## section three-crossings
title: Tre incroci

Il filo passa per A, B, C, D, E, F e torna ad A. Il primo tratto e il quarto, AB e DE, si dicono **opposti**. Lo sono anche BC ed EF, e poi CD e FA.

Ogni coppia di tratti opposti si incrocia in un punto. Sono tre punti in tutto.

### explain
Nella figura i tratti opposti hanno lo stesso colore. X è l’incrocio dei due tratti viola, Y dei due oro, Z dei due rosa.

Trascina i sei punti lungo il cerchio. Se due tratti non arrivano a incrociarsi, si prolungano.

## question what-shape
triangle: Un triangolo, ogni volta diverso
row: Tre punti in fila
on-circle: Tre punti su un altro cerchio

I sei punti sono messi a caso. Che cosa formano i tre incroci?

### answer
Tre punti in fila, sempre. Puoi spostare i sei punti come vuoi: X, Y e Z si muovono, ma restano su una retta.

## section statement
title: Il teorema di Pascal

Sei punti A, B, C, D, E e F stanno su un cerchio. Allora questi tre incroci **stanno su una retta**:

- X, delle rette AB e DE;
- Y, delle rette BC ed EF;
- Z, delle rette CD e FA.

### explain
Contano le rette intere, non solo i tratti fra due punti. Così il teorema vale anche quando l’esagono non si incrocia, e X, Y e Z cadono fuori dal cerchio. Prova a mettere i sei punti in ordine, uno dopo l’altro.

Guarda anche che cosa non c’è: nessuna lunghezza e nessun angolo. Solo punti, rette e incroci, come nel teorema di [Desargues](#/desargues).

### more
Se due rette opposte sono parallele, il loro incrocio è un punto all’infinito. Il teorema vale ancora, e ne vediamo un caso più avanti.

Sei punti si possono unire in tanti ordini diversi. Ogni ordine dà i suoi tre incroci, e la sua retta.

## section proof
title: Perché sono in fila

Guardiamo gli stessi quattro punti del cerchio da due posti, A ed E. Dal bordo di un cerchio, gli angoli sono gli stessi. Quindi è lo stesso anche il birapporto.

### explain
Il piano è questo. Prima troviamo due quaterne di punti in fila, una sulla retta CD e una sulla retta BC. Poi vediamo che hanno lo stesso birapporto. Infine le guardiamo tutte e due da X.

## step two-more
title: Altri due incroci

Chiama P l’incrocio di CD con AB, e Q l’incrocio di BC con DE.

### explain
Sulla retta CD ora ci sono quattro punti: D, C, P e Z. Sulla retta BC ce ne sono altri quattro: Q, C, B e Y.

La dimostrazione è tutta un confronto fra queste due file.

## step from-a
title: Da A, sulla retta CD

Guarda da A i punti D, C, B e F del cerchio. I raggi tagliano la retta CD in D, C, P e Z.

### explain
Il raggio per B è la retta AB, che taglia CD in P. Il raggio per F è la retta FA, che taglia CD in Z. D e C stanno già sulla retta CD.

Quindi il birapporto (D, C; P, Z) dipende solo dagli angoli in A fra questi quattro raggi.

## step from-e
title: Da E, sulla retta BC

Ora guarda da E gli stessi punti D, C, B e F. I raggi tagliano la retta BC in Q, C, B e Y.

### explain
Il raggio per D è la retta DE, che taglia BC in Q. Il raggio per F è la retta EF, che taglia BC in Y.

Quindi (Q, C; B, Y) dipende solo dagli angoli in E.

## step same-angles
title: Gli stessi angoli

Da A e da E si vedono gli stessi archi. Gli angoli sullo stesso arco sono uguali, e quindi i due birapporti sono uguali:

(D, C; P, Z) = (Q, C; B, Y).

### explain
Nella figura è segnato l’angolo che va da D a C, visto da A e visto da E. Lo stesso vale per gli altri archi: è la [regola degli angoli sul cerchio](#/sines/running).

A volte A ed E stanno da parti opposte di una corda. Allora i due angoli non sono uguali, ma insieme fanno 180°. Il seno è lo stesso, e al birapporto servono solo i seni.

### more
Bisogna controllare anche da che parte stanno i punti. La corda DC divide il cerchio in due archi. B e F stanno sullo stesso arco oppure su archi diversi, e questo si vede allo stesso modo da A e da E.

## step from-x
title: Tutte e due da X

Mettiti in X e porta la retta CD sulla retta BC. D va in **Q**, C resta fermo, P va in **B**.

Z va in un punto della retta BC: quello dove arriva la retta XZ.

### explain
X sta su DE: per questo la retta per X e D arriva in Q. X sta anche su AB: per questo la retta per X e P arriva in B.

Non sappiamo ancora dove arriva la retta XZ. Sappiamo però che il birapporto non cambia: Q, C, B e il punto d’arrivo hanno lo stesso birapporto di D, C, P e Z.

## step in-a-row
title: Il quarto punto è uno solo

Il punto d’arrivo e Y hanno lo stesso birapporto, con gli stessi tre punti Q, C e B. Ma di punti così ce n’è uno solo.

Quindi la retta XZ arriva proprio in Y: **X, Y e Z sono in fila**.

### explain
È il risultato della lezione precedente: fissati tre punti e il birapporto, il quarto è deciso. E sta anche dalla parte giusta, perché né lo sguardo da A e da E né quello da X cambiano le parti.

Se P o Q vanno all’infinito, perché due rette sono parallele, basta spostare un poco i sei punti: X, Y e Z sono in fila per tutti gli spostamenti, e si avvicinano quanto vuoi a quelli di partenza.

## section regular
title: L’esagono regolare

Sei punti a distanze uguali, uniti in ordine. I lati opposti sono paralleli. Dove sono finiti i tre incroci?

### explain
AB e DE vanno nella stessa direzione. Anche BC ed EF, e anche CD e FA. Per quanto li prolunghi, sul foglio non si incontrano.

## question where-now
centre: Tutti e tre nel centro
nowhere: Non ci sono, e il teorema non vale
infinity: All’infinito, sull’orizzonte

Dove sono X, Y e Z nell’esagono regolare?

### answer
All’infinito. Ogni coppia di lati paralleli si incontra nel [punto all’infinito](#/points-at-infinity) della sua direzione. I tre punti stanno sull’orizzonte, che è una retta: il teorema vale anche qui.

## section sixth-point
title: Il sesto punto, con la sola riga

Un cerchio è stato cancellato. Restano cinque dei suoi punti, A, B, C, D ed E, e una retta per A. Il cerchio tagliava quella retta in un altro punto, F. Ritrovalo.

### explain
Niente compasso: solo la riga. Usa il teorema al contrario. Di X, Y e Z due si trovano subito, senza conoscere F. Il terzo deve stare in fila con loro.

La retta per A è la retta FA, anche se F ancora non si vede.

## question find-sixth

Trova F, il secondo punto in cui il cerchio cancellato tagliava la retta per A.

### answer
X è l’incrocio di AB con DE. Z è l’incrocio di CD con la retta per A. La retta XZ taglia BC in Y, e la retta EY taglia la retta per A in F.

Il cerchio riappare, e passa per F. Cambiando la retta per A si trovano gli altri punti del cerchio, uno alla volta, sempre con la sola riga.

## section shadows
title: Le ombre del teorema

Accendi una lampada sopra il cerchio. Sul foglio inclinato l’ombra è un’ellisse, e l’ombra dei sei punti sta sull’ellisse.

L’ombra di una retta è una retta, e l’ombra di un incrocio è un incrocio. **Quindi il teorema vale anche per l’ellisse.**

### explain
Non serve una dimostrazione nuova: il teorema è passato intero attraverso la lampada. X′, Y′ e Z′ sono le ombre di X, Y e Z, e tre punti in fila hanno ombre in fila.

Inclinando di più il foglio l’ombra diventa una parabola o un’iperbole, come nella lezione sulle [ombre del cerchio](#/shadows). Il teorema vale per tutte.

### more
Se il foglio passa per la lampada, del cerchio restano due rette. Il teorema vale anche per sei punti presi tre su una retta e tre su un’altra: è il teorema di Pappo, molto più antico.

## section history
title: Un ragazzo di sedici anni

*Storia documentata.* Blaise Pascal trovò questa proprietà nel 1639, intorno ai sedici anni, dopo aver letto Desargues. Nel febbraio del 1640 la mise in un opuscolo stampato in poche copie.

### explain
L’opuscolo contiene solo enunciati, senza dimostrazioni. E sembra parlare soltanto del cerchio, anche se la figura mostra un’ellisse. Non sappiamo quindi come Pascal lo dimostrasse: la dimostrazione di questa lezione è moderna.

Pascal scrisse poi un trattato sulle coniche, che è andato perduto. Ne conosciamo qualcosa grazie a Leibniz, che lo lesse. Lì il teorema si chiamava «esagramma mistico».

## section five-points
title: Che cosa ci portiamo via

Torna al piatto e al filo. Sei punti a caso, un ordine a caso, e tre incroci in fila.

### explain
Se disegni sei punti su un bordo e i tre incroci non sono in fila, il bordo non è un cerchio, né una sua ombra. È un controllo che si fa con la sola riga, senza trovare il centro.

Con questa lezione si chiude il percorso sulla geometria proiettiva. Siamo partiti da una [finestra](#/perspective), e abbiamo cercato che cosa resta quando si cambia punto di vista: le rette, gli incroci, e un rapporto di rapporti.
