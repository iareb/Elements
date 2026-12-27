<!--
Testo italiano della lezione sul birapporto. Ogni blocco comincia con "## <tipo> <id>", come in
lesson.yaml. A′, B′, C′ e D′ sono le immagini di A, B, C e D viste da O.
-->

# Quattro punti in fila

## entry cross-ratio
title: Birapporto
search: birapporto; rapporto anarmonico; rapporto di rapporti; quattro punti allineati; geometria proiettiva

Di quattro punti in fila, A, B, C e D, è il rapporto fra due rapporti: AC : BC diviso per AD : BD.

## entry same-cross-ratio
title: Il birapporto non cambia
search: invarianza del birapporto; proiezione; fotografia; ombra

Quattro punti in fila e le loro immagini, viste da un punto, hanno lo stesso birapporto.

## entry harmonic
title: Quarto armonico
search: quaterna armonica; coniugato armonico; punto medio; solo riga

Se C sta fra A e B, il quarto armonico è il punto D fuori dal segmento AB per cui AD : BD è uguale ad AC : BC. Si trova con la sola riga.

## given four-rays
title: quattro punti in fila e un punto O fuori dalla retta

A, B, C e D stanno su una retta. O non ci sta.

## given quadrilateral
title: tre punti in fila, un punto P fuori e un punto Q su PC

A, B e C stanno su una retta. P è fuori dalla retta, e Q sta sulla retta PC.

## section situation
title: Situazione

Hai la foto di una strada dritta. Si vedono quattro segnali. Tre sai dove stanno, il quarto no. Si può sapere quant’è lontano, guardando solo la foto?

### explain
Con un righello sulla foto si misurano centimetri. Ma nella foto le distanze sono schiacciate: dieci metri vicini occupano più spazio di dieci metri lontani.

Per cavarsela serve qualcosa che la foto non cambia. Nella lezione sulla [finestra del pittore](#/perspective) abbiamo visto che restano le rette e gli incroci. Qui cerchiamo un numero.

## section picture
title: Che cosa resta di un rapporto

A, B e C stanno su una retta. Da O li guardi attraverso un vetro, e sul vetro vedi A′, B′ e C′.

### explain
Trascina i punti, e anche O. Le lunghezze cambiano, e questo ce lo aspettavamo.

Guarda però i due numeri sotto la figura. Neanche il rapporto fra le due lunghezze resta: AC : BC è un numero, A′C′ : B′C′ è un altro.

Con tre punti non c’è niente da fare. Puoi sempre trovare un posto da cui il punto di mezzo sembra dove vuoi tu, fra gli altri due.

## question what-stays
lengths: Le lunghezze
ratio: Il rapporto fra le due lunghezze
neither: Né le une né l’altro

Tre punti in fila, A, C e B, e la loro immagine. Che cosa resta uguale nell’immagine?

### answer
Né le une né l’altro. Il punto a metà strada, per esempio, nell’immagine di solito non è più a metà. Tre punti non bastano: ne serve un quarto.

## section statement
title: Un rapporto di rapporti

Aggiungi un quarto punto, D. Ora i rapporti sono due: AC : BC e AD : BD. Tutti e due cambiano nell’immagine.

**Ma il primo diviso il secondo non cambia mai.** Si chiama birapporto, e si scrive (A, B; C, D).

### explain
Come si legge? Pensa ad A e B come a due paletti, e agli altri come a due che camminano.

- AC : BC dice quante volte C è più lontano da A che da B.
- AD : BD dice la stessa cosa di D.
- Il birapporto confronta le due risposte. Se vale 2, il numero di C è il doppio del numero di D.

Trascina i punti: i primi due numeri vanno dove vogliono, gli ultimi due sono sempre uguali fra loro. Prova anche a inclinare la retta delle immagini, trascinando N o K.

### more
Qui le lunghezze sono sempre positive. Molti libri danno un segno ai rapporti: meno se il punto sta fuori dal segmento AB. Il segno dice da che parte sta il punto, e ne parliamo più avanti.

## section proof
title: Perché non cambia

L’idea è di dimenticare la retta, e di guardare soltanto gli angoli fra i raggi. Quelli sono gli stessi per i punti e per le immagini.

### explain
Dobbiamo quindi passare dalle lunghezze agli angoli. Il ponte sono le aree dei triangoli con la punta in O.

## step areas
title: Dalle lunghezze alle aree

I triangoli OAC e OBC hanno la stessa altezza: la distanza di O dalla retta. Quindi le aree stanno fra loro come le basi AC e BC.

### explain
AC : BC è uguale a area OAC : area OBC. È la VI.1 di Euclide: a parità di altezza, base doppia, area doppia.

Così un rapporto fra lunghezze sulla retta è diventato un rapporto fra triangoli, che si possono guardare anche da O.

## step sines
title: La stessa area, vista da O

Ora prendi OC come base del triangolo OAC. L’altezza è AH, e vale OA · sen AOC.

L’area è quindi metà di OC · OA · sen AOC.

### explain
Il triangolo OHA è rettangolo in H. Il [seno](#/right-triangle) dell’angolo in O è il lato di fronte, AH, diviso l’ipotenusa OA. Quindi AH è OA per il seno.

L’angolo AOC è l’unica cosa che dipende dalla direzione dei raggi. OA e OC dicono solo quanto sono lunghi.

### more
Se l’angolo AOC è ottuso, H cade oltre O, sul prolungamento di OC. Il conto è lo stesso, perché un angolo e il suo supplementare hanno lo stesso seno.

## step first-ratio
title: Il primo rapporto

Fai lo stesso con OBC, e dividi. OC sta in tutti e due, e se ne va.

AC : BC = (OA · sen AOC) : (OB · sen BOC).

### explain
Anche la «metà» delle aree se ne va. Restano due angoli, quello viola e quello oro, e le lunghezze OA e OB.

## step second-ratio
title: Il secondo rapporto

Con D al posto di C è uguale:

AD : BD = (OA · sen AOD) : (OB · sen BOD).

### explain
Ancora OA e OB, nello stesso posto di prima. È qui il trucco: compaiono nei due rapporti nello stesso modo.

## step only-angles
title: Restano solo gli angoli

Dividi il primo rapporto per il secondo. OA e OB se ne vanno. Il birapporto dipende **solo dai seni dei quattro angoli in O**.

I punti A′, B′, C′ e D′ stanno sugli stessi raggi, quindi hanno gli stessi angoli e lo stesso birapporto.

### explain
Non abbiamo mai detto dov’è la retta delle immagini. Può essere vicina, lontana, storta: taglia sempre gli stessi quattro raggi.

Per questo servivano quattro punti. Con tre, OA e OB restano dentro il conto, e cambiano da una retta all’altra.

### more
Un’immagine può stare anche dall’altra parte di O, sul prolungamento del raggio. Allora un angolo può diventare il suo supplementare, e il seno non cambia.

## section one-point
title: Un numero, un punto solo

Al contrario: conosci tre punti e il birapporto. Il quarto è deciso?

Trascina D lungo la retta, e guarda il numero.

### explain
Fra A e B il numero parte da zero, cresce, e diventa grande quanto vuoi. Ogni valore lo prende una volta sola.

Oltre B riparte da numeri grandissimi, e scende verso 1. Dall’altra parte, oltre A, sale da zero verso 1. Anche fuori, quindi, ogni valore compare una volta sola. Fa eccezione 1, che è del [punto all’infinito](#/points-at-infinity).

Quindi il numero lascia due posti: uno dentro il segmento AB e uno fuori. **Se sai anche da che parte sta, il punto è uno solo.**

### more
E da che parte sta, l’immagine lo conserva? Sì, se lo dici bene. Le rette OA e OB dividono i raggi per O in due gruppi, e ogni punto della retta sta in uno dei due.

- Se C e D stanno in gruppi diversi, ci stanno anche C′ e D′. Si dice che la coppia C, D **separa** la coppia A, B.
- Se stanno nello stesso gruppo, lo stesso vale per le immagini.

Ci servirà per il teorema di Pascal.

## question twice
one: In uno
two: In due
many: In tantissimi

AD è lungo il doppio di BD. In quanti punti della retta può stare D?

### answer
In due. Uno è fra A e B, a due terzi della strada. L’altro è oltre B, tanto lontano da B quanto lo è A.

## section fourth
title: Il quarto punto, con la sola riga

C sta fra A e B. Fuori dal segmento c’è un punto D che ha lo stesso rapporto: AD : BD uguale ad AC : BC. Si chiama **quarto armonico**.

Hai solo la riga, niente compasso. Ti diamo due punti di appoggio, P e Q. Trova D.

### explain
La riga traccia la retta per due punti, tutta intera. Dove due rette si tagliano nasce un punto nuovo.

Bastano cinque rette. Un consiglio: comincia da P e da Q, e uniscili ad A e a B.

## question find-fourth

Quale retta incontra quella di A e B proprio in D?

### answer
La retta EF. E ed F sono i due incroci che nascono unendo P e Q con A e con B.

È una costruzione strana: non hai misurato niente, eppure è uscito un punto che parla di lunghezze. Trascina P e Q: E ed F si spostano, D non si muove.

Se porti C a metà fra A e B, la retta EF diventa parallela ad AB, e D scappa all’infinito. È giusto così: AC : BC vale 1.

## section why-fourth
title: Perché esce proprio D

Usiamo due volte il birapporto, sugli stessi punti, guardandoli prima da P e poi da Q.

### explain
Sulla retta EF ci sono quattro punti: F, E, G e D. Sulla retta AB ce ne sono altri quattro: A, B, C e D. Sono una l’immagine dell’altra, in due modi diversi.

## step drawing
title: Un punto in più

Chiama G l’incrocio fra PC ed EF. Il resto è la costruzione che hai fatto.

### explain
F sta su PA e su BQ. E sta su PB e su AQ. G e C stanno tutti e due sulla retta che passa per P e Q.

## step from-p
title: Guardando da P

Da P, il punto A finisce in F, B finisce in E, C finisce in G. D resta dov’è, perché sta su tutte e due le rette.

Quindi (A, B; C, D) = (F, E; G, D).

### explain
È il teorema di prima: quattro raggi per P, tagliati da due rette. I raggi sono quelli viola.

## step from-q
title: Guardando da Q

Da Q, F finisce in **B** ed E finisce in **A**. G finisce in C, e D resta dov’è.

Quindi (F, E; G, D) = (B, A; C, D).

### explain
Segui la retta BQ: passa per F. Segui la retta AQ: passa per E. Da Q i due estremi si scambiano, ed è tutto qui il segreto della costruzione.

## step same-ratio
title: Un numero uguale al suo inverso

Mettendo insieme: (A, B; C, D) = (B, A; C, D). Ma scambiare A e B capovolge i rapporti, e il birapporto diventa il suo inverso.

Un numero positivo uguale al suo inverso è 1. Quindi AC : BC = AD : BD.

### explain
Se il birapporto è 1, i due rapporti sono uguali. D quindi divide AB da fuori nello stesso modo in cui C lo divide da dentro.

Perché D non è C stesso? Se Q è nel triangolo PAB, E e F stanno su due dei suoi lati. Una retta che taglia due lati di un triangolo non taglia il terzo: D cade fuori dal segmento AB, e C è dentro.

### more
Se Q esce dal triangolo, restando sulla retta PC, E e F escono dai lati tutti e due insieme. Anche allora la retta EF non taglia il segmento AB, perché una retta che non passa per i vertici taglia due lati di un triangolo oppure nessuno.

## section photo
title: Misurare su una foto

Torniamo alla strada. A, C e B sono tre segnali, uno ogni 10 metri: C è a 10 metri da A, B è a 20. Sulla foto misuri le distanze da A: **C è a 2 cm, B a 3 cm, D a 4 cm**.

Premi «Dall’occhio» per vedere la foto.

### explain
Il birapporto si può calcolare sulla foto, perché è uguale a quello vero.

- Sulla foto: AC : BC = 2 : 1, cioè 2. E AD : BD = 4 : 1, cioè 4. Il birapporto è 2 diviso 4, cioè un mezzo.
- Sulla strada: AC : BC = 10 : 10, cioè 1.

Perché il birapporto sia un mezzo anche sulla strada, AD : BD deve valere 2.

I numeri dell’esempio sono inventati. Il metodo vale per ogni foto, purché l’obiettivo non pieghi le linee dritte.

## question how-far

D sta oltre B, e B è a 20 metri da A. Quanti metri ci sono da A a D?

### answer
40 metri. D è lontano da A il doppio che da B: 40 da una parte, 20 dall’altra.

Sulla foto fra B e D c’è un solo centimetro, come fra C e B. Ma quello vale 20 metri, e l’altro ne vale 10.

## section history
title: Chi se ne accorse

*Storia documentata.* Che questo rapporto di rapporti non cambi era noto, nella sostanza, già a Pappo di Alessandria, vissuto fra il III e il IV secolo.

Come numero, definito con una formula, sembra comparire per la prima volta con Philippe de la Hire, morto nel 1718.

### explain
Che nelle foto si conservi un numero può sembrare una curiosità. In geometria proiettiva è molto di più: lunghezze e angoli non ci sono, e il birapporto è la misura che resta.

Nella prossima lezione ci serve per dimostrare un teorema su sei punti di un cerchio.
