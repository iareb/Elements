<!--
Testo italiano della lezione su seno, coseno e tangente nel triangolo rettangolo. Ogni blocco comincia con
"## <tipo> <id>", come in lesson.yaml.
-->

# Dall’angolo all’altezza

## entry triangle-ratios
title: Seno, coseno e tangente in un triangolo
search: seno; coseno; tangente; triangolo rettangolo; cateto; ipotenusa; trigonometria; rapporto

In un triangolo rettangolo, preso uno dei due angoli acuti: il seno è il lato di fronte diviso l’ipotenusa, il coseno è il lato vicino diviso l’ipotenusa, la tangente è il lato di fronte diviso quello vicino.

## entry tangent
title: Tangente di un angolo
search: tangente; tan; tg; pendenza; seno diviso coseno

Il seno diviso il coseno. Dice quante volte l’altezza sta nella distanza.

## given right-angles
title: gli angoli in H e in C sono retti

HP e CB sono dritti in piedi sull’asse orizzontale.

## given circle-of-one
title: il cerchio ha raggio 1

Il coseno e il seno di α sono le due coordinate del punto P, sul cerchio di raggio 1.

## section situation
title: Situazione

Sei a 20 metri da un campanile. Il cielo è coperto, quindi niente ombre. Hai però uno strumento che misura gli angoli, e per guardare la cima devi alzare lo sguardo di 40°.

### explain
Con [due ombre](#/vi4/shadow) servivano due triangoli: quello dell’albero e quello del bastone. Qui il triangolo è uno solo, e di lati ne conosci uno.

In compenso conosci un angolo. Basta un angolo per sapere quanto è alto il campanile?

## section enlarge
title: Lo stesso triangolo, più grande

ABC è un triangolo rettangolo, con l’angolo retto in C. Ingrandiscilo partendo da A: diventa ADE. L’angolo α non cambia.

Prendi il lato di fronte ad α e dividilo per il lato più lungo. In ABC è BC : AB, in ADE è DE : AD.

### explain
Trascina B per cambiare l’angolo, muovi il cursore per ingrandire il triangolo. Sono due cose diverse, e conviene farle una alla volta.

## question same-ratio
larger: Diventa più grande
same: Resta lo stesso
smaller: Diventa più piccolo

Se ingrandisci il triangolo, che cosa succede a questo rapporto?

### answer
Resta lo stesso. I due triangoli hanno gli stessi angoli, quindi [i lati sono in proporzione](#/vi4/statement): se uno raddoppia, raddoppia anche l’altro.

Quando invece trascini B, l’angolo cambia e il rapporto cambia con lui. Dipende dall’angolo, e soltanto da quello.

## section statement
title: Tre rapporti

In un triangolo rettangolo i rapporti fra i lati dipendono solo dall’angolo α. Tre di loro hanno un nome:

- il **seno**: sin α = BC : AB
- il **coseno**: cos α = AC : AB
- la **tangente**: tan α = BC : AC

### explain
Per non confondersi, mettiti in A e guarda il triangolo. BC è il lato **di fronte**. AC è il lato **vicino**. AB è il lato più lungo, sta di fronte all’angolo retto e si chiama **ipotenusa**. Gli altri due si chiamano **cateti**.

Il seno usa il lato di fronte, il coseno quello vicino, tutti e due divisi per l’ipotenusa. La tangente lascia fuori l’ipotenusa.

Se ti sposti in B, i ruoli dei cateti si scambiano: il lato di fronte diventa quello vicino. Per questo il seno di un angolo è [il coseno dell’altro](#/unit-circle/diagonal).

## question three-four-five

Un triangolo rettangolo ha i cateti di 3 e 4 metri, e l’ipotenusa di 5. Quanto vale il seno dell’angolo di fronte al lato di 3 metri?

### answer
0,6: è 3 diviso 5. Il coseno è 4 diviso 5, cioè 0,8, e la tangente è 3 diviso 4, cioè 0,75.

Un triangolo di 30, 40 e 50 centimetri darebbe gli stessi tre numeri.

## section why-ratios
title: Perché proprio un rapporto

Un lato, da solo, non dice niente sull’angolo: BC può essere lungo perché α è grande, oppure perché è grande tutto il triangolo. Dividendo per AB la grandezza sparisce, e resta soltanto l’angolo.

### explain
**Come si legge.** sin α = 0,5 vuol dire che BC è lungo metà di AB: mezzo metro per ogni metro. cos α dice la stessa cosa di AC. tan α dice quanto sali, lungo BC, per ogni metro che fai in piano, lungo AC.

**A che cosa servono.** A passare dagli angoli alle lunghezze. Se conosci α e un lato solo, trovi gli altri due senza misurarli:

- conosci AB: BC = AB × sin α, e AC = AB × cos α
- conosci AC: BC = AC × tan α, e AB = AC : cos α

È quello che si fa quando un lato non si può raggiungere, come l’altezza di un campanile. Funziona anche al contrario: da due lati ricavi il rapporto, e dal rapporto l’angolo.

**Perché tre.** Ogni rapporto lascia fuori un lato, e si sceglie quello che lascia fuori il lato che non interessa. Con tre lati se ne possono scrivere altri tre, ma sono questi capovolti, come AB : BC.

## question half-of-six

Una rampa è lunga 6 metri. Il seno dell’angolo che fa con il terreno è 0,5. Di quanti metri sale?

### answer
3 metri: 6 × 0,5. La rampa è l’ipotenusa, la salita è il lato di fronte all’angolo.

## section same-numbers
title: Sono gli stessi del cerchio

Seno e coseno li avevamo già: erano [le coordinate di un punto che gira](#/unit-circle/definition), il coseno l’ascissa e il seno l’ordinata. Adesso li chiamiamo rapporti. Perché sono gli stessi numeri?

### explain
Le due definizioni guardano lo stesso triangolo. Il lato vicino ad α è lo spostamento **di lato**, cioè l’ascissa. Il lato di fronte è lo spostamento **in alto**, cioè l’ordinata. Sul cerchio l’ipotenusa è il raggio, e il raggio è 1.

Per questo i colori sono gli stessi nelle due lezioni: viola il seno, oro il coseno.

Resta da mostrare che ogni altro triangolo con lo stesso angolo è una copia di quello nel cerchio, ingrandita o rimpicciolita.

## step small-one
title: Il triangolo dentro il cerchio

P sta sul cerchio di raggio 1. La sua ascissa è OH, lunga cos α. La sua ordinata è HP, lunga sin α. E OP è il raggio: 1.

### explain
Adesso leggi la stessa figura come un triangolo rettangolo. HP è il lato di fronte ad α, OH è il lato vicino, OP è l’ipotenusa.

Il rapporto del seno è HP : OP. Ma OP è 1, e dividere per 1 non cambia niente: il rapporto è HP, cioè l’ordinata di P. Allo stesso modo OH : OP è OH, cioè l’ascissa.

Il raggio 1 serve proprio a questo: fa sparire la divisione. Le coordinate **sono** già i rapporti.

### acts
- P è sul cerchio, a distanza 1 da O.
- HP è il seno di α, OH è il coseno.

## step same-angles
title: Due triangoli con gli stessi angoli

Il triangolo OCB e il triangolo OHP hanno tutti e due un angolo retto, e hanno in comune l’angolo α. Per la I.32 anche il terzo angolo è uguale.

### explain
In un triangolo rettangolo basta un angolo acuto per decidere tutta la forma. L’altro è quello che manca per arrivare a 90°.

Trascina B: cambiano insieme l’angolo e il triangolo grande, ma gli angoli dei due triangoli restano uguali.

### acts
- Il triangolo piccolo, dentro il cerchio.
- Quello grande, che esce dal cerchio.
- Un angolo in comune, uno retto: anche il terzo è uguale.

## step same-ratios
title: Quindi gli stessi rapporti

Per la VI.4 i lati sono in proporzione: BC sta a OB come HP sta a OP. Ma HP : OP è sin α. Quindi BC : OB = sin α. Allo stesso modo OC : OB = cos α, e BC : OC è il seno diviso il coseno: tan α.

### explain
Il triangolo grande è quello piccolo moltiplicato per OB. Quindi si può anche leggere al contrario: BC = OB × sin α e OC = OB × cos α.

Vale anche per le coordinate. B ha ascissa OC e ordinata BC, ma non sta sul cerchio: è a distanza OB da O. Dividi le sue coordinate per quella distanza, e trovi quelle di P. **Dividere per l’ipotenusa vuol dire riportare il punto sul cerchio di raggio 1.** Ecco perché il rapporto e la coordinata sono lo stesso numero.

### more
**Cerchio o triangolo?** Il cerchio dice di più. In un triangolo rettangolo α sta fra 0° e 90°, mentre sul cerchio un punto può girare quanto vuole, e seno e coseno esistono sempre. Il triangolo è più comodo per misurare, il cerchio per tutto il resto.

## section tangent
title: Perché si chiama tangente

La retta tratteggiata tocca il cerchio in E, e in nessun altro punto. Una retta così si dice **tangente**. Il prolungamento di OP la incontra in T, ed **ET è lungo tan α**.

### explain
Il triangolo OET è uno di quelli della figura precedente: ha l’angolo α e un angolo retto. Il lato vicino, OE, è lungo 1. Quindi ET diviso OE è ET, senza bisogno di fare la divisione.

Trascina T verso l’alto. L’angolo cresce sempre meno, mentre ET continua a crescere. Seno e coseno non superano mai 1, la tangente non ha un massimo. A 90° non esiste: OP è parallela alla retta, e non la incontra.

### more
Il nome *tangente* lo usa per primo Thomas Fincke, nel 1583. Per questo e per gli altri dati storici della lezione abbiamo una sola fonte.

## question when-one

Per quale angolo, in gradi, la tangente vale esattamente 1?

### answer
45°. Se ET è lungo 1, il triangolo OET ha due lati uguali e un angolo retto. Gli altri due angoli sono uguali, e fanno 45° ciascuno.

È la salita in cui sali di un metro per ogni metro in avanti.

## section other-spaces
title: Dove il rapporto cambia

Qui l’angolo in A è sempre di 45°, e l’angolo in C è retto. B scorre sul lato obliquo. Confronta BC : AB nei tre spazi.

### explain
Nel piano il rapporto è fermo a 0,71, che è il seno di 45°. Nel piano iperbolico cresce insieme al triangolo, e si avvicina a 1. Sulla sfera parti da un triangolo piccolo e prova a ingrandirlo.

La ragione è quella che hai già visto: negli altri spazi [non esistono figure simili](#/vi4/elsewhere). Se cambi la grandezza, cambia la forma. «Seno di un angolo» come rapporto fra due lati è un’idea del piano di Euclide.

### more
**Che cosa resta.** Una regola c’è anche negli altri due spazi, ma non usa i lati così come sono. Sulla sfera un lato è un arco, si misura in gradi, e quindi ha un seno: sin BC = sin AB × sin 45°. Nel piano iperbolico serve una funzione diversa, il *seno iperbolico*: sinh BC = sinh AB × sin 45°. Per i triangoli piccoli tutte e due si confondono con quella del piano.

## question on-the-globe
larger: Cresce
same: Resta fermo
smaller: Diminuisce

E sulla sfera? Quando il triangolo cresce, il rapporto BC : AB…

### answer
Diminuisce. I due lati che partono da A sulla sfera prima si allontanano, poi smettono di farlo, e in fondo tornano a incontrarsi. BC quindi resta indietro rispetto ad AB.

Con un triangolo piccolo la differenza non si vede. Per questo in un cortile la trigonometria del piano funziona benissimo, anche se la Terra è rotonda.

## scene plane
title: Piano

Il rapporto è 0,71 per ogni grandezza.

## scene sphere
title: Sfera

I lati sono archi di cerchi massimi, e le lunghezze si misurano in gradi.

## scene disk
title: Disco

È una mappa del piano iperbolico. Porta B verso il bordo: il rapporto si avvicina a 1.

## section shadows
title: Prima degli angoli, le ombre

*Storia documentata.* La tangente non è nata insieme al seno. Il seno viene dalle corde di un cerchio, la tangente viene dalle **ombre**.

### explain
Le prime tabelle conosciute sono opera di matematici arabi, intorno all’860. Dicevano quanto è lunga l’ombra di un bastone, per ogni altezza del sole. All’inizio non erano nemmeno pensate come proprietà di un angolo.

È lo stesso problema dell’albero e del bastone. Una tabella delle ombre è un bastone misurato una volta per tutte: non serve più piantarlo, basta leggere il numero.

Oggi la tabella è dentro la calcolatrice, sul tasto **tan**.

## section bell-tower
title: Il campanile

Torniamo ai 20 metri e ai 40°. Il lato vicino all’angolo è la distanza, quello di fronte è l’altezza che cerchi. L’ipotenusa non interessa: è un lavoro per la tangente.

### explain
Attenzione a una cosa: l’angolo parte dai tuoi occhi, non da terra. Il triangolo comincia a quell’altezza.

## question height

La calcolatrice dice tan 40° = 0,84. I tuoi occhi sono a 1,6 metri da terra. Quanti metri è alto il campanile?

### answer
18,4 metri. Dagli occhi in su sono 20 × 0,84 = 16,8 metri. Poi si aggiungono gli 1,6 metri sotto gli occhi.

Un solo triangolo, un lato e un angolo. Al posto del bastone c’è un numero, uguale per tutti gli angoli di 40° del mondo.
