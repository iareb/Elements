<!--
Testo italiano della lezione su seno, coseno e tangente nel triangolo rettangolo. Ogni blocco comincia con
"## <tipo> <id>", come in lesson.yaml.
-->

# Dall’angolo all’altezza

## entry triangle-ratios
title: Seno, coseno e tangente in un triangolo
search: seno; coseno; tangente; triangolo rettangolo; cateto; ipotenusa; trigonometria; rapporto

Per un angolo acuto di un triangolo rettangolo, il seno è il cateto opposto diviso l’ipotenusa, il coseno è il cateto adiacente diviso l’ipotenusa e la tangente è il cateto opposto diviso quello adiacente.

## entry tangent
title: Tangente di un angolo
search: tangente; tan; tg; pendenza; seno diviso coseno

La tangente è il seno diviso il coseno, se il coseno è diverso da zero. Per un angolo acuto di salita dice quanto sali per ogni metro in orizzontale. Con una salita di 2 m su una distanza orizzontale di 5 m, vale 2 : 5 = 0,4.

## given right-angles
title: gli angoli in H e in C sono retti

HP e CB sono dritti in piedi sull’asse orizzontale.

## given circle-of-one
title: il cerchio ha raggio 1

Il coseno e il seno di α sono le due coordinate del punto P, sul cerchio di raggio 1.

## section situation
title: Situazione

Sei a 20 metri dalla base di un campanile, su terreno piano. Per guardare la cima alzi lo sguardo di 40° rispetto all’orizzontale che passa per i tuoi occhi.

### explain
Con [due ombre](#/vi4/shadow) servivano due triangoli: quello dell’albero e quello del bastone. Qui il triangolo è uno solo, e di lati ne conosci uno.

Immagina due campanili visti con lo stesso angolo. Quale dato distingue quello più vicino e basso da quello più lontano e alto?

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
Resta lo stesso. I triangoli condividono l’angolo in A e sono retti in C ed E. La [I.32](#/i32/statement) dà il terzo angolo uguale e la [VI.4](#/vi4/statement) lo stesso fattore positivo k per i lati corrispondenti. Quindi DE : AD = (k × BC) : (k × AB) = BC : AB. Prova anche k = 0,5 e k = 1.

Quando invece trascini B, l’angolo cambia e il rapporto cambia con lui. Dipende dall’angolo, e soltanto da quello.

## section statement
title: Tre rapporti

Scegli l’angolo acuto α in A del triangolo rettangolo ABC. I rapporti fra i lati dipendono solo dall’angolo scelto.

- il **seno**: sin α = BC : AB
- il **coseno**: cos α = AC : AB
- la **tangente**: tan α = BC : AC

### explain
Da A, BC è il **cateto opposto** e AC è il **cateto adiacente**. Anche AB tocca A, ma è l’**ipotenusa**, il lato di fronte all’angolo retto.

Il seno usa il lato di fronte, il coseno quello vicino, tutti e due divisi per l’ipotenusa. La tangente lascia fuori l’ipotenusa.

Se ti sposti in B, i ruoli dei cateti si scambiano: il lato di fronte diventa quello vicino. Per questo il seno di un angolo è [il coseno dell’altro](#/unit-circle/diagonal).

## question three-four-five

Usa un triangolo distinto dalla figura, con cateti di 3 e 4 metri e ipotenusa di 5. Quale lato va al denominatore? Quanto vale il seno dell’angolo di fronte al lato di 3 metri?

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

- conosci BC: AB = BC : sin α e AC = BC : tan α

Con 6 m di percorso in piano, usa la tangente per risalire al dislivello. I 6 m della rampa qui sotto misurano invece il percorso inclinato. Puoi anche risalire a un angolo acuto dal rapporto: quando i due cateti sono uguali, la tangente vale 1 e l’angolo è di 45°.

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

Porta A in O, con il cateto adiacente sull’asse orizzontale positivo. Sul raggio OB segna P con OP = 1. Nel primo quadrante, OH e HP sono le coordinate positive di P.

### explain
Adesso leggi la stessa figura come un triangolo rettangolo. HP è il lato di fronte ad α, OH è il lato vicino, OP è l’ipotenusa.

Il rapporto del seno è HP : OP. Ma OP è 1, e dividere per 1 non cambia niente: il rapporto è HP, cioè l’ordinata di P. Allo stesso modo OH : OP è OH, cioè l’ascissa.

Il raggio 1 serve proprio a questo: fa sparire la divisione. Le coordinate **sono** già i rapporti.

### acts
- P è sul cerchio, a distanza 1 da O.
- HP è il seno di α, OH è il coseno.

## step same-angles
title: Due triangoli con gli stessi angoli

Abbina O a O, C a H e B a P. L’angolo in O è comune e quelli in C e H sono retti. Per I.32 anche gli angoli in B e P sono uguali.

### explain
In un triangolo rettangolo basta un angolo acuto per decidere tutta la forma. L’altro è quello che manca per arrivare a 90°.

Trascina B. Se OB < 1, P sta oltre B. Se OB = 1, i triangoli coincidono. In ogni posizione valgono gli stessi abbinamenti.

### acts
- Il triangolo piccolo, dentro il cerchio.
- Il triangolo OCB, con l’ipotenusa OB.
- Un angolo in comune, uno retto: anche il terzo è uguale.

## step same-ratios
title: Quindi gli stessi rapporti

Per VI.4 il fattore da OHP a OCB è OB : OP. Si semplifica in BC : OB = HP : OP = sin α e in OC : OB = OH : OP = cos α. Dividi i due rapporti per ottenere tan α = sin α : cos α, con cos α > 0.

### explain
OP vale 1, quindi il fattore è OB. Tornando alla figura di partenza, OB corrisponde all’ipotenusa AB e OC al cateto adiacente AC.

Vale anche per le coordinate. B ha ascissa OC e ordinata BC, ma non sta sul cerchio: è a distanza OB da O. Dividi le sue coordinate per quella distanza, e trovi quelle di P. **Dividere per l’ipotenusa vuol dire riportare il punto sul cerchio di raggio 1.** Ecco perché il rapporto e la coordinata sono lo stesso numero.

### more
**Cerchio o triangolo?** Il cerchio dice di più. In un triangolo rettangolo α sta fra 0° e 90°, mentre sul cerchio un punto può girare quanto vuole, e seno e coseno esistono sempre. Il triangolo è più comodo per misurare, il cerchio per tutto il resto.

## section tangent
title: Perché si chiama tangente

La retta tratteggiata è perpendicolare a OE. Per ogni suo punto X diverso da E, Pitagora dà OX² = 1 + EX² > 1. Solo E è sul cerchio, quindi la retta è **tangente**. Il prolungamento di OP la incontra in T.

### explain
Il triangolo OET è uno di quelli della figura precedente: ha l’angolo α e un angolo retto. Il lato vicino, OE, è lungo 1. Quindi ET diviso OE è ET, senza bisogno di fare la divisione.

Trascina T verso l’alto. La guida arriva fino a ET = 3. Sulla retta puoi scegliere T più in alto di qualunque limite proposto: perciò la tangente degli angoli acuti non ha un massimo. A 90° la semiretta è parallela alla tangente e cos 90° = 0.

## question when-one

Per quale angolo, in gradi, la tangente vale esattamente 1?

### answer
45°. Se ET è lungo 1, ET = OE. Per I.5 i due angoli acuti sono uguali e per I.32 la loro somma è 90°.

È la salita in cui sali di un metro per ogni metro in avanti.

## section other-spaces
title: Dove il rapporto cambia

Qui l’angolo in A è sempre di 45°, e l’angolo in C è retto. B scorre sul lato obliquo. Confronta BC : AB nei tre spazi.

### explain
Nel piano il rapporto è √2/2, che la figura mostra come 0,71. Nel disco cresce lungo la guida. Sulla sfera parti da un triangolo piccolo e confronta i due estremi della guida.

Sulla sfera e nel piano iperbolico due triangoli con gli stessi tre angoli sono [congruenti](#/vi4/elsewhere). Cambiare scala conservando tutti e tre gli angoli è possibile nel piano euclideo.

### more
**Che cosa resta.** Sulla sfera le lunghezze sono angoli al centro e sin BC = sin AB × sin 45°. Nel disco di curvatura −1 si usano le lunghezze del piano iperbolico e vale sinh BC = sinh AB × sin 45°, dove sinh è il *seno iperbolico*. Per lati piccoli le tre regole danno risultati vicini, secondo la precisione della misura.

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

Per ogni grandezza il rapporto è √2/2 ≈ 0,71.

## scene sphere
title: Sfera

I lati sono archi di cerchi massimi, e le lunghezze si misurano in gradi.

## scene disk
title: Disco

È una mappa del piano iperbolico di curvatura −1. Porta B all’estremo della guida più vicino al bordo e confronta il rapporto con quello iniziale.

## section shadows
title: Un bastone e la sua ombra

Pianta un bastone verticale alto 1 m su terreno piano. Misura l’ombra orizzontale. L’angolo di elevazione del Sole è quello fra l’orizzontale e il raggio che passa per la cima del bastone.

### explain
Se l’ombra misura 2 m, la tangente dell’elevazione è 1 : 2 = 0,5. Una tabella che dà 2 m di ombra per un bastone di 1 m fornisce il rapporto inverso. Se misuri l’angolo del raggio con la verticale, invece, la tangente vale proprio 2 : 1.

## section bell-tower
title: Il campanile

Torniamo ai 20 metri e ai 40°. Il lato vicino all’angolo è la distanza, quello di fronte è l’altezza che cerchi. L’ipotenusa non interessa: è un lavoro per la tangente.

### explain
Attenzione a una cosa: l’angolo parte dai tuoi occhi, non da terra. Il triangolo comincia a quell’altezza.

## question height

La calcolatrice in gradi dà tan 40° ≈ 0,84. I tuoi occhi sono a 1,6 metri da terra. Quanto è alto il campanile, al decimo di metro?

### answer
18,4 metri. Alla salita di circa 20 × 0,84 = 16,8 m aggiungi 1,6 m. Usando tutte le cifre della calcolatrice ottieni circa 18,382 m, che arrotonda allo stesso decimo.

Un solo triangolo, un lato e un angolo. Al posto del bastone c’è un numero, uguale per tutti gli angoli di 40° del mondo.
