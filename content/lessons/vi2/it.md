<!--
Testo italiano della lezione su VI.2. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Le lettere della dimostrazione sono quelle di Heath.
-->

# Una parallela a un lato

## entry parallel-to-a-side
title: Una parallela a un lato
search: VI.2; Talete; teorema di Talete; proporzionale; proporzioni; parallela

Se in un triangolo tracci una parallela a un lato, gli altri due lati restano divisi nello stesso rapporto. E se due lati sono divisi nello stesso rapporto, a partire dallo stesso vertice, la linea che unisce i punti di divisione è parallela al terzo.

## entry same-ratio
title: Stesso rapporto
search: proporzione; rapporti uguali; grandezze proporzionali; Eudosso; Libro V

Due rapporti sono uguali se, preso un numero qualunque di volte i due primi termini e un numero qualunque di volte i due secondi, il confronto dà sempre lo stesso esito: più grande, uguale o più piccolo in tutti e due i casi.

## given parallel-line
title: DE è parallela a BC

D sta sul lato AB, E sul lato AC, e DE è parallela a BC.

## given cut-in-proportion
title: AD sta a DB come AE sta a EC

D sta sul lato AB, E sul lato AC, e i due lati sono divisi nello stesso rapporto.

## section situation
title: Situazione

Hai una striscia di carta lunga 13 centimetri e la vuoi dividere in 5 parti uguali. Con il righello verrebbero 2,6 centimetri per parte: si può fare, ma è facile sbagliare.

C’è un trucco che non chiede nessun calcolo. Basta un foglio a righe.

### explain
Appoggia la striscia di traverso, con un capo su una riga e l’altro capo cinque righe più sotto. Poi fai un segno dove ogni riga attraversa la striscia.

Più la striscia è lunga, più va messa inclinata. In questa lezione cerchiamo di capire se il trucco è esatto, e perché.

## section notebook
title: Di traverso sulle righe

Le righe sono tutte alla stessa distanza. La striscia AB le attraversa, e resta divisa in quattro pezzi. Trascina A e B lungo le loro righe.

### explain
Quando la striscia è molto inclinata i pezzi sono più lunghi, quando è quasi dritta sono più corti. Confrontali fra loro, non con quelli di prima.

## question longest-piece
first: Il primo, AP
last: L’ultimo, RB
none: Nessuno, sono uguali

Quale dei quattro pezzi è il più lungo?

### answer
Nessuno: sono uguali, comunque metti la striscia. Il trucco del foglio a righe è esatto.

Le righe sono parallele e ugualmente distanti. Tagliano in parti uguali qualunque linea dritta che le attraversa. È un caso particolare del teorema di questa lezione.

## section same-height
title: Stessa altezza, basi diverse

I triangoli ABD e ADC hanno il vertice A in comune, e le basi sulla stessa linea. Quindi hanno la stessa altezza. La base BD è fatta di 2 parti, la base DC di 3 parti uguali a quelle.

### explain
Le linee tratteggiate tagliano i due triangoli in fette. Le fette hanno basi uguali e la stessa altezza, quindi hanno tutte la stessa area: è la I.38. Non hanno la stessa forma, ma coprono la stessa superficie.

Trascina A: le fette si inclinano, ma restano uguali fra loro.

Per confrontare i triangoli basta allora contare le fette. È la VI.1: **se l’altezza è la stessa, le aree stanno fra loro come le basi**.

## question other-area

Il triangolo ABD ha area {ABD}. Quanto vale l’area di ADC?

### answer
Vale {ADC}. ABD è fatto di 2 fette e ADC di 3. Una fetta è la metà di ABD, e ce ne vogliono tre.

I valori sono arrotondati, perciò la tua risposta può differire di un decimo.

## section statement
title: La parallela divide i lati allo stesso modo

Se in un triangolo tracci una parallela a un lato, gli altri due lati restano divisi **nello stesso rapporto**: AD sta a DB come AE sta a EC.

Vale anche al contrario: se i due lati sono divisi nello stesso rapporto, DE è parallela a BC.

### explain
Trascina D lungo AB. I due rapporti cambiano, ma restano uguali fra loro. Se D è a metà di AB, E è a metà di AC. Se AD è il doppio di DB, anche AE è il doppio di EC.

Attenzione a che cosa dice il teorema. AD ed AE non sono lunghi uguali: sono uguali i **rapporti**, cioè quante volte un pezzo contiene l’altro.

### more
**Perché «a partire dallo stesso vertice»?** Prendi un lato con AD doppio di DB, e l’altro con EC doppio di AE. In tutti e due c’è un pezzo doppio dell’altro, ma DE non è parallela a BC. Vanno confrontati i pezzi che stanno dalla stessa parte: quelli vicino ad A fra loro, e quelli vicino a BC fra loro. Euclide non lo precisa. L’ha fatto notare un commentatore dell’Ottocento, Todhunter.

**Il nome.** Nelle scuole italiane si chiama spesso teorema di Talete. Negli *Elementi* è la proposizione VI.2, e Talete non è nominato.

## section proof
title: Perché

Euclide non confronta direttamente i segmenti. Passa per le aree: confrontare triangoli con la stessa altezza è facile, l’abbiamo appena visto.

### explain
Il piano è questo. La linea DE stacca il triangolo piccolo ADE. Lo confrontiamo con due altri triangoli: uno appoggiato al lato AB, l’altro al lato AC. Il primo confronto dice com’è diviso AB, il secondo com’è diviso AC.

Se i due triangoli sono uguali, i due confronti danno lo stesso risultato.

## step join
title: Due linee in più

DE è parallela a BC. Unisci B con E, e C con D.

### explain
Queste due linee servono a formare i triangoli BDE e CDE. Hanno in comune il lato DE. Uno arriva fino a B, l’altro fino a C.

### acts
- Il triangolo ABC.
- La linea DE, parallela a BC.
- Le linee BE e CD, che si incrociano.

## step equal-areas
title: Due triangoli uguali

BDE e CDE hanno la stessa base DE, e i vertici B e C stanno su una parallela a DE. Per la I.37 hanno la stessa area.

### explain
Fai scorrere il vertice da B fino a C, tenendo ferma la base DE. Il triangolo si inclina, ma la sua altezza resta la distanza fra le due parallele. Base uguale e altezza uguale: l’area non cambia mai.

È l’unico punto in cui serve che DE sia parallela a BC. Se non lo fosse, scorrendo il vertice si avvicinerebbe alla base o se ne allontanerebbe.

### acts
- Il triangolo BDE, con la base DE.
- Il vertice scorre da B a C, lungo la parallela: l’area resta la stessa.
- BDE e CDE hanno la stessa area.

## step left-side
title: Il lato AB

Guarda ADE e BDE appoggiati al lato AB: le basi sono AD e DB, e il vertice E è in comune. Hanno la stessa altezza, EH. Per la VI.1 ADE sta a BDE come AD sta a DB.

### explain
È la figura delle fette, vista di lato. Di solito si pensa alla base come al lato in basso, ma va bene qualunque lato. Qui conviene inclinare la testa e prendere come base AB.

Il segmento EH parte da E e arriva ad angolo retto sulla retta AB. È l’altezza di tutti e due.

### acts
- ADE, con la base AD.
- BDE, con la base DB, sulla stessa linea.
- L’altezza EH è la stessa: le aree stanno come le basi AD e DB.

## step right-side
title: Il lato AC

Dall’altra parte è lo stesso. ADE e CDE hanno le basi AE ed EC sul lato AC, e il vertice D in comune. Quindi ADE sta a CDE come AE sta a EC.

### explain
Il triangolo ADE è sempre lui. Prima lo abbiamo appoggiato su AD, adesso su AE. La sua area non dipende dal lato che scegliamo come base.

### acts
- Ancora ADE, ma con la base AE.
- CDE, con la base EC, sulla stessa linea.
- L’altezza DK è la stessa: le aree stanno come le basi AE ed EC.

## step together
title: Lo stesso rapporto

BDE e CDE sono uguali, quindi ADE ha lo stesso rapporto con l’uno e con l’altro. Il primo rapporto è quello di AD con DB, il secondo quello di AE con EC. Quindi **AD sta a DB come AE sta a EC**.

### explain
Riassunto in una riga: AD : DB = ADE : BDE = ADE : CDE = AE : EC.

Usiamo due fatti del Libro V, quello sui rapporti. Grandezze uguali hanno lo stesso rapporto con una terza, ed è la V.7. Due rapporti uguali a un terzo sono uguali fra loro, ed è la V.11. Sembrano ovvi, ma Euclide li dimostra: che cosa vuol dire «lo stesso rapporto» lo vediamo [più avanti](#/vi2/no-common-unit).

## section converse
title: E al contrario

Ora partiamo dai rapporti: sappiamo che AD sta a DB come AE sta a EC. Vogliamo sapere se DE è parallela a BC.

### explain
Un teorema e il suo contrario sono due cose diverse. Che una parallela dia rapporti uguali non basta per dire che rapporti uguali diano una parallela. Va dimostrato a parte.

Questa volta è breve: si percorre la stessa strada all’indietro.

## step same-areas
title: Stesso rapporto, stessa area

Per la VI.1, ADE sta a BDE come AD sta a DB, e ADE sta a CDE come AE sta a EC. I due rapporti sono uguali per ipotesi. Quindi BDE e CDE hanno lo stesso rapporto con ADE, e per la V.9 sono uguali.

### explain
La V.9 è il contrario della V.7. Se due torte sono tutte e due il triplo di una terza, sono uguali fra loro.

## step so-parallel
title: Quindi è parallela

BDE e CDE hanno la stessa area, la stessa base DE, e stanno dalla stessa parte. Per la I.39 i vertici B e C sono su una parallela a DE.

### explain
La I.39 è il contrario della I.37. Se la base è la stessa e l’area anche, i due vertici sono alla stessa distanza dalla base. Quindi la retta che li unisce non si avvicina e non si allontana.

È quello che si fa quando si vuole tracciare una parallela misurando: si riporta lo stesso rapporto sui due lati, e si unisce.

## section no-common-unit
title: E se le fette non tornano?

Nella figura delle fette le basi erano 2 e 3 parti uguali. Ma [non sempre c’è una misura comune](#/diagonal/statement). Se BC è il lato di un quadrato e CD è la sua diagonale, nessuna fetta, per quanto sottile, riempie giusto tutti e due i triangoli.

Euclide non taglia: **ripete**. Qui BC è preso 3 volte e CD 2 volte.

### explain
Ripetere è sempre possibile. HC è lungo 3 volte BC, e il triangolo AHC è 3 volte ABC. CL è lungo 2 volte CD, e il triangolo ACL è 2 volte ACD.

Poi si fanno due confronti: la base HC con la base CL, e il triangolo AHC con il triangolo ACL. Trascina D e guarda che cosa succede.

### more
**Con i numeri.** Il lato di un quadrato è 1 e la diagonale è √2. Il confronto fra 3 lati e 2 diagonali dice che 3 è più di 2√2: quindi √2 è meno di 3/2. Con 7 lati e 5 diagonali vince la diagonale: quindi √2 è più di 7/5. Ogni prova dà una frazione troppo grande o una troppo piccola. Nessuna è giusta, ma tutte insieme fissano un punto solo.

**Storia documentata.** Un’annotazione antica al Libro V dice che, secondo alcuni, è una scoperta di Eudosso, maestro di Platone. Heath la ritiene molto probabile. Prima di lui i pitagorici avevano una teoria dei rapporti fra numeri interi, che con la diagonale non bastava più.

**Un’idea che torna.** Fissare un numero con tutte le frazioni che stanno sotto e tutte quelle che stanno sopra è una delle porte dell’analisi.

## question overtaking
before: Prima di CL
together: Nello stesso momento
after: Dopo CL

Trascina D verso destra. Quando CL diventa più lungo di HC, quando ACL diventa più grande di AHC?

### answer
Nello stesso momento. I due triangoli hanno la stessa altezza: a basi uguali le aree sono uguali, e dove la base è più lunga l’area è più grande. Succede con 3 e 2, e con qualunque altra coppia di numeri.

Per Euclide è proprio questo che significa **stesso rapporto**. È la definizione 5 del Libro V: due rapporti sono uguali se, ripetendo quante volte vuoi, il confronto dà sempre lo stesso esito da tutte e due le parti. Così la VI.1 vale anche quando le fette non tornano.

## section roof
title: Sotto il tetto

Un tetto ha due falde diverse, che si incontrano nel colmo. Una trave orizzontale, parallela al pavimento, le unisce tutte e due.

### explain
Visto di fronte, il tetto è un triangolo: il pavimento è un lato, la trave è una parallela a quel lato. Se sai dove la trave tocca una falda, sai dove tocca l’altra, senza salire a misurare.

E la striscia di carta? Le righe del quaderno sono tante parallele. Dividono allo stesso modo il margine del foglio e la striscia. Sul margine i pezzi sono uguali, quindi sono uguali anche sulla striscia.

## question rafter

Sulla prima falda la trave è a 4 metri dal colmo e a 2 metri dal fondo. Sulla seconda è a 6 metri dal colmo. A quanti metri è dal fondo?

### answer
A 3 metri. Sulla prima falda il pezzo in alto è il doppio di quello in basso: 4 e 2. Sulla seconda il rapporto è lo stesso, e 6 è il doppio di 3.
