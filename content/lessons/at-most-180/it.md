<!--
Testo italiano della lezione sulla somma degli angoli senza il quinto postulato. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
ABC è il primo triangolo della fila; D è la punta dopo B, E il vertice dopo C; β è l'angolo in B, δ quello che resta in C fra due triangoli vicini.
-->

# Mai più di 180°

## entry at-most-180
title: La somma degli angoli non supera 180°
search: somma degli angoli; mai più di 180°; Legendre; Saccheri; Lambert

In un piano ordinato con gli assiomi comuni di incidenza, congruenza e ordine e con l’ipotesi archimedea, la somma degli angoli di un triangolo con tre vertici distinti e non allineati non supera 180°. La dimostrazione non usa il quinto postulato. Nel piano euclideo la somma è 180°; nel piano iperbolico è minore.

## given more-than-180
title: più di 180°

Supponiamo che gli angoli del triangolo ABC facciano insieme più di 180°. Vogliamo arrivare a qualcosa di impossibile.

## assumption endless-line
title: ordine lungo la retta

La retta si prolunga senza tornare al punto di partenza. I segmenti consecutivi, disposti nell’ordine dei punti sulla retta, formano un unico segmento fra i due estremi.

## assumption archimedes
title: ipotesi archimedea

Ripetendo una lunghezza positiva un numero finito di volte si supera qualunque lunghezza fissata. È la regola che garantisce che una differenza per passo, anche piccola, possa superare un costo fisso.

## section situation
title: Situazione

Ritaglia triangoli uguali e mettili con le basi una dopo l’altra lungo il righello. Tieni lo stesso orientamento: accosta la fine di una base all’inizio della successiva. Sul tavolo le punte si dispongono in fila.

### explain
Una formica parte dal primo estremo e arriva all’ultimo. Può seguire tutte le basi, oppure salire sulla prima punta, passare da punta a punta e scendere alla fine. Aggiungi un triangolo. Quali tratti si allungano? Quali restano dello stesso costo?

## section tips
title: Provalo

Guarda i primi due triangoli. La copia CDE corrisponde ad ABC nell’ordine A ↔ C, B ↔ D, C ↔ E. AC è una base; BD è il collegamento fra le punte. Dove è più corto BD?

### explain
Muovi B e confronta le due letture. Nel piano euclideo AC e BD hanno la stessa lunghezza. Nel disco le punte si allontanano più delle basi. Sulla sfera confronti due archi minimi di cerchio massimo. BD può partire e arrivare alla stessa latitudine, ma segue un cerchio massimo, non la linea di quella latitudine.

## scene plane
title: Piano

È il piano di Euclide, quello del foglio.

## scene disk
title: Disco

È una mappa del piano iperbolico: figure uguali, verso il bordo, appaiono più piccole.

## scene sphere
title: Sfera

Il lato AC sta sull’equatore. Puoi girare la sfera per guardare dietro.

## question nearer-tips
disk: Nel disco
sphere: Sulla sfera
nowhere: In nessuno: sono sempre distanti quanto le basi

Nel piano le punte distano fra loro quanto le basi. Dove sono invece **più vicine** delle basi?

### answer
Sulla sfera. Nel disco succede il contrario: le punte sono più lontane.

## section statement
title: Che cosa resta senza il quinto

In un piano ordinato con gli assiomi comuni di incidenza, congruenza e ordine e con l’ipotesi archimedea, la somma degli angoli di un triangolo con tre vertici distinti e non allineati non supera 180°. La dimostrazione non usa il quinto postulato. Nel piano euclideo la somma è 180°; nel piano iperbolico è minore.

### explain
Nel piano euclideo l’uguaglianza è la [I.32](#/i32/statement). Nel disco la somma è inferiore a 180° e quel che manca si chiama [difetto](#/hyperbolic-triangles/statement). La nostra prova usa l’[ordine](#/hilbert/between) e un’[ipotesi sulle ripetizioni finite](#/hilbert/continuity). La figura serve per confrontare i modelli.

### more
Sulla sfera i triangoli di archi brevi hanno [somma maggiore di 180°](#/spherical-triangles/statement). I cerchi massimi si chiudono: una fila di archi che prosegue sempre nello stesso verso può smettere di essere il segmento minimo fra gli estremi.

*Storia documentata.* Questa prova è di Legendre. Petrunin cita anche le prove precedenti di Saccheri e Lambert.

## section two-roads
title: Le due strade

Da A a Z, la strada di sotto usa n basi lunghe AC. Quella di sopra usa la salita AB, n − 1 collegamenti lunghi BD e l’ultima discesa, lunga BC. Con tre triangoli quante volte paghi BD? E con quattro?

### explain
Ogni triangolo aggiunto mette una base e un collegamento. Salita e discesa si pagano una volta sola. Nel piano euclideo e nel disco il collegamento BD è almeno lungo quanto la base. Nella figura sferica è più corto.

Sulla sfera, parti da tre copie e dalla latitudine iniziale della punta B, 45°. Prevedi il risultato della quarta copia. Poi abbassa B lungo la guida fino a 10° e ripeti con quattro e cinque copie.

## question shorter-above
no: No, anche aggiungendo copie
yes: Sì, nel caso sferico

Nella posizione iniziale, con B a 45° di latitudine, la strada di sopra può diventare più corta aggiungendo copie?

### answer
Sulla sfera sì. Con quattro basi da 55° leggi 220° sotto e circa 216,72° sopra. Abbassando B a 10°, quattro copie danno 220,57° sopra: occorre una quinta per il sorpasso. Sono letture di queste figure.

## section proof
title: Perché non può superare 180°

Supponi che un triangolo del piano ordinato abbia somma maggiore di 180°. Costruiremo una fila in cui la strada lungo le basi risulta più lunga di un giro fra gli stessi estremi. Nel piano questa conclusione è impossibile.

### explain
La sfera illustra la supposizione sui primi triangoli, con una somma maggiore di 180°. Nell’ultimo passo controlla quale proprietà del piano le manca. Se scegli il piano euclideo, le lunghezze dei due passi AC e BD sono uguali. Nel disco il passo BD è perfino maggiore. In entrambi la supposizione iniziale non vale, mentre la dimostrazione rimane un ragionamento condizionale.

## step copy
title: Un triangolo uguale, accanto

Prolunga AC oltre C (secondo postulato) e riporta AC ottenendo CE = AC (I.3). Sul lato di CE che contiene B, copia BAC in DCE (I.23) e riporta AB ottenendo CD = AB. Per la I.4 i triangoli ABC e CDE sono congruenti, con A ↔ C, B ↔ D, C ↔ E.

### explain
Ripeti la stessa costruzione a ogni nuovo estremo. In ciascun giunto il medesimo angolo fra lati corrispondenti dà, per la I.4, la stessa lunghezza del collegamento fra le due punte.

## step angle-left
title: L’angolo che resta in C

Prolunga AC attraverso C. Per la I.16 l’angolo esterno BCE supera BAC, che abbiamo copiato come DCE. Il raggio CD sta quindi strettamente dentro BCE. L’ordine sopra la retta è CA, CB, CD, CE, con un intervallo positivo fra CB e CD.

### explain
Per la I.13, ACB + BCE = 180°; poiché BCE > BAC, la somma dei due angoli di base è minore di 180°. La I.13 e l’addizione degli angoli danno δ = 180° − ACB − BAC. Solo per la supposizione che la somma superi 180° otteniamo β > δ.

Con A = 60°, C = 50° e somma 190°, δ = 70° e β = 80°. Nelle figure confronta il verso della disuguaglianza: sulla sfera β > δ, nel piano euclideo β = δ, nel disco β < δ.

## step tips-nearer
title: Le punte sono più vicine

Confronta il triangolo ABC con il triangolo BCD. Hanno AB = CD, e il lato BC in comune. L’angolo compreso è β nel primo, δ nel secondo, e β è maggiore. Per la I.24 anche il lato di fronte è maggiore: AC è più lungo di BD.

### explain
La I.24 dice quello che fa un compasso. Tieni fissa la lunghezza delle due gambe: più le apri, più le punte si allontanano. Qui le gambe sono AB e BC da una parte, CD e BC dall’altra.

## step long-row
title: Una fila abbastanza lunga

Con n copie, la strada di sotto è n · AC. La strada di sopra è AB + (n − 1) · BD + BC. Perché la prima superi la seconda serve che (n − 1)(AC − BD) > AB + BC − AC.

### explain
La I.24 ci ha dato AC − BD > 0 sotto la supposizione iniziale. Il [principio archimedeo](#/hilbert/continuity) garantisce un numero finito di copie per superare la spesa fissa AB + BC − AC. Prolungare la retta consente di aggiungere copie; l’ipotesi archimedea spiega perché un certo numero basta.

Nell’esempio sferico partiamo da tre copie, con B a latitudine 45°. Aggiungi la quarta, poi abbassa la punta fino a 10° per vedere perché il numero necessario cambia.

## step impossible
title: È impossibile

Nel piano ordinato, A e Z sono gli estremi della fila. Le basi sono tutte sulla stessa retta e nell’ordine in cui sono state costruite: insieme fanno il segmento AZ. Applicando ripetutamente la I.20 alla strada superiore, AZ non può essere più lungo di quella strada. Nei tratti senza svolta è possibile l’uguaglianza. Questo contraddice il sorpasso stretto ottenuto dalla supposizione. La somma degli angoli è dunque al più 180°.

### explain
Nella figura sferica compaiono tre lunghezze con gli stessi estremi A e Z: le basi accumulate, la somma di salita, collegamenti e discesa, e il segmento diretto AZ. Con B a 45° e tre copie le basi fanno 165°, quanto AZ. Aggiungi la quarta: le basi fanno 220°, la strada alta circa 216,72°, mentre AZ è 140°. Quale uguaglianza, usata nel piano, è venuta meno?

## section sphere-step
title: Il passo che cade sulla sfera

Ritrova A e Z, gli stessi estremi del confronto con B a 45°. Qui la sfera è girata. Con tre basi la strada lungo l’equatore e il segmento AZ coincidono. Con quattro basi, da 55° ciascuna, l’arco di 220° passa dietro e il tratto evidenziato da 140° passa davanti.

### explain
A mezzo giro i due estremi sono antipodi e più semicirconferenze sono minime. Fra 180° e 360° è più breve l’arco complementare. Se percorri più giri, togli prima i giri completi e poi confronta i due archi fra gli estremi.

Il ragionamento nel piano richiede che le basi in ordine costituiscano il segmento fra gli estremi. Sulla sfera questa identificazione cade dopo il mezzo giro, mentre la strada di sopra è comunque almeno lunga quanto il segmento minimo AZ.

## question still-shortest
yes: Sì: non svolta mai
no: No: superato mezzo giro, conviene l’altro verso

Cammini lungo l’equatore senza mai svoltare, e fai più di mezzo giro. Hai preso la strada più breve?

### answer
No. Con quattro triangoli la strada di sotto è lunga 220°, ma dall’altra parte ne bastano 140°.

## section what-is-left
title: Due possibilità, non tre

Nello stesso quadro di ipotesi la somma è al più 180°. Resta da distinguere il caso di uguaglianza da quello di difetto positivo.

### explain
**Risultato delle fonti.** Se un solo triangolo ha somma 180°, la somma è 180° in tutti i triangoli dello stesso piano. Con quella premessa universale, [la prova precedente](#/fifth-postulate/proof) dimostra l’unicità di Playfair. Il [quinto postulato porta alla somma di 180°](#/i32/statement).

Che il difetto possa essere positivo è un fatto del [modello iperbolico](#/consistency/argument). Una singola misura sotto 180° in un rilievo fisico, con la sua incertezza, non basta a classificare lo spazio.

## section round-the-ball
title: Dove lo ritrovi

Questa volta la base è di 60°, anziché di 55°. Aggiungi triangoli uguali attorno all’equatore e cerca il momento in cui l’ultimo estremo torna in A.

### explain
Con sei basi da 55° percorri 330° e rimangono 30°. Con sei basi da 60° completi il giro. La possibilità di chiudere esattamente dopo un giro dipende dalla misura della base. Quando la corona si chiude, [conta anche l’ultimo collegamento fra le punte](#/at-most-180/closing-link).

## question how-many
Sul pallone la base di ogni triangolo copre 60° dell’equatore. Quanti triangoli servono per chiudere la corona?

### answer
Sei: 6 × 60° = 360°. La strada lungo le punte usa anch’essa sei collegamenti, contando quello dall’ultima punta alla prima.

## section closing-link
title: L’ultimo collegamento

Indica L, la sesta punta, e B, la prima. Il tratto evidenziato LB chiude il cammino superiore. Su un anello chiuso ci sono sei basi e sei collegamenti fra punte. Nella fila aperta con sei triangoli avevamo cinque collegamenti, più una salita e una discesa.
