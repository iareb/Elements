<!--
Testo italiano della lezione sul teorema dei seni. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
-->

# Un triangolo e il suo cerchio

## entry circumscribed-circle
title: Cerchio circoscritto
search: IV.5; circonferenza circoscritta; circoscritto; tre punti; circocentro; asse di un segmento

Per tre punti distinti e non allineati passa un solo cerchio. Il centro è l’intersezione degli assi di due lati del triangolo.

## entry angle-at-the-centre
title: Angolo al centro, angolo sul cerchio
search: III.20; angolo al centro; angolo alla circonferenza; arco; doppio

Dati due estremi distinti e un terzo punto A della circonferenza, considera l’arco fra gli estremi che esclude A. L’angolo al centro che percorre quell’arco è il doppio dell’angolo in A.

## entry same-arc
title: Angoli sullo stesso arco
search: III.21; angoli alla circonferenza; stesso arco; stessa corda; segmento circolare

Una corda con estremi distinti divide la circonferenza in due archi. Da qualunque punto interno a uno stesso arco, la corda si vede sotto lo stesso angolo.

## entry law-of-sines
title: Teorema dei seni
search: teorema dei seni; legge dei seni; diametro; cerchio circoscritto; trigonometria; triangolo qualunque

In ogni triangolo un lato diviso il seno dell’angolo di fronte dà sempre lo stesso numero: il diametro del cerchio che passa per i tre vertici.

## given on-the-circle
title: A, B e C stanno sul cerchio di centro O

I tre punti hanno la stessa distanza da O. F è il punto del cerchio opposto ad A.

## given inscribed-triangle
title: un triangolo e il cerchio per i suoi vertici

ABC è un triangolo qualunque, O è il centro del cerchio che passa per i tre vertici, α è l’angolo in A.

## section situation
title: Situazione

In uno scavo trovi un pezzo di un piatto rotondo. C’è solo un tratto del bordo, e il centro non è rimasto. Quanto era largo il piatto intero?

### explain
Segna tre punti distinti sul bordo e congiungili. Se non sono allineati, formano un triangolo. Dove metteresti il centro perché abbia la stessa distanza da tutte e tre le punte?

## section three-corners
title: Un cerchio per tre vertici

Segna i punti medi M di BC e N di AB. Per ciascuno traccia la retta perpendicolare al lato, il suo **asse**. Le due rette si incontrano in O, il **circocentro**.

### explain
Per un punto X sull’asse di BC, i triangoli XMB e XMC sono congruenti per I.4: XM è comune, MB = MC e gli angoli in M sono retti. Anche M stesso è equidistante. Viceversa, se XB = XC e X ≠ M, I.8 rende uguali i due angoli adiacenti in M: sono retti. Se X è allineato con B e C, può essere equidistante solo in M.

Lo stesso vale per AB. O appartiene a entrambi gli assi, quindi OA = OB = OC. Ogni altro possibile centro dovrebbe appartenere alle stesse due rette, che hanno una sola intersezione. È la IV.5. Trascina un vertice e osserva dove cade O.

### more
Gli assi sono perpendicolari a due lati con direzioni distinte. Nel piano euclideo hanno direzioni distinte e si incontrano. Il passaggio usa la teoria delle parallele. Nel [piano iperbolico](#/fifth-postulate/three-points) ci sono triangoli senza un cerchio per i tre vertici.

## question outside
acute: Quando gli angoli sono tutti acuti
right: Quando un angolo è retto
obtuse: Quando un angolo è ottuso

Quando il centro O sta fuori dal triangolo?

### answer
Quando un angolo è ottuso. Per ogni lato, guarda dal vertice opposto l’arco che quel vertice esclude. Per III.20, se l’angolo è acuto quell’arco è minore di un semicerchio e O sta dalla parte del vertice. Se è ottuso l’arco supera il semicerchio e O sta dall’altra parte. Nel caso retto il lato è un diametro e O ne è il punto medio, come [nel semicerchio](#/iii31/statement).

## section running
title: Lo stesso angolo, tutto lungo l’arco

Tieni fissa la corda BC. Muovi A lungo il suo arco senza raggiungere B o C. L’angolo in A intercetta l’altro arco BC, quello evidenziato.

### explain
Quando BC è un diametro sai già che cosa succede: l’angolo è [sempre retto](#/iii31/running-point). Qui BC è una corda qualunque.

Per ora resta dalla stessa parte di BC. Che cosa succede dall’altra lo vediamo fra poco.

## question along-the-arc
narrower: Si stringe vicino a B e a C
same: Resta sempre lo stesso
wider: Si allarga vicino a B e a C

Come cambia l’angolo in A, quando A corre lungo l’arco?

### answer
Resta lo stesso. Per III.21, dall’interno di uno stesso arco vedi la corda BC sempre sotto lo stesso angolo. La prova passa dal centro O.

## section centre
title: Il doppio, visto dal centro

Perché l’angolo non cambia lungo uno stesso arco? Confrontalo con il giro al centro che percorre l’arco intercettato, quello che esclude A.

### explain
Gli ingredienti sono quelli dell’angolo [nel semicerchio](#/iii31/why): i raggi, e i triangoli con due lati uguali.

Segui lo stesso arco anche quando supera un semicerchio. Spostando A sull’altro arco, cambia il giro da leggere al centro.

## step two-isosceles
title: Tre raggi, due triangoli

OA, OB e OC sono raggi uguali. Quando OAB e OAC sono triangoli, I.5 dà due angoli uguali in ciascuno: due δ nel primo e due ε nel secondo.

### explain
δ e ε misurano gli angoli fra AO e le due semirette in A. Se AO cade fuori dall’angolo BAC, i due angoli si sottraggono. Quando AO coincide con AB o AC, usa solo il triangolo rimasto.

### acts
- L’angolo in A, che vede la corda BC.
- Tre raggi: due triangoli con due lati uguali.

## step outside-angles
title: Due angoli esterni

Prolunga AO fino a F. Per I.32, gli angoli esterni BOF e COF valgono 2δ e 2ε. Se F coincide con B o C, resta un solo angolo esterno.

### explain
I due interni lontani sono quello in A e quello in B, che sono uguali. Per questo viene un doppio.

## step double
title: Il doppio

Segui l’arco BC che esclude A. Il giro al centro è il doppio di BAC (III.20). Quando AO è dentro BAC, somma gli angoli esterni. Quando AO è fuori, sottrai il minore dal maggiore.

### explain
All’interno, BAC = δ + ε. I due giri BOF e FOC percorrendo l’arco danno 2δ + 2ε, anche quando il totale supera 180°. All’esterno, BAC è la differenza fra δ ed ε. F sta fuori dall’arco intercettato e si sottrae il minore dei due angoli esterni. Se F è un estremo, basta il doppio del solo angolo rimasto. Se BC è un diametro, confronta i 180° al centro con i 90° in A (III.31). A parità di arco intercettato il giro al centro è fisso, quindi anche la sua metà (III.21).

## section other-side
title: Dall’altra parte della corda

A è sull’arco corto e D su quello lungo. Individua quale arco intercetta ciascun angolo. Puoi muovere A lungo il suo arco.

### explain
L’angolo in D è metà del giro lungo l’arco che contiene A. L’angolo in A è metà del giro lungo l’arco che contiene D. I due giri sommano 360°, quindi le due metà sommano **180°** (III.22). Sullo stesso arco gli angoli erano invece uguali.

Due angoli che insieme fanno 180° hanno [lo stesso seno](#/unit-circle/mirrors). Fra poco servirà.

## question below

Da un punto dell’arco lungo, la corda si vede sotto un angolo di 60°. Sotto quanti gradi si vede da un punto dell’arco corto?

### answer
120°, quello che manca a 180°. Il seno è lo stesso: sin 60° = sin 120°.

## section statement
title: Il triangolo dice il diametro

In ogni triangolo, con α in A, β in B e γ in C, un lato diviso per il seno dell’angolo opposto dà sempre la stessa **lunghezza**.

**BC : sin α = CA : sin β = AB : sin γ**

E quel numero è il **diametro** del cerchio circoscritto. È il teorema dei seni.

### explain
Trascina i vertici. Se cambia il cerchio, può cambiare il valore comune. Se muovi un punto sullo stesso cerchio, il diametro resta fisso. Un angolo doppio in generale non dà un lato doppio: la proporzione usa i seni.

## section proof
title: Perché proprio il diametro

L’angolo in A si può spostare lungo l’arco senza che cambi. Allora conviene portarlo dove il conto è facile.

### explain
Il posto giusto è D, il punto opposto a B. Da lì parte un diametro, e con un diametro compare un angolo retto.

Trascina A dove vuoi: D non si muove.

## step draw-diameter
title: Un diametro

Traccia il diametro BD. Se C è distinto da D, BCD è retto per III.31. Se C coincide con D, BC è il diametro e BAC è retto per la stessa proposizione.

### explain
Se C coincide con D, il triangolo ausiliario si riduce al diametro. Il rapporto cercato è già BC : sin 90° = BC.

### acts
- Il triangolo ABC, nel suo cerchio.
- Il diametro BD. Se C è distinto da D, segna l’angolo retto in C.

## step same-angle
title: Lo stesso angolo

Se C coincide con D, usa solo l’angolo retto in A. Se A coincide con D, è lo stesso angolo. Altrimenti A e D vedono BC sotto angoli uguali (III.21) o supplementari (III.22), dunque con lo stesso seno.

### explain
Qui si vede perché nel teorema c’è il seno e non l’angolo. Il seno non distingue i due casi, e così basta una regola per tutti i triangoli, anche per quelli con un angolo ottuso.

## step read-the-ratio
title: Il rapporto si legge

Quando C è distinto da D, in BCD il cateto opposto a D è BC e l’ipotenusa è BD. Dunque sin α = BC : BD. Dividi per il seno positivo dell’angolo interno. Se C coincide con D, usa BC : sin 90° = BC. In entrambi i casi ottieni il diametro.

### explain
Abbiamo scelto il lato BC, ma il cerchio è uno solo. Rifacendo tutto con CA o con AB si trova ancora il suo diametro. Per questo i tre rapporti sono uguali fra loro.

## section back-to-chords
title: Il seno torna a casa

Nel cerchio di raggio 1, R è il riflesso di P rispetto alla retta OE. Scegli come α l’angolo ordinario EOP, fra 0° e 180°. La corda PR misura 2 sin α.

### explain
HP è il modulo dell’ordinata di P e coincide con sin α anche quando P sta sotto l’asse. HR ha la stessa lunghezza. Da A, l’arco intercettato passa per E e può superare 180°. Il suo giro al centro è 2α, quindi per III.20 l’angolo in A è α.

Se P e R coincidono in E o in A, la corda misura zero e non c’è un angolo inscritto su due estremi distinti. Quando coincidono in A, mancano anche le due semirette. Muovi P fuori dall’asse per ripristinare l’angolo.

## section other-spaces
title: Seni di lati

Sulla sfera e nel piano iperbolico il rapporto fra il lato e il seno dell’angolo opposto in generale cambia da lato a lato. In un triangolo equilatero i rapporti restano uguali perché lati e angoli sono uguali.

### explain
Sulla sfera un lato è misurato dall’angolo al centro. Usa **il seno del lato** al numeratore e il seno dell’angolo opposto al denominatore. Nel disco di curvatura −1 usa **il seno iperbolico** della lunghezza, scritto sinh. Passa da «Scaleno» a «Equilatero». In quale caso restano uguali anche i rapporti con i lati al numeratore? Il valore comune della regola con i seni non rappresenta un diametro euclideo.

Con [Pitagora](#/cosines/three-spaces) era successa la stessa cosa: un teorema che sembra perso, e che invece ha tre forme, una per ogni spazio.

### more
Per lati piccoli il seno, con argomento in radianti, e il seno iperbolico sono approssimativamente uguali al loro argomento. Il confronto con la regola del piano dipende dalla precisione scelta.

## scene sphere
title: Sfera

I lati sono archi di cerchi massimi. I tre numeri sono uguali fra loro, comunque sposti i vertici.

## scene disk
title: Disco

È una mappa del piano iperbolico. Anche qui i tre numeri sono uguali, con il seno iperbolico dei lati.

## section across-the-river
title: Un albero oltre il fiume

Il teorema serve quando conosci un lato e due angoli. Sulla tua riva misuri AB, lungo 100 metri. Da A e da B guardi lo stesso albero C, sull’altra riva, e misuri due angoli: 105° in A e 45° in B.

### explain
Il terzo angolo non va misurato: [i tre insieme fanno 180°](#/i32), quindi in C ce ne sono 30. E 30° sta di fronte ad AB, l’unico lato che conosci.

Così, senza attraversare, sai un lato e l’angolo di fronte. È tutto quello che serve.

## question far-tree

Usa sin 30° = 1/2 e [sin 45° = √2/2](#/unit-circle/forty-five). Quanto misura AC al metro più vicino?

### answer
141 m. Il diametro è AB : sin 30° = 200 m. Poiché AC è opposto a B, AC = 200 × √2/2 = 100√2 m, circa 141,42 m. Usare 0,71 prima della moltiplicazione darebbe la stima di 142 m. AC è la distanza da A all’albero. La larghezza del fiume si misurerebbe perpendicolarmente alla riva.

## section plate
title: Il piatto

Sul bordo del pezzo segna due punti, B e C, e un terzo punto A fra loro. Con il righello misuri BC, con il goniometro l’angolo in A.

### explain
Scegli A distinto da B e C sul tratto di bordo fra loro. Su quello stesso arco l’angolo resta uguale. Se trovi un frammento sull’arco opposto, l’angolo diventa supplementare e il seno resta uguale.

## question how-wide

BC è lungo 12 centimetri, e l’angolo in A è di 150°. Il seno di 150° è 0,5. Quanti centimetri era largo il piatto?

### answer
24. Un lato diviso il seno dell’angolo di fronte dà il diametro: 12 : 0,5 = 24.

Da un punto dell’altro arco misureresti 30°. Entrambi gli angoli hanno seno 1/2 e danno lo stesso diametro di 24 cm.
