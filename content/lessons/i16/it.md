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
title: F è dentro δ

La dimostrazione ha bisogno che F cada dentro l’angolo esterno ACD, che nella figura è δ. Euclide lo legge dalla figura, senza dirlo.

## section situation
title: Situazione

Cammini lungo il bordo di un’aiuola a triangolo. Arrivi a una punta e giri per seguire il bordo.

Di quanto giri? Non dell’angolo dell’aiuola, ma di quello che sta fuori, fra la strada che avresti fatto andando dritto e quella nuova. Si chiama **angolo esterno**.

## section try-it
title: Provalo

Disegna un triangolo e prolunga un lato oltre il vertice. Fra il prolungamento e l’altro lato c’è l’angolo esterno.

Ricopia su un foglietto una delle due punte lontane, ritagliala e appoggiala sull’angolo esterno, vertice su vertice.

## question does-it-fit
always: Sì, sempre, e avanza spazio
sometimes: Dipende dal triangolo
never: No, mai

La punta ci sta tutta dentro l’angolo esterno?

### answer
Sì, sempre, e avanza spazio. Succede con tutte e due le punte lontane. Con la terza, quella vicina, non è detto.

## section statement
title: Enunciato

Se si prolunga un lato di un triangolo, l’angolo esterno è maggiore di ciascuno dei due angoli interni lontani da lui. Nella figura δ è maggiore di α, ed è maggiore di β.

### more
Euclide li chiama «interni e opposti». L’angolo interno vicino, quello in C, qui non c’entra: può essere più grande o più piccolo di δ.

## section proof
title: Perché vale

L’idea è portare una copia di α accanto al lato AC, e vedere che occupa solo una parte di δ.

## step middle
title: A metà di AC

Segna E, il punto di mezzo del lato AC: AE = EC.

## step beyond
title: Oltre E, altrettanto

Unisci B con E e prosegui dritto, fino a F, in modo che EF = BE. Poi unisci F con C.

## step turned
title: Mezzo giro

In ABE e CFE, AE = EC, BE = EF, e gli angoli in E sono opposti al vertice. Per la I.4 sono uguali in tutto: ECF è un altro α.

### more
Il secondo triangolo è il primo girato di mezzo giro intorno a E. Premi «Rivedi» per vederlo.

## step part-of-it
title: Una parte sola

CF passa dentro δ, quindi α ne occupa solo una parte. Il tutto è maggiore della parte: δ è maggiore di α.

### more
Che CF passi dentro δ, Euclide non lo dice: lo dà per visto. Nel piano è vero. L’ultima parte della lezione mostra uno spazio dove non lo è.

## step the-other
title: L’altro angolo

Per β si fa lo stesso, partendo dal punto di mezzo di BC e prolungando AC. Si trova che BCG è maggiore di β. Ma BCG e δ sono opposti al vertice, quindi uguali: δ è maggiore anche di β.

## section without-parallels
title: A che cosa serve

La I.32 dice di più: δ è proprio la somma α + β. Allora perché dimostrare una cosa più debole?

Perché la I.32 ha bisogno del quinto postulato, e questa no. Euclide la usa per la I.27, la prima sulle rette parallele, prima di aver mai usato il quinto postulato.

### more
È un risparmio che paga: tutto ciò che si ricava dalla I.16 senza il quinto postulato vale anche nel piano iperbolico, dove il quinto postulato è falso.

## section in-the-disk
title: Nel piano iperbolico

La costruzione è la stessa, e funziona. F cade sempre dentro l’angolo esterno, e l’angolo esterno è sempre maggiore dei due lontani.

### more
Qui però l’angolo esterno non è la loro somma: è più grande. La I.32 non vale, la I.16 sì.

## section on-the-sphere
title: Sulla sfera

Parti da un triangolo con A sul polo e con B e C sull’equatore. Rifai la stessa costruzione: punto di mezzo, prolungamento, unione.

### more
Il punto debole è il quarto passo. Qui BF è lungo mezzo giro della sfera, e F finisce proprio sulla retta per B e C: CF non passa più dentro l’angolo, ma lungo il suo lato.

Se allontani ancora i vertici, F cade fuori, e l’angolo esterno diventa **minore** di quello in A. Nei triangoli piccoli invece va tutto bene: per questo in un giardino la regola non sbaglia mai.

Che cosa ne segue per le parallele: [Euclide sulla sfera](#/euclid-on-the-sphere/what-falls) e [Euclide nel piano iperbolico](#/euclid-in-the-hyperbolic-plane/up-to-28).

## question on-a-ball
always: Sì, sempre
not-always: No, non sempre

Anche sulla sfera l’angolo esterno è sempre maggiore dei due lontani?

### answer
No, non sempre. In questo triangolo l’angolo esterno in C è di 90°, e anche l’angolo in A è di 90°: sono uguali. Trascina C lontano da B e guarda che cosa succede.

## section again
title: Dove lo ritrovi

Torna all’aiuola. Conosci gli angoli di due punte: 50° e 60°. Giri intorno alla terza.

## question which-turn
small: 45°
middling: 55°
large: 110°

Uno solo di questi può essere l’angolo di cui giri. Quale?

### answer
110°. Deve essere maggiore di 50° e anche di 60°, quindi 45° e 55° non vanno bene.
