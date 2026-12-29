<!--
Testo italiano della lezione I.16. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
δ è l’angolo esterno in C; α e β sono gli angoli in A e in B.
-->

# L’angolo esterno è maggiore

## entry exterior-angle
title: L’angolo esterno è maggiore (I.16)
search: angolo esterno; angoli interni e opposti; I.16

Nel piano, se si prolunga un lato di un triangolo, l’angolo esterno è maggiore di ciascuno dei due angoli interni lontani da lui.

## given triangle
title: il triangolo

Un triangolo ABC, con il lato BC prolungato fino a D.

## assumption inside
title: La copia è dentro l’angolo

La dimostrazione usa l’ordine dei raggi nel piano. CF cade strettamente dentro ACD nella prima costruzione. CN cade strettamente dentro BCG nella seconda. Euclide si serve di questa posizione senza enunciarla.

## section situation
title: Situazione

Cammini lungo il bordo di un’aiuola a triangolo. Arrivi a una punta e giri per seguire il bordo.

Di quanto giri? Non dell’angolo dell’aiuola, ma di quello che sta fuori, fra la strada che avresti fatto andando dritto e quella nuova. Si chiama **angolo esterno**.

### explain
Se vai dritto non giri: l’angolo esterno sarebbe zero. Più la punta dell’aiuola è stretta, più devi girare per seguirla. L’angolo esterno misura proprio quanto cambi direzione.

La domanda della lezione è se le altre due punte, quelle dove adesso non sei, dicono qualcosa su quanto devi girare qui.

## section try-it
title: Provalo

Disegna un triangolo e prolunga un lato oltre il vertice. Fra il prolungamento e l’altro lato c’è l’angolo esterno.

Ricopia su un foglietto una delle due punte lontane, ritagliala e appoggiala sull’angolo esterno, vertice su vertice.

### explain
Fai combaciare un bordo del foglietto con il lato prolungato, e guarda dove arriva l’altro bordo. Se resta dentro l’angolo esterno, l’angolo ricopiato è più piccolo.

Prova con triangoli molto diversi: uno quasi piatto, uno alto e stretto. È il modo giusto di mettere in difficoltà una regola.

## question does-it-fit
always: Sì, sempre, e avanza spazio
sometimes: Dipende dal triangolo
never: No, mai

La punta ci sta tutta dentro l’angolo esterno?

### answer
Sì, sempre, e avanza spazio. Succede con tutte e due le punte lontane. Con la terza, quella vicina, non è detto.

## section statement
title: Enunciato

Nel piano, se si prolunga un lato di un triangolo, l’angolo esterno è maggiore di ciascuno dei due angoli interni lontani da lui. Nella figura δ è maggiore di α, ed è maggiore di β.

### explain
In C puoi prolungare BC fino a D oppure AC fino a G. Ottieni ACD e BCG, due angoli esterni opposti al vertice. Ciascuno fa 180° con l’angolo interno in C. Gli altri due angoli interni sono quelli **lontani**.

L’enunciato non dice di quanto δ è maggiore. Dice solo che né α né β possono raggiungerlo. Trascina i vertici: la differenza può diventare piccola, ma non sparisce.

### more
Euclide li chiama «interni e opposti». L’angolo interno vicino può essere più grande, più piccolo o uguale a δ. Se l’interno è retto, anche l’esterno misura 90°.

## section proof
title: Perché vale

L’idea è portare una copia di α accanto al lato AC, e vedere che occupa solo una parte di δ.

### explain
α e δ stanno in due posti diversi, e così non si possono confrontare. Se però riusciamo a rifare α in C, con un lato in comune con δ, basta guardare quale dei due sta dentro l’altro.

I primi due passi preparano il triangolo che serve. Il terzo porta α in C. Il quarto confronta.

## step middle
title: A metà di AC

Segna E, il punto di mezzo del lato AC: AE = EC.

### explain
Perché proprio la metà? Perché vogliamo girare una parte del triangolo intorno a E, e fare in modo che A finisca esattamente su C. Succede solo se A e C sono alla stessa distanza da E.

## step beyond
title: Oltre E, altrettanto

Unisci B con E e prosegui dritto, fino a F, in modo che EF = BE. Poi unisci F con C.

### explain
Adesso E è il punto di mezzo di due segmenti: di AC e di BF. Se giri la figura di mezzo giro intorno a E, A va su C e B va su F. Il punto F è costruito apposta per questo.

## step turned
title: Mezzo giro

In ABE e CFE, AE = EC, BE = EF, e gli angoli in E sono opposti al vertice. Per la I.4 sono uguali in tutto: ECF è un altro α.

### explain
La I.4 chiede due lati e l’angolo fra loro. Controlliamo:

**Primo lato.** AE è uguale a EC, perché E è a metà.

**Secondo lato.** BE è uguale a EF, perché l’abbiamo costruito così.

**L’angolo fra loro.** In E le rette AC e BF si incrociano, e gli angoli di fronte sono uguali per la I.15.

Allora si corrispondono anche gli altri angoli. Quello in A va con quello in C, perché stanno di fronte ai due lati uguali BE ed EF.

### more
Il secondo triangolo è il primo girato di mezzo giro intorno a E. Premi «Rivedi» per vederlo.

## step part-of-it
title: Una parte sola

Usiamo qui un’ipotesi sull’ordine dei raggi. CF passa strettamente dentro δ. Perciò la copia di α ne occupa solo una parte e, per la quinta nozione comune, δ è maggiore di α.

### explain
L’angolo δ va dal lato CD al lato CA. La copia di α parte dallo stesso lato CA, ma si ferma prima, su CF. Quello che avanza è l’angolo fra CF e CD.

È la quinta nozione comune: il tutto è maggiore della parte. Qui il tutto è δ, la parte è α.

### more
Che CF passi dentro δ, Euclide non lo dice: lo dà per visto. Nel piano è vero. L’ultima parte della lezione mostra uno spazio dove non lo è.

## step middle-of-bc
title: A metà di BC

Per confrontare β, segna M a metà di BC per la I.10. Unisci A a M e prolunga AM oltre M abbastanza per ricavarne MN = AM con la I.3. Unisci C a N e prolunga AC oltre C fino a G.

### explain
Il punto medio M prepara due coppie, BM = MC e AM = MN. Il postulato 1 permette di unire i punti e il postulato 2 di prolungare i segmenti.

## step copy-beta
title: Porta β in C

Nei triangoli BAM e CNM, i lati uguali sono BM e CM, AM e NM. Gli angoli compresi BMA e CMN sono opposti al vertice, perciò sono uguali per la I.15. Per la I.4, l’angolo ABM è uguale a MCN.

### explain
La corrispondenza è B ↔ C, A ↔ N, M ↔ M. La semiretta BM punta verso C, quindi ABM è proprio β.

## step the-other
title: L’altro angolo

Usiamo la stessa condizione sull’ordine dei raggi di prima, scambiando i ruoli di A e B. CN è strettamente fra CB e CG, quindi MCN è solo una parte di BCG. Per la quinta nozione comune BCG è maggiore di MCN, cioè β. BCG e δ sono opposti al vertice e uguali per la I.15. Perciò δ è maggiore di β.

### explain
Ruota il disegno. La copia MCN parte ancora verso B e si ferma prima del raggio CG. Se CN coincidesse con CG, la copia occuperebbe l’intero angolo e il confronto stretto non seguirebbe.

## section without-parallels
title: A che cosa serve

La I.32 dice di più: δ è proprio la somma α + β. Allora perché dimostrare una cosa più debole?

Perché la I.32 ha bisogno del quinto postulato, e questa no. Euclide la usa per la I.27, la prima sulle rette parallele, prima di aver mai usato il quinto postulato.

### explain
Sapere che δ = α + β dice tutto: è chiaro che una somma è maggiore di ognuna delle sue parti. Ma ogni teorema ha un costo, cioè le cose che bisogna accettare per dimostrarlo.

La I.16 costa meno. Usa un punto di mezzo, un prolungamento e due triangoli uguali: niente parallele. Così Euclide può usarla per *arrivare* alle parallele, senza girare in tondo.

### more
È un risparmio che paga: tutto ciò che si ricava dalla I.16 senza il quinto postulato vale anche nel piano iperbolico, dove il quinto postulato è falso.

## section in-the-disk
title: Nel piano iperbolico

La costruzione è la stessa, e funziona. F cade sempre dentro l’angolo esterno, e l’angolo esterno è sempre maggiore dei due lontani.

### explain
Segui i passi uno per uno. Il punto di mezzo c’è. BE si può prolungare di altrettanto. Gli angoli in E sono opposti al vertice, e la I.4 vale anche qui. Nessun passo ha chiesto una parallela.

I lati appaiono come archi, ma sono le rette di questo spazio. Trascina i vertici e confronta l’angolo esterno con ciascuno dei due angoli lontani. Il confronto con l’angolo adiacente è un’altra domanda.

### more
La I.16 dà due confronti separati. Per confrontare δ con la somma occorre anche il [difetto angolare](#/hyperbolic-triangles/statement). In un triangolo iperbolico non degenere, α + β + ACB = 180° − difetto, con difetto positivo. Per la I.13, δ + ACB = 180°. Sottraendo ACB si ottiene δ = α + β + difetto.

## section on-the-sphere
title: Sulla sfera

Tieni A al polo nord e B fisso sull’equatore. Fai scorrere C sull’equatore. Nella stessa costruzione, confronta δ sia con α sia con β.

### explain
I due triangoli della costruzione sono congruenti per la I.4 con archi più brevi. Il passaggio che può fallire è l’ultimo. La copia di α può arrivare sul bordo dell’angolo esterno oppure superarlo.

Il motivo è che sulla sfera prolungare non vuol dire allontanarsi per sempre. Un cerchio massimo torna indietro. Se il tratto BF è abbastanza lungo, F va a finire dall’altra parte.

### more
Nella posizione iniziale, con C a longitudine 10°, BE è un quarto di cerchio massimo. Il percorso B–E–F è mezzo cerchio massimo e F è opposto a B. CF segue il bordo dell’angolo esterno, che vale 90° come α. Prova C a −20°, a 10° e a 40°. α passa da 60° a 90° e poi a 120°. β e δ restano 90°. Anche quando δ supera α, il confronto con β rimane un’uguaglianza.

C’è un’altra dimostrazione che cade per lo stesso motivo: [Mai più di 180°](#/at-most-180/sphere-step).

Che cosa ne segue per le parallele: [Euclide sulla sfera](#/euclid-on-the-sphere/what-falls) e [Euclide nel piano iperbolico](#/euclid-in-the-hyperbolic-plane/up-to-28).

## question on-a-ball
always: Sì, sempre
not-always: No, non sempre

Anche sulla sfera l’angolo esterno è sempre maggiore dei due lontani?

### answer
No. Nella posizione iniziale δ, α e β misurano tutti 90°. Sposta C lungo l’equatore e confronta separatamente le tre letture.

## section again
title: Dove lo ritrovi

Torna all’aiuola. Conosci gli angoli di due punte: 50° e 60°. Giri intorno alla terza.

### explain
La I.16 ti dà un limite: l’angolo di cui giri deve superare tutti e due gli angoli lontani. Non ti dice di quanto li supera.

Un limite sembra poco, ma spesso basta: serve a scartare le risposte che non ci arrivano.

## question rejected-turns
smallest: Solo 45°
under-bound: 45° e 55°
all-but-largest: 45°, 55° e 95°

Tra 45°, 55°, 95° e 110°, quali valori puoi scartare usando soltanto la I.16?

### answer
45° e 55°. L’angolo esterno deve superare 50° e 60°. Sia 95° sia 110° passano questo controllo, che dà solo un limite.

## question which-turn
small: 45°
middling: 55°
possible: 95°
large: 110°

Ora usa la I.32 nel piano euclideo. Qual è la misura esatta dell’angolo di cui giri?

### answer
110°. Deve essere maggiore di 50° e anche di 60°, quindi 45° e 55° non vanno bene. Con la I.32 si trova anche il numero esatto: 50° + 60° = 110°.
