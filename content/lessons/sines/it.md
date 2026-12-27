<!--
Testo italiano della lezione sul teorema dei seni. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
-->

# Un triangolo e il suo cerchio

## entry circumscribed-circle
title: Cerchio circoscritto
search: IV.5; circonferenza circoscritta; circoscritto; tre punti; circocentro; asse di un segmento

Per i tre vertici di un triangolo passa un cerchio. Il centro è alla stessa distanza dai tre vertici.

## entry angle-at-the-centre
title: Angolo al centro, angolo sul cerchio
search: III.20; angolo al centro; angolo alla circonferenza; arco; doppio

Se un arco è visto dal centro e da un punto del cerchio, l’angolo al centro è il doppio dell’altro.

## entry same-arc
title: Angoli sullo stesso arco
search: III.21; angoli alla circonferenza; stesso arco; stessa corda; segmento circolare

Tutti i punti di uno stesso arco vedono una corda sotto lo stesso angolo.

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
Con un pezzo di bordo puoi segnare tre punti, e fare un triangolo. Quel triangolo sa già quanto era grande il piatto: per tre punti passa un cerchio solo.

Dobbiamo solo imparare a chiederglielo.

## section three-corners
title: Un cerchio per tre vertici

Il centro O deve essere lontano uguale da B e da C: sta quindi sulla retta che taglia a metà BC ad angolo retto. Per la stessa ragione sta sulla retta che taglia a metà AB. O è il punto in cui le due rette si incontrano.

### explain
È la proposizione IV.5 di Euclide. Il cerchio si dice **circoscritto** al triangolo.

Trascina i vertici: ogni triangolo ha il suo cerchio. O di solito non sta in mezzo al triangolo, e a volte ne esce.

### more
Che le due rette si incontrino sempre [dipende dal quinto postulato](#/fifth-postulate/three-points). Nel piano iperbolico ci sono triangoli senza un cerchio per i tre vertici.

## question outside
acute: Quando gli angoli sono tutti acuti
right: Quando un angolo è retto
obtuse: Quando un angolo è ottuso

Quando il centro O sta fuori dal triangolo?

### answer
Quando un angolo è ottuso. Se sono tutti acuti O sta dentro, se uno è retto O sta proprio su un lato: quel lato è un diametro, come [nel semicerchio](#/iii31/statement).

## section running
title: Lo stesso angolo, tutto lungo l’arco

La corda BC sta ferma. Trascina A lungo il cerchio, dalla parte di sopra, e guarda l’angolo in A.

### explain
Quando BC è un diametro sai già che cosa succede: l’angolo è [sempre retto](#/iii31/running-point). Qui BC è una corda qualunque.

Per ora resta dalla stessa parte di BC. Che cosa succede dall’altra lo vediamo fra poco.

## question along-the-arc
narrower: Si stringe vicino a B e a C
same: Resta sempre lo stesso
wider: Si allarga vicino a B e a C

Come cambia l’angolo in A, quando A corre lungo l’arco?

### answer
Resta sempre lo stesso. È la III.21: tutti i punti dell’arco vedono la corda BC sotto lo stesso angolo. Da qui nasce anche il teorema sui [sei punti di Pascal](#/pascal).

## section centre
title: Il doppio, visto dal centro

Perché l’angolo non cambia? Perché è sempre la metà di un altro angolo, che sta fermo: quello che ha il vertice nel centro.

### explain
Gli ingredienti sono quelli dell’angolo [nel semicerchio](#/iii31/why): i raggi, e i triangoli con due lati uguali.

Tieni A nella parte alta, in modo che il centro O stia dentro il triangolo ABC.

## step two-isosceles
title: Tre raggi, due triangoli

OA, OB e OC sono raggi, quindi sono uguali. Il triangolo OAB e il triangolo OAC hanno due lati uguali. Per la I.5 hanno due angoli uguali: due α nel primo, due β nel secondo.

### explain
Il raggio OA divide l’angolo in A in due pezzi, α e β. Ognuno dei due si ritrova in fondo al suo triangolo, in B e in C.

### acts
- L’angolo in A, che vede la corda BC.
- Tre raggi: due triangoli con due lati uguali.

## step outside-angles
title: Due angoli esterni

Prolunga AO fino a F. L’angolo BOF è esterno al triangolo OAB: per la I.32 è uguale alla somma dei due interni lontani, cioè 2α. Allo stesso modo COF è 2β.

### explain
I due interni lontani sono quello in A e quello in B, che sono uguali. Per questo viene un doppio.

## step double
title: Il doppio

L’angolo BOC è 2α + 2β. L’angolo BAC è α + β. Quindi **l’angolo al centro è il doppio**. È la III.20.

L’angolo al centro dipende solo da B e da C. Se A si muove lungo l’arco non cambia, e non cambia nemmeno la sua metà.

### explain
E se O non sta dentro il triangolo? Allora un pezzo si toglie, invece di aggiungersi: BOC è la differenza fra i due doppi, e BAC la differenza fra α e β. Il risultato è lo stesso, e Euclide tratta anche questo caso.

## section other-side
title: Dall’altra parte della corda

Porta A sotto, sull’arco più corto. D resta sopra. I due angoli in A e in D vedono la stessa corda, ma dalle due parti opposte.

### explain
Dall’alto l’angolo è metà del giro che va da B a C passando sotto. Dal basso è metà di quello che passa sopra. I due giri insieme fanno 360°, quindi le due metà fanno **180°**. È la III.22.

Due angoli che insieme fanno 180° hanno [lo stesso seno](#/unit-circle/mirrors). Fra poco servirà.

## question below

Da un punto dell’arco lungo, la corda si vede sotto un angolo di 60°. Sotto quanti gradi si vede da un punto dell’arco corto?

### answer
120°, quello che manca a 180°. Il seno è lo stesso: sin 60° = sin 120°.

## section statement
title: Il triangolo dice il diametro

In ogni triangolo, un lato diviso il seno dell’angolo di fronte dà sempre **lo stesso numero**:

**BC : sin α = CA : sin β = AB : sin γ**

E quel numero è il **diametro** del cerchio circoscritto. È il teorema dei seni.

### explain
Trascina i vertici. I tre rapporti cambiano, ma restano uguali fra loro.

Il lato più lungo sta di fronte all’angolo più grande, e questo [si sapeva](#/i16). Il teorema aggiunge di quanto. Attenzione però: i lati sono in proporzione con i **seni**, non con gli angoli. Un angolo doppio non dà un lato doppio.

## section proof
title: Perché proprio il diametro

L’angolo in A si può spostare lungo l’arco senza che cambi. Allora conviene portarlo dove il conto è facile.

### explain
Il posto giusto è D, il punto opposto a B. Da lì parte un diametro, e con un diametro compare un angolo retto.

Trascina A dove vuoi: D non si muove.

## step draw-diameter
title: Un diametro

Traccia il diametro che parte da B, e chiama D l’altro estremo. Per la III.31 l’angolo BCD è retto.

### explain
Il triangolo BCD ha un lato in comune con ABC, il lato BC. In più ha un angolo retto, che ABC di solito non ha.

### acts
- Il triangolo ABC, nel suo cerchio.
- Il diametro BD: il triangolo BCD ha un angolo retto.

## step same-angle
title: Lo stesso angolo

L’angolo in D vede la corda BC, come l’angolo in A. Se A e D stanno dalla stessa parte, per la III.21 i due angoli sono uguali. Se stanno da parti opposte, per la III.22 fanno insieme 180°.

In tutti e due i casi hanno **lo stesso seno**: sin α.

### explain
Qui si vede perché nel teorema c’è il seno e non l’angolo. Il seno non distingue i due casi, e così basta una regola per tutti i triangoli, anche per quelli con un angolo ottuso.

## step read-the-ratio
title: Il rapporto si legge

Il triangolo BCD è rettangolo in C. Il lato di fronte a D è BC, l’ipotenusa è BD. Quindi [il seno](#/right-triangle/statement) dell’angolo in D è BC : BD.

Quel seno è sin α. Allora BC : sin α = BD, cioè il diametro.

### explain
Abbiamo scelto il lato BC, ma il cerchio è uno solo. Rifacendo tutto con CA o con AB si trova ancora il suo diametro. Per questo i tre rapporti sono uguali fra loro.

## section back-to-chords
title: Il seno torna a casa

Questo è il cerchio di raggio 1. P ha girato di α verso l’alto, R di altrettanto verso il basso. La corda PR è lunga **due volte il seno** di α.

### explain
La metà di sopra, HP, è il seno di α: è così che l’abbiamo definito. La metà di sotto è uguale.

Ora guarda la corda da A, dalla parte opposta del cerchio. Dal centro l’angolo fra P e R è 2α, quindi da A è la metà: α. Il teorema dice che PR diviso sin α è il diametro, che qui è 2. Torna.

### more
*Storia documentata.* Prima del seno si usavano le corde. Tolomeo, nel II secolo, scrive [una tabella](#/angle-sum/ptolemy) che dà la corda per ogni angolo, e conosce già questo teorema, detto con le corde. «Seno» in origine è proprio [una mezza corda](#/unit-circle/words). Per la parte su Tolomeo abbiamo una sola fonte.

## section other-spaces
title: Seni di lati

Sulla sfera e nel piano iperbolico i tre rapporti fra lato e seno non sono più uguali. Ma basta un ritocco, e l’uguaglianza torna.

### explain
Sulla sfera un lato è un arco: si misura in gradi, quindi anche lui ha un seno. Al posto del lato si mette **il seno del lato**.

Nel piano iperbolico si mette il **seno iperbolico** del lato, che si scrive sinh.

Con [Pitagora](#/cosines/three-spaces) era successa la stessa cosa: un teorema che sembra perso, e che invece ha tre forme, una per ogni spazio.

### more
Quando il triangolo è piccolo, il seno di un lato è quasi proporzionale al lato, e lo stesso vale per il seno iperbolico. Allora le tre forme si confondono.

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

Il seno di 30° è 0,5, quello di 45° è circa 0,71. Quanti metri ci sono da A all’albero?

### answer
142 metri. AB diviso il seno di 30° è 100 : 0,5 = 200. È il diametro del cerchio per i tre punti. La distanza AC sta di fronte all’angolo in B, di 45°: è 200 × 0,71 = 142.

## section plate
title: Il piatto

Sul bordo del pezzo segna due punti, B e C, e un terzo punto A fra loro. Con il righello misuri BC, con il goniometro l’angolo in A.

### explain
Non importa dove metti A, purché stia sul bordo: l’angolo è sempre quello.

## question how-wide

BC è lungo 12 centimetri, e l’angolo in A è di 150°. Il seno di 150° è 0,5. Quanti centimetri era largo il piatto?

### answer
24. Un lato diviso il seno dell’angolo di fronte dà il diametro: 12 : 0,5 = 24.

L’angolo è ottuso perché A sta sull’arco corto, quello che è rimasto. Il piatto non c’è più, ma tre punti del bordo bastano a dire quanto era grande.
