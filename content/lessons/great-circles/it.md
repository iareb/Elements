<!--
Testo italiano della lezione sui cerchi massimi. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
s è l'arco di cerchio massimo, d la strada dritta sulla carta piana, p l'arco di parallelo.
-->

# La strada più breve sulla sfera

## entry great-circle
title: Cerchio massimo
search: cerchio massimo; cerchi massimi; geodetica; ortodromia; strada più breve; retta sulla sfera; sfera

Il taglio della sfera con un piano che passa per il suo centro. Fra due punti distinti e non opposti, la strada più breve sulla sfera è l’arco minore del loro unico cerchio massimo.

## entry antipodes
title: Antipodi
search: antipodi; punti opposti; semicirconferenza

Due punti della sfera sono antipodi se sono gli estremi di un diametro. Ogni semicerchio massimo che li unisce è un percorso minimo.

## entry meridian
title: Meridiano
search: meridiano; meridiani; poli

Un meridiano è un semicerchio massimo da un polo all’altro. Due meridiani opposti formano un cerchio massimo intero.

## section situation
title: Situazione

Sulla carta del mondo appesa in classe, Roma e Tokyo sono quasi alla stessa altezza. Tokyo è un po’ più a sud.

Se dovessi scegliere la rotta più corta sulla superficie terrestre, partiresti verso est oppure punteresti più a nord?

### explain
Sulla carta la risposta sembra facile: le due città sono quasi alla stessa altezza, e una riga dritta le unisce.

Ma la carta è piatta e la Terra no. Prova a stendere sul tavolo la buccia di un’arancia: si strappa, oppure va tirata. Anche chi disegna una carta del mondo deve tirare da qualche parte.

Prima di fidarti della riga, chiediti quale superficie stai usando. Se vuoi partire da un confronto con il piano, prova i [tre angoli retti di una figura](#/fifth-postulate/situation), poi torna qui.

## section try-it
title: Provalo

Prendi un mappamondo, o un pallone su cui segni le due città, e uno spago.

Fissa un capo a Roma e l’altro a Tokyo. Tieni lo spago contro la superficie, senza avvolgerlo, e lascialo scivolare mentre lo tendi.

### explain
La tensione suggerisce una rotta da confrontare. Il risultato che la giustifica è il [teorema sull’arco minimo](#/great-circles/statement), che riguarda tutte le strade sulla sfera.

**L’errore da evitare.** Non tenerlo premuto sulla riga che ti aspetti. Deve poter scivolare, altrimenti ti fa vedere solo quello che pensavi già.

**Che cosa guardare.** Sulla carta s sarebbe una curva. Gira il globo finché s ti passa proprio davanti: la vedi dritta. Non piega né a destra né a sinistra.

## question where-string
east: Va dritto verso est
north: Sale verso nord
south: Scende verso sud

Dove passa lo spago, rispetto alla linea dritta che vedi sulla carta?

### answer
Da Roma parte più a nord rispetto a est e raggiunge circa 61° di latitudine nord. Gira il globo per seguire s. Sotto la figura trovi la lunghezza calcolata per il modello sferico.

## section two-maps
title: Due figure, due strade

Ritrova Roma e Tokyo su entrambe le figure. Traccia con il dito d, la riga dritta sulla carta, e s, la curva dello spago. Quale tratto d’inchiostro è più corto? Fai poi una previsione sui chilometri percorsi da una persona sul globo.

### explain
**Perché la carta inganna.** Sul globo i meridiani si avvicinano, e ai poli si toccano. Su questa carta restano righe parallele, sempre alla stessa distanza. Più si va verso i poli, quindi, più la carta allarga le cose.

Un centimetro verso est, lassù, vale meno chilometri che all’equatore. s passa proprio dove i centimetri valgono poco.

**L’errore da evitare.** Misurare con il righello su una carta del mondo: i centimetri non valgono tutti uguale.

## question shorter-on-map
straight: La strada dritta, d
curved: La strada curva, s
same: Sono lunghe uguali

Sulla superficie della Terra, quale strada fa percorrere meno chilometri?

### answer
Sulla carta il tratto d’inchiostro più corto è la riga d. Sulla Terra s misura circa 9.850 km e d circa 11.040 km. Passa al globo e ritrova le stesse due rotte.

## scene map
title: Carta piana

Meridiani e paralleli sono righe dritte, a distanze uguali.

## scene earth
title: Globo

Il globo, da girare con il dito.

## section statement
title: La strada più breve

Un **cerchio massimo** è il taglio della sfera con un piano passante per il centro. Fra due punti distinti e non opposti la strada più breve è l’arco minore del loro unico cerchio massimo. L’equatore è sia un parallelo sia un cerchio massimo.

### explain
**Come riconoscerlo.** Taglia un’arancia passando per il centro: vengono due metà uguali, e il bordo del taglio è un cerchio massimo. Taglia più in alto: vengono un pezzo piccolo e uno grande, e il bordo è un cerchio più piccolo.

Con l’equatore le due metà sono uguali. Con un altro parallelo no.

**Che cosa guardare.** Il cerchio massimo fa tutto il giro, e s ne è solo un pezzo. Anche il resto del giro porta da Roma a Tokyo, sempre dritto, ma dalla parte lunga.

### more
Un cerchio massimo è una retta della sfera. Puoi proseguire oltre la meta e restare sulla stessa retta. I tratti di lunghezza minore di mezzo giro minimizzano la distanza fra i loro estremi. Per descrivere in quale direzione parti, guarda il tratto appena sotto i tuoi piedi. [Prova la svolta locale](#/great-circles/local-directions).

## section local-directions
title: La svolta sotto i piedi

Sei in M sull’equatore e guardi verso est. Per andare al Polo Nord, di quanto devi voltarti? Indica il punto in cui misuri la svolta.

### explain
Appoggia idealmente un foglio piatto alla sfera in M e passa a «Foglio tangente». Le frecce partono tutte da M. Mostrano le **direzioni tangenti** dei percorsi nel punto di partenza, invece dei segmenti che uniscono luoghi lontani.

Il piano del meridiano di M fa da specchio. La direzione nord resta ferma, mentre est e ovest si scambiano. I due angoli ai lati del nord sono uguali e insieme formano i 180° della retta est–ovest. Il quadratino sul foglio mostra ciascun angolo retto.

Torna al globo e ruotalo. Il disegno visto sullo schermo cambia, ma l’angolo fra le due direzioni in M resta 90°. È un angolo **sulla superficie**, misurato nel punto M. [L’angolo al centro](#/great-circles/degrees) serve invece per misurare la distanza.

Al polo arrivano due meridiani. [Confronta le loro direzioni](#/euclid-on-the-sphere/try-it): lì l’angolo dipende da quanto i meridiani sono distanti in longitudine.

## question turn-north

Di quanti gradi devi girarti in M per passare dalla direzione est alla direzione nord?

### answer
90°. Sul foglio le direzioni est e ovest sono opposte, e quella nord divide il loro angolo piatto in due parti uguali.

## scene local-globe
title: Globo in M

Il vertice della svolta è in M. Ruota il globo e confronta la lettura.

## scene tangent-paper
title: Foglio tangente

Il foglio in M visto di fronte. Est e ovest sono direzioni opposte. Lo specchio segue la direzione nord.

## section parallels
title: Lungo un parallelo

A e B stanno sullo stesso parallelo, alla stessa latitudine. p segue il parallelo; s segue il cerchio massimo. Trascina A per cambiare parallelo, B per allontanarlo.

### explain
**Che cosa provare.** Parti dall’equatore e confronta le lunghezze a 100° di distanza in longitudine. Scegli poi «A nord». Vicino a un polo entrambe le lunghezze diventano piccole.

**Perché.** Chi segue un parallelo gira sempre un poco. Vicino al polo si capisce bene: lì un parallelo è un cerchio piccolo, e percorrerlo è un girotondo.

**L’errore da evitare.** Pensare che «sempre verso est» voglia dire «sempre dritto». È vero solo sull’equatore.

## question follow-parallel
always: Sì, sempre
never: No, mai
equator: Solo sull’equatore

Per andare da A a B, conviene seguire il parallelo?

### answer
Solo sull’equatore, per due punti distinti lontani dai poli. Lì l’arco breve del parallelo è un percorso minimo. Per antipodi equatoriali anche gli altri semicerchi massimi hanno la stessa lunghezza. Fuori dall’equatore l’arco del parallelo è più lungo. Se i punti coincidono la distanza è zero e non c’è una direzione da scegliere.

## section degrees
title: Distanze in gradi

Chiama O il centro della Terra. Immagina i due raggi da O verso Roma e Tokyo. L’angolo di circa 88,6° ha il vertice in O. Misura l’arco minimo sulla sfera, invece della svolta che faresti con i piedi in una delle città.

Sulla Terra un grado di cerchio massimo è lungo circa 111 km.

### explain
**Perché un angolo.** L’angolo al centro non dipende da quanto è grande la sfera. Roma e Tokyo distano 88,6° sulla Terra e anche sul mappamondo di classe.

I chilometri invece dipendono dalla sfera: per averli bisogna sapere quanto è lungo un grado.

**Un controllo a mente.** 88,6° è poco meno di 90°, cioè di un quarto di giro. Un quarto di 40.000 km è 10.000 km: la distanza deve essere un po’ meno.

## question how-far
Quanti chilometri ci sono, più o meno, fra Roma e Tokyo per la strada più breve?

### answer
Con 88,6° e 111 km per grado, entrambi arrotondati, ottieni 9.834,6 km. Con l’angolo e la lunghezza per grado più precisi, usando il raggio medio di 6.371 km, ottieni circa 9.854 km. Le due stime sono vicine a 9.850 km.

## section opposite
title: Punti opposti

A e P sono **antipodi**, agli estremi di un diametro. Ogni cerchio massimo per A passa anche per P. Prima di muovere B e C, prevedi quanto misurano i due tratti di ogni percorso insieme.

### explain
Dal centro, i raggi verso A e P sono opposti. Il raggio verso B divide il loro angolo piatto nei due angoli che misurano AB e BP, perciò la somma è 180°. Lo stesso vale per C. Prova «B all’arrivo»: le misure 180° e 0° restano, ma B coincide con P e non sceglie più una strada. Lo stesso accade se B arriva in A.

Se l’arrivo è distinto da A e P, la strada più breve è il solo arco minore. Se coincide con A, basta restare fermi.

## question how-many-ways
one: Una sola
two: Due
endless: Infinite

Fra A e il suo opposto P, quante strade più brevi ci sono?

### answer
Infinite. Ogni mezzo cerchio massimo da A a P misura 180°, come quello che passa per B e quello che passa per C. Al Polo Nord, ogni meridiano porta al Polo Sud per la strada più breve.

## section lines
title: Rette che si incontrano sempre

Per trovare entrambi gli incroci di due cerchi massimi distinti, ruota il globo da A al suo antipode P. Un meridiano e quello opposto formano un cerchio massimo per i poli.

### explain
Chiamarle rette sembra una forzatura: da fuori le vedi curve. Ma chi vive sulla sfera non può guardarla da fuori. Per lui «dritto» vuol dire camminare senza girare, e così si percorre un cerchio massimo.

**L’errore da evitare.** «I paralleli non si incontrano mai, quindi sono rette parallele». Non si incontrano, è vero, ma non sono rette: tranne l’equatore, piegano tutti.

Trascina B o C, poi prova «Rette coincidenti». Nell’esempio A, B e C sono tutti sull’equatore. Qui i cerchi massimi coincidono: ogni loro punto è comune. Se B o C coincide con A o P, quei due estremi non individuano un piano e la relativa retta scompare.

### more
Due piani distinti per il centro si tagliano lungo un diametro. I suoi due estremi sono esattamente i punti d’incontro dei cerchi massimi. Sulla sfera non ci sono rette disgiunte. [Riprendi la domanda di Euclide](#/euclid-on-the-sphere/postulates).

## section not-a-ball
title: La Terra non è una palla perfetta

La Terra è un po’ schiacciata ai poli. Dal centro all’equatore ci sono 6.378 km, dal centro a un polo 6.357: 21 km di differenza, circa uno ogni trecento.

Per questo le distanze calcolate su una sfera, come in questa lezione, sono buone ma non esatte. Qui la Terra è una sfera con il suo raggio medio, 6.371 km.

### explain
Su un mappamondo di raggio 15 cm, in proporzione 15 × 21/6.371 cm sono circa 0,49 mm.

La sfera è un modello: una figura più semplice della cosa vera, che le somiglia abbastanza. Per capire quale strada è più breve va benissimo. Chi deve misurare con precisione, invece, deve tenere conto anche di quei 21 km.

## section navigation
title: Una carta per navigare

C’è una carta su cui ogni cerchio massimo è una retta. La si ottiene guardando la Terra dal suo centro, su un piano che la tocca in un punto: si chiama proiezione centrale.

### explain
**Perché viene dritta.** Immagina una lampadina al centro di una sfera trasparente, e le ombre che cadono su un foglio. Un cerchio massimo sta su un piano che passa per la lampadina. Quando l’arco cade sulla carta, quel piano taglia il foglio lungo una riga dritta. È la stessa idea della [finestra del pittore](#/perspective/glass).

La carta copre l’emisfero aperto davanti al foglio. All’orizzonte i raggi sono paralleli al foglio e non lo incontrano. Vicino a quel limite la carta dilata le lunghezze.

Nessuna carta tiene tutto. Prima di usarne una, chiediti che cosa ha tenuto e che cosa ha lasciato andare.

## question on-central
straight: Dritta
curved: Curva

Su questa carta, come appare la strada più breve da Roma a Tokyo?

### answer
Dritta, finché il tratto resta nell’emisfero rappresentato. Il righello permette di tracciare la rotta. I suoi centimetri, però, non rappresentano ovunque gli stessi chilometri percorsi sulla Terra.

## scene central
title: Proiezione centrale

La carta tocca la Terra nel punto più a nord della strada. Il cerchio massimo di s è una retta.
