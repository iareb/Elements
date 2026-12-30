<!--
Testo italiano della lezione su VI.2. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Le lettere della dimostrazione sono quelle di Heath.
-->

# Una parallela a un lato

## entry parallel-to-a-side
title: Una parallela a un lato
search: VI.2; Talete; teorema di Talete; proporzionale; proporzioni; parallela

In un triangolo ABC prendi D all’interno di AB ed E all’interno di AC. DE è parallela a BC se e solo se AD : DB = AE : EC, leggendo entrambi i lati a partire da A.

## entry same-ratio
title: Proporzione
search: proporzione; rapporti uguali; grandezze proporzionali; Eudosso; Libro V

Due rapporti sono uguali se, preso un numero qualunque di volte i due primi termini e un numero qualunque di volte i due secondi, il confronto dà sempre lo stesso esito: più grande, uguale o più piccolo in tutti e due i casi.

## given parallel-line
title: DE è parallela a BC

D è interno ad AB, E è interno ad AC, e DE è parallela a BC.

## given cut-in-proportion
title: AD sta a DB come AE sta a EC

D è interno ad AB, E è interno ad AC, e i due lati sono divisi nello stesso rapporto.

## section situation
title: Situazione

Hai una striscia di carta lunga 13 centimetri e la vuoi dividere in 5 parti uguali. Con il righello verrebbero 2,6 centimetri per parte: si può fare, ma è facile sbagliare.

C’è un trucco che non chiede nessun calcolo. Basta un foglio a righe.

### explain
Appoggia la striscia di traverso, con i due capi su due righe separate da cinque intervalli. Conta sei righe compresi gli estremi e fai i quattro segni interni.

La distanza perpendicolare fra le righe estreme deve essere al massimo 13 cm. A parità di distanza fra le righe, una striscia più lunga si allontana di più dalla perpendicolare. In questa lezione cerchiamo di capire se il trucco è esatto, e perché.

## section notebook
title: Di traverso sulle righe

Qui ci sono cinque righe, estremi compresi, e quattro intervalli. AB è divisa in quattro pezzi. Trascina A e B lungo le loro righe.

### explain
Confronta i pezzi nella stessa posizione. Prova anche a mettere A e B uno di fronte all’altro, sulla perpendicolare alle righe.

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
Le linee tratteggiate tagliano i due triangoli in fette. Le fette hanno basi uguali e la stessa altezza, quindi hanno tutte la stessa area: è la I.38. Questo garantisce la stessa area. Con A esattamente sopra il primo confine interno, le prime due fette sono anche congruenti per riflessione.

Trascina A: le fette si inclinano, ma restano uguali fra loro.

Qui puoi contare le fette perché le basi sono fatte della stessa unità. La VI.1 vale per tutte le basi alla stessa altezza. La [prova con i multipli](#/vi2/no-common-unit) copre anche il caso in cui non ci sia una fetta comune.

## question other-area

Il triangolo ABD ha area {ABD}. Quanto vale l’area di ADC?

### answer
Vale {ADC}. ABD è fatto di 2 fette e ADC di 3. Moltiplica l’area di ABD per 3/2. Se ABD ha area 2, ADC ha area 3.

I valori sono arrotondati, perciò la tua risposta può differire di un decimo.

## section statement
title: La parallela divide i lati allo stesso modo

In un triangolo ABC prendi D all’interno di AB ed E all’interno di AC. DE è parallela a BC se e solo se **AD : DB = AE : EC**, leggendo entrambi i lati a partire da A.

### explain
Trascina D. Prova un taglio a metà, poi 2 : 1 e 1 : 2. AD e AE possono essere uguali o diversi. L’enunciato confronta i rapporti dei pezzi, con il pezzo vicino ad A al primo posto.

### more
Per esempio, leggi 2 : 1 e 6 : 3. Se inverti entrambi ottieni 1 : 2 e 3 : 6, ancora uguali. Se inverti solo l’ultimo ottieni 2 : 1 e 3 : 6. In quel caso DE non è parallela, perché se lo fosse i rapporti diretti sarebbero uguali. Questo esempio è separato dalla figura, che costruisce E con una parallela.

In Consulta cerca VI.2 per i segmenti tagliati da una parallela. La [III.31](#/iii31/statement) riguarda l’angolo retto nel semicerchio.

## section proof
title: Perché

Euclide non confronta direttamente i segmenti. Passa per le aree: confrontare triangoli con la stessa altezza è facile, l’abbiamo appena visto.

### explain
Il piano è questo. La linea DE stacca il triangolo piccolo ADE. Lo confrontiamo con due altri triangoli: uno appoggiato al lato AB, l’altro al lato AC. Il primo confronto dice com’è diviso AB, il secondo com’è diviso AC.

Se i due triangoli hanno la stessa area, i due confronti danno lo stesso risultato.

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
title: Due aree uguali

Per I.37, BDE e CDE hanno area uguale: base DE e vertici sulla parallela BC.

### explain
Fai scorrere il vertice da B fino a C, tenendo ferma la base DE. Il triangolo si inclina, ma la sua altezza resta la distanza fra le due parallele. Base uguale e altezza uguale: l’area non cambia mai.

È l’unico punto in cui serve che DE sia parallela a BC. Se non lo fosse, scorrendo il vertice si avvicinerebbe alla base o se ne allontanerebbe.

### acts
- Il triangolo BDE, con la base DE.
- Il vertice scorre da B a C, lungo la parallela: l’area resta la stessa.
- BDE e CDE hanno la stessa area.

## step left-side
title: Il lato AB

L’altezza EH è comune. Per la VI.1, area(ADE) : area(BDE) = AD : DB.

### explain
È la figura delle fette, vista di lato. Di solito si pensa alla base come al lato in basso, ma va bene qualunque lato. Qui conviene inclinare la testa e prendere come base AB.

Il segmento EH parte da E e arriva ad angolo retto sulla retta AB. È l’altezza di tutti e due. Il piede H può stare sul prolungamento della base.

### acts
- ADE, con la base AD.
- BDE, con la base DB, sulla stessa linea.
- L’altezza EH è la stessa: le aree stanno come le basi AD e DB.

## step right-side
title: Il lato AC

L’altezza DK è comune. Per la VI.1, area(ADE) : area(CDE) = AE : EC.

### explain
Il triangolo ADE è sempre lui. Prima lo abbiamo appoggiato su AD, adesso su AE. La sua area non dipende dal lato che scegliamo come base.

### acts
- Ancora ADE, ma con la base AE.
- CDE, con la base EC, sulla stessa linea.
- L’altezza DK è la stessa: le aree stanno come le basi AE ed EC.

## step together
title: Lo stesso rapporto

BDE e CDE hanno la stessa area, quindi ADE ha lo stesso rapporto con l’uno e con l’altro. Il primo rapporto è quello di AD con DB, il secondo quello di AE con EC. Quindi **AD sta a DB come AE sta a EC**.

### explain
Riassunto in una riga: AD : DB = ADE : BDE = ADE : CDE = AE : EC.

Usiamo due fatti del Libro V, quello sui rapporti. Per la V.7, la stessa area ADE ha lo stesso rapporto con due aree uguali. Due rapporti uguali a un terzo sono uguali fra loro, ed è la V.11. Per esempio, 2 : 3 e 4 : 6 danno gli stessi confronti fra multipli: due volte il primo termine supera una volta il secondo in entrambi i casi, e tre volte il primo uguaglia due volte il secondo. La [regola generale](#/vi2/no-common-unit) richiede tutti i confronti.

## section converse
title: E al contrario

Ora partiamo dai rapporti: sappiamo che AD sta a DB come AE sta a EC. Vogliamo sapere se DE è parallela a BC.

### explain
Un teorema e il suo contrario sono due cose diverse. Che una parallela dia rapporti uguali non basta per dire che rapporti uguali diano una parallela. Va dimostrato a parte.

Qui l’uguaglianza dei rapporti è il dato. La figura mostra un caso che la soddisfa: nella dimostrazione useremo solo i rapporti per ricavare il parallelismo.

## step same-areas
title: Stesso rapporto, stessa area

Per la VI.1, area(ADE) : area(BDE) = AD : DB e area(ADE) : area(CDE) = AE : EC. I rapporti dei segmenti sono uguali per ipotesi e la V.11 lega i confronti. La stessa area ADE ha quindi lo stesso rapporto con le due aree BDE e CDE. Per la V.9 queste ultime sono uguali.

### explain
Qui il termine comune ADE viene per primo in entrambi i rapporti. La V.9 vale anche in quest’ordine: se 6 sta a una quantità come 6 sta a un’altra, le due quantità sono uguali.

## step so-parallel
title: Quindi è parallela

BDE e CDE hanno la stessa area, la stessa base DE, e B e C stanno dalla stessa parte di DE, perché D ed E sono interni ai lati che partono da A. Per la I.39 i vertici B e C sono su una parallela a DE.

### explain
La I.39 è il contrario della I.37. Se la base è la stessa e l’area anche, i due vertici sono alla stessa distanza dalla base. Quindi la retta che li unisce non si avvicina e non si allontana.

È quello che si fa quando si vuole tracciare una parallela misurando: si riporta lo stesso rapporto sui due lati, e si unisce.

## section no-common-unit
title: E se le fette non tornano?

La VI.1 vale anche quando manca una misura comune. Tieni fisse due basi BC e CD, sulla stessa retta, e i triangoli che hanno vertice A. Prendi m copie di BC e n copie di CD, per qualsiasi coppia di interi positivi. Confronta anche m copie dell’area di ABC con n copie di quella di ACD.

### explain
Metti in fila le copie delle basi. I.38 e l’addizione delle aree danno i multipli delle due aree. Se le basi estese sono uguali, lo sono le aree. Se una base è più lunga, stacca un tratto lungo quanto la più corta. Quel tratto dà la stessa area della più corta per I.38, e il resto aggiunge un’area positiva. Quindi i due confronti danno sempre lo stesso esito. Questa è la definizione 5 del Libro V e giustifica VI.1.

Nel disegno i moltiplicatori sono fissi, 3 e 2. Spostando D cambi CD. Per CD = 1,4999, 1,5 e 1,5001, CL vale 2,9998, 3 e 3,0002. Tutti e tre possono apparire come 3,00: l’arrotondamento può nascondere la differenza.

### more
**Un esempio esatto a basi fisse.** Prendi il lato 1 e la diagonale √2, senza sostituire la diagonale con il valore mostrato nella figura. Con 3 lati e 2 diagonali, 3² = 9 supera (2√2)² = 8. Con 7 lati e 5 diagonali, 7² = 49 è minore di (5√2)² = 50. Ne segue 7/5 < √2 < 3/2.

## question overtaking
before: Prima di CL
together: Nello stesso momento
after: Dopo CL

Trascina D verso destra. Quando CL diventa più lungo di HC, quando ACL diventa più grande di AHC?

### answer
Nello stesso momento. I due triangoli hanno la stessa altezza: a basi uguali le aree sono uguali, e dove la base è più lunga l’area è più grande. Succede con 3 e 2, e con qualunque altra coppia di numeri.

Questo cursore mostra il caso dei multipli 3 e 2. L’argomento qui sopra vale per ogni coppia positiva di interi.

## section roof
title: Sotto il tetto

Un tetto ha due falde diverse, che si incontrano nel colmo. Una trave orizzontale, parallela al pavimento, le unisce tutte e due.

### explain
Visto di fronte, il tetto è un triangolo: il pavimento è un lato, la trave è una parallela a quel lato. Se sai dove la trave tocca una falda, sai dove tocca l’altra, senza salire a misurare.

### more
Per la striscia AB, traccia da A la perpendicolare all’ultima riga e chiamane X il piede. Se B = X, i pezzi sono già le distanze uguali fra le righe. Altrimenti ottieni il triangolo ABX. Ciascuna riga interna è parallela a BX e divide AX in due pezzi nel rapporto j : (5 − j), contando j intervalli da A. Per VI.2 il rapporto è lo stesso su AB. I segni sono quindi a j/5 della striscia e delimitano cinque pezzi uguali.

## question rafter

Misura lungo le falde. Sulla prima falda la trave è a 4 metri dal colmo e a 2 metri dal fondo. Sulla seconda è a 6 metri dal colmo. A quanti metri è dal fondo?

### answer
A 3 metri. Sulla prima falda il pezzo in alto è il doppio di quello in basso: 4 e 2. Sulla seconda il rapporto è lo stesso, e 6 è il doppio di 3.
