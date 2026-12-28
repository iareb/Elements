<!--
Testo italiano della lezione sulla curvatura. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
La curvatura è (somma degli angoli − 180°) divisa per l'area, contando 57,30° come 1. E è dove siamo noi, A e B due punti lontani nel cielo.
-->

# La curvatura

## entry curvature
title: Curvatura
search: curvatura; quanto è curvo; somma degli angoli e area; piatto

Un numero che dice quanto la somma degli angoli di un triangolo si allontana da 180°, per ogni unità di area. È zero nel piano, positivo sulla sfera, negativo nel piano iperbolico.

## section situation
title: Situazione

Prendi un foglio e avvolgilo intorno a una bottiglia. Aderisce bene, senza fatica.

Ora prova con una palla. Il foglio fa pieghe da tutte le parti, e per farlo aderire dovresti strapparlo.

### explain
Anche la bottiglia è curva, eppure il foglio non protesta. La palla è curva in un altro modo, e il foglio se ne accorge.

In questa lezione cerchiamo un numero che distingua i due casi. Lo troviamo senza guardare la superficie da fuori: bastano un triangolo, i suoi angoli e la sua area.

## section rolling
title: Arrotola il foglio

Sul foglio c’è un triangolo. Muovi il cursore «Foglio arrotolato» fino al 100%, quando i due bordi si toccano e il foglio diventa un tubo.

### explain
Guarda le misure mentre arrotoli: non cambia niente. La carta si piega ma non si allunga, quindi ogni lato resta lungo com’era. E tre lati fissano gli angoli.

I lati sul tubo sembrano curvi, ma solo a chi li guarda da fuori. Una formica che cammina sulla carta va sempre dritta, e non si accorge di niente.

**Quindi un tubo, misurato da dentro, è piatto.** Curvo per l’occhio e curvo per chi ci misura sopra i triangoli sono due cose diverse. Da qui in poi ci interessa la seconda.

### more
Puoi trascinare A, B e C anche a foglio arrotolato. Le parti dietro si vedono in trasparenza.

## question rolled-sum
more: Diventa più di 180°
the-same: Resta 180°
less: Diventa meno di 180°

Disegni un triangolo su un foglio, poi arrotoli il foglio a tubo. Che cosa succede alla somma degli angoli?

### answer
Resta 180°. Arrotolare non cambia le lunghezze sulla carta, e quindi nemmeno gli angoli.

## section per-area
title: Quanto, per ogni pezzo di area

Sappiamo già che sulla sfera la somma degli angoli supera 180°, e che nel piano iperbolico resta sotto. Di quanto dipende dal triangolo: più è grande, più la differenza cresce.

Allora dividiamo: la differenza da 180°, per ogni unità di area.

### explain
Trascina i vertici e guarda i tre numeri sotto la figura: l’area, la differenza, e la differenza divisa per l’area. I primi due cambiano sempre. Il terzo sta fermo.

**Sulla sfera** è 57,30°. **Nel disco** è −57,30°. **Nel piano** è zero, con qualunque triangolo.

Quel numero quindi non parla del triangolo. Parla dello **spazio** in cui il triangolo è disegnato.

### more
Che la differenza cresca in proporzione all’area lo abbiamo [dimostrato per la sfera](#/spherical-triangles/proof). Per il piano iperbolico è riportato dalle fonti.

## scene plane
title: Piano

La differenza è zero, quindi anche divisa per l’area resta zero.

## scene disk
title: Disco

È una mappa del piano iperbolico. L’area è quella vera, non quella che si vede sulla mappa.

## scene sphere
title: Sfera

Una sfera di raggio 1. L’area è misurata nella stessa unità del raggio.

## question ratio-moves
grows: Cresce anche lui
same: Resta uguale
shrinks: Diventa più piccolo

Sulla sfera, più il triangolo è grande, più la somma supera 180°. Se dividi questa differenza per l’area, che cosa fa il risultato quando ingrandisci il triangolo?

### answer
Resta uguale. Se l’area raddoppia, raddoppia anche la differenza, e dividendo si torna allo stesso numero.

## section growing
title: Una sfera che cresce

Questo triangolo ha i tre lati lunghi 1. Con il cursore «Raggio della sfera» fai crescere la sfera sotto di lui. I lati restano lunghi 1.

### explain
Con raggio 1 il triangolo copre un bel pezzo di sfera, ed è gonfio. Con raggio 10 sembra disegnato su un tavolo: la somma supera 180° di un quarto di grado appena.

Guarda il numero diviso per l’area. Con raggio 1 è 57,30°. Con raggio 2 è 14,32°, cioè un quarto. Con raggio 3 è un nono. Si divide per il raggio, due volte.

È per questo che [in un campo non ti accorgi](#/spherical-triangles/small) che la Terra è rotonda.

## question larger-sphere
nearer: Si avvicina a 180°
same: Resta la stessa
farther: Si allontana da 180°

Disegni un triangolo con i lati lunghi 1 su una sfera, poi un altro uguale su una sfera più grande. Che cosa fa la somma degli angoli?

### answer
Si avvicina a 180°. Una sfera più grande è meno curva, e somiglia di più a un piano.

## section definition
title: Un solo numero

Conta 57,30° per unità di area come **curvatura 1**. Allora la sfera di raggio 1 ha curvatura 1, il piano ha curvatura 0, e il piano iperbolico del disco ha curvatura −1.

### explain
Una sfera di raggio r ha curvatura 1/r². Raggio 2: un quarto. Raggio 3: un nono. Più la sfera è grande, più la curvatura si avvicina a zero.

Il segno dice da che parte sta la somma degli angoli: **più** di 180° se la curvatura è positiva, **meno** se è negativa, 180° esatti se è zero. Il valore dice di quanto.

E il tubo? Ha curvatura zero, come il foglio con cui è fatto.

### more
Perché proprio 57,30°? È 180° diviso π: l’angolo che, su un cerchio, stacca un arco lungo quanto il raggio. Si chiama *radiante*. Misurando gli angoli in radianti, la curvatura della sfera di raggio 1 viene 1 senza dover convertire niente.

## question ten-times
Una sfera ha raggio 1, un’altra ha raggio 10. La curvatura della seconda è quante volte più piccola?

### answer
100 volte, perché 1/10² = 1/100. Porta il cursore a 10: il numero scende da 57,30° a 0,57°.

## section one-for-each
title: Uno spazio per ogni numero

Di piani di Euclide ce n’è uno solo: curvatura zero. Di sfere ce ne sono tante, una per ogni raggio. Anche di piani iperbolici ce ne sono tanti, uno per ogni curvatura negativa.

### explain
Due piani con la stessa curvatura sono lo stesso piano: ogni figura dell’uno si può rifare identica nell’altro. E da un piano iperbolico si ottengono tutti gli altri cambiando scala, come si passa da una sfera a una più grande.

Per questo né sulla sfera né nel piano iperbolico si può ingrandire un triangolo tenendo gli stessi angoli. L’area è legata agli angoli, e il legame è la curvatura.

Adesso si capisce anche il foglio che non aderisce alla palla. Il foglio ha curvatura 0, la palla no: senza strappi e senza allungare la carta, non c’è modo.

Tutta la sfera, grande o piccola, vale sempre 720°. Da lì viene un numero che non cambia mai: il 2 di [Vertici, spigoli, facce](#/euler-formula).

### more
*Storia documentata.* In una lettera del 1824 Gauss scrive di avere sviluppato una geometria in cui gli angoli di un triangolo fanno meno di 180°. Dice di saper risolvere ogni problema, tranne uno: trovare il valore di una costante, che non si può stabilire in anticipo. Più è grande, più ci si avvicina a Euclide. Quella costante dice quanto è curvo lo spazio.

## section sky-triangle
title: Un triangolo nel cielo

E lo spazio in cui viviamo? Per saperlo serve un triangolo enorme, perché in quelli piccoli la differenza non si vede. Non possiamo andare a misurarne tutti gli angoli. Ma ne basta uno, se conosciamo i lati.

### explain
Noi siamo in E. A e B sono due punti lontani, alla stessa distanza da noi. Il lato AB lo conosciamo. Quello che misuriamo è l’angolo AEB, cioè quanto AB ci appare largo.

I lati sono gli stessi nei tre spazi: 1, 1 e un mezzo. L’angolo invece cambia: circa 29° nel piano, 34° sulla sfera, 25° nel piano iperbolico.

Quindi un angolo, misurato da casa, dice in che spazio siamo.

## scene sky-plane
title: Piano

I lati e l’angolo di un triangolo di Euclide.

## scene sky-sphere
title: Sfera

Le due strade da E si allargano e poi si richiudono. Lo stesso lato AB, a questa distanza, appare più largo.

## scene sky-disk
title: Disco

Nel piano iperbolico le due strade da E si allontanano in fretta. Il lato AB appare più stretto.

## question widest-view
plane: Nel piano
sphere: Sulla sfera
disk: Nel piano iperbolico

Un oggetto grande sempre uguale sta sempre alla stessa distanza da te. In quale spazio lo vedi più largo?

### answer
Sulla sfera. Nel piano iperbolico, al contrario, lo vedi più stretto.

## section universe
title: L’universo è piatto?

Il triangolo è stato misurato davvero. I due lati lunghi sono la strada della luce più antica che ci arriva, partita poco dopo il Big Bang. Il lato corto è la distanza che le onde sonore avevano percorso nel gas caldo fino a quel momento.

Risultato: per quanto si riesce a misurare, **l’universo è piatto**.

### explain
Nel 2018 il satellite Planck ha messo insieme la luce antica e le mappe delle galassie. Il numero che misura la curvatura è uscito 0,0007, con un’incertezza di 0,0019. Zero ci sta comodamente dentro.

«Piatto» non vuol dire schiacciato come un foglio. Vuol dire che nello spazio, a tre dimensioni, i triangoli grandissimi hanno la somma degli angoli di quelli di Euclide.

E non è una dimostrazione. Una misura ha sempre un margine: una curvatura molto piccola, positiva o negativa, resta possibile.

### more
La storia ha una piega in più. Usando solo una parte dei dati di Planck, quelli della luce antica da sola, veniva una leggera preferenza per un universo curvo come una sfera. Gli autori notano che il risultato dipende da come si trattano quei dati, e che aggiungendo gli altri la preferenza scompare.

## section wrapping
title: Dove lo ritrovi

Le etichette dei barattoli si stampano su fogli piatti e poi si incollano. Guardane una: le lettere non sono deformate.

### explain
È la stessa cosa del triangolo sul tubo. L’etichetta si arrotola, e ogni lunghezza stampata resta com’era.

Per una palla non funziona. Curvatura 0 e curvatura positiva non si incollano, se la carta non può allungarsi.

## question which-label
jar: Solo il barattolo
ball: Solo la palla
both: Tutti e due

Hai un barattolo cilindrico e una palla. Quale puoi rivestire tutt’intorno con un foglio, senza pieghe e senza strappi?

### answer
Solo il fianco del barattolo: il foglio e il tubo hanno la stessa curvatura, zero.
