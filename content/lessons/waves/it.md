<!--
Testo italiano della lezione sulle onde. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
A sinistra il cerchio, con P che gira; a destra Q, che ha la stessa altezza di P sopra l'angolo girato.
-->

# Le onde

## entry sine-wave
title: Onda del seno
search: sinusoide; onda; grafico del seno; grafico del coseno; cosinusoide

La curva che associa a ogni giro orientato dal punto di partenza l’ordinata del punto sul cerchio di raggio 1.

## entry wave-parts
title: Periodo, ampiezza e spostamento di un’onda
search: periodo; ampiezza; fase; sfasamento; altezza di un’onda

L’ampiezza è la massima distanza dalla linea media. Su una sinusoide di ampiezza positiva il periodo è il minimo intervallo orizzontale dopo cui la curva si ripete. Lo spostamento orizzontale si misura nelle unità dell’asse, mentre la fase è un angolo.

## entry frequency
title: Frequenza
search: frequenza; hertz; cicli al secondo

Per un’onda periodica nel tempo, la frequenza è il numero di cicli per unità di tempo. Se T è il periodo in secondi, 1/T è la frequenza in hertz.

## section situation
title: Situazione

Su una ruota panoramica parti a destra, all’altezza del centro. Annota l’altezza alla partenza e dopo un quarto di giro. Se la ruota gira a velocità costante, tempi uguali corrispondono a giri uguali.

### explain
Un grafico delle misure avrebbe il tempo in orizzontale e l’altezza da terra in verticale. Per fare il modello, sottrai a ogni misura l’altezza del centro e dividi per il raggio. Da qui in poi useremo il numero di gradi girati in orizzontale e l’ordinata unitaria in verticale.

Se misuri solo una volta al minuto puoi perdere la cima. Se la ruota fa esattamente un giro al minuto, tutte le misure cadono nello stesso punto della ruota. Con il modello seguiamo anche le posizioni fra una misura e l’altra.

Due ruote partono a destra e impiegano 4 e 8 minuti per fare un giro uniforme. Dopo 90° sono entrambe in cima. Dopo un minuto la prima ha girato di 90° e la seconda di 45°, quindi le ordinate unitarie sono 1 e √2/2.

## section drawing
title: Srotolare il giro

A sinistra P gira sul cerchio di raggio 1 a partire da B. A destra la coordinata orizzontale di Q è il giro accumulato dalla partenza. Fai una previsione, poi muovi «Angolo girato».

### explain
Prova 0°, 90°, 270° e 360°. La linea PQ è orizzontale: P e Q hanno la stessa ordinata. A 270° vale −1 per entrambi, mentre i segmenti HP e FQ, segnati uguali, hanno lunghezza 1.

A 360° P è tornato in B. Sul grafico restano due campioni distinti a 0° e 360°. Qui il cursore tiene il giro dalla partenza. La [figura del solo punto](#/unit-circle/turning) legge invece la posizione.

La curva si chiama **onda del seno**, o sinusoide: sopra ogni giro α, espresso in gradi, c’è sin α.

## question what-shape
zigzag: Una linea a zig-zag, con le punte
stairs: Dei gradini
smooth: Una curva liscia, con la cima arrotondata

Segniamo l’altezza di P, un angolo dopo l’altro, per un giro intero. Che forma viene?

### answer
Una curva liscia. Vicino alla cima P va quasi solo di lato: l’altezza cambia sempre meno, si ferma un attimo e poi scende. Non c’è nessuna punta.

## section reading
title: Leggere l’onda

Tutto quello che P fa sul cerchio si legge nella curva. Quando la curva taglia la linea di mezzo, P è alla stessa altezza del centro.

### explain
Seguiamo un giro. Da 0° a 90° P sale, e arriva in cima: 1. Da 90° a 180° scende e torna all’altezza del centro. Poi va **sotto**: il seno è negativo, e la curva passa sotto la linea. A 360° è di nuovo in B.

E dopo? P ricomincia lo stesso giro, e la curva si ripete identica. Un altro giro, un’altra onda uguale.

Porta il cursore a 360° e osserva l’intervallo chiuso da 0° a 360°. La curva incontra la linea media tre volte: a 0°, 180° e 360°. Sono tre campioni e due posizioni della ruota. Per contare ogni posizione una volta, includi 0° ed escludi 360°.

Prova a immaginare altre linee orizzontali. A quota 1 c’è un solo punto, a quota 1,1 nessuno, e a quota 0,5 ce ne sono due, come nel [cerchio allo specchio](#/unit-circle/mirrors).

## question below
A quanti gradi P è nel punto più basso?

### answer
A 270°, cioè tre quarti di giro. Lì il seno vale −1.

## section steps
title: Quanto si sale in un passo

Due passi uguali di 30°: il primo da A a B, partendo da 0°; il secondo da C a D, fino alla cima.

### explain
In orizzontale i due passi sono lunghi uguale. GB, la salita del primo, vale 1/2. KD vale 1 − √3/2, circa 0,134: poco più di un quarto della prima salita.

La velocità della ruota è sempre la stessa. A cambiare è **quanto di quella velocità serve a salire**. All’inizio P va dritto in alto. Vicino alla cima va quasi solo di lato.

Sulla curva questo si vede bene: dove è ripida l’altezza cambia in fretta, dove è piatta cambia piano. Dire con precisione quanto è ripida una curva in un punto è compito dell’analisi, che verrà più avanti.

## question which-climb
first: Nei primi 30°, da 0° a 30°
second: Negli ultimi 30°, da 60° a 90°
same: Uguale: la ruota gira sempre alla stessa velocità

In quale di questi due passi l’altezza cresce di più?

### answer
Nei primi 30°. Cresce di 0,5, mentre negli ultimi 30° cresce di 1 − √3/2, circa 0,13.

## section cosine
title: L’onda del coseno

Finora abbiamo segnato l’altezza di P. Segniamo invece quanto è di lato, cioè il coseno.

### names
cosine: coseno
sine: seno

### explain
La forma è **la stessa**. Cambia solo il punto di partenza: il coseno comincia dalla cima, il seno dalla linea di mezzo.

Sposta l’onda del seno a sinistra di 90° e finisce esattamente su quella del coseno:

**cos α = sin (α + 90°)**

Ruota (x; y) di un quarto di giro in senso antiorario. Il nuovo punto è (−y; x): l’ordinata è la vecchia ascissa. Per questo la cima del seno a 90° corrisponde alla cima del coseno a 0°.

## question cosine-start
zero: Dalla linea di mezzo, come il seno
top: Dalla cima
bottom: Dal punto più basso

Da dove comincia l’onda del coseno, a 0°?

### answer
Dalla cima. A 0° il punto è tutto a destra, e il coseno vale 1.

## section parts
title: Tre modi di cambiarla

La linea tratteggiata è l’onda del seno. Parti con h = 1, T = 360° e s = 0°. Prova un cursore per volta. In orizzontale qui c’è una variabile di riferimento x, graduata in gradi.

### names
plain: seno

### explain
**Ampiezza h.** È la massima distanza dalla linea media. Con h = 0 la curva è piatta. Cambia T e s: ogni spostamento positivo ripete la linea piatta, quindi non esiste un periodo positivo minimo. Riporta h a 1 per vedere gli altri effetti.

**Periodo T.** Con h > 0 misura la distanza orizzontale fra due cime consecutive. Raddoppia T e individua di nuovo la cima e la successiva: il tratto fra loro raddoppia. Nel [grafico del giro effettivo](#/waves/drawing) servono sempre 360° per un giro. Se l’asse fosse in minuti, una ruota più veloce avrebbe un periodo più corto in minuti.

**Spostamento s.** Segui l’incrocio in salita che inizialmente è sopra x = 0. Con s positivo si sposta verso destra di s unità dell’asse. Uno spostamento di un periodo riporta la curva su se stessa.

## question longer-period
taller: Più alta
stretched: Più allungata
squeezed: Più fitta

Con ampiezza 1, se raddoppi T e lasci fermi gli altri cursori, come diventa l’onda?

### answer
Più allungata: ci mette il doppio a ricominciare. L’altezza non cambia.

## section rule
title: Una regola per tutte

Chiamiamo h l’ampiezza, T l’intervallo positivo di un ciclo e s lo spostamento orizzontale. T e s si misurano nelle stesse unità di x. Con h > 0, T è il periodo della curva. La formula è

**y = h · sin (360° · (x − s) / T)**

### explain
Leggiamola da dentro a fuori.

**x − s**: lo spostamento con segno dall’incrocio in salita scelto, in x = s. **Diviso T**: quanti giri sono, contando anche le parti di giro. **Per 360°**: quei giri, in gradi. **sin**: l’altezza a quell’angolo, con raggio 1. **Per h**: la stessa altezza, con il raggio giusto.

Controlliamo con un esempio: h = 2, T = 180°, s = 0. Sopra 45° abbiamo fatto 45/180 di giro, un quarto. Un quarto di giro è 90°, e sin 90° = 1. Quindi l’onda sta a 2, cioè in cima. Metti i cursori così e guarda.

Tieni h = 1 e s = 90°. Con T = 360° la curva in x = 0 ha ordinata −1. Con T = 180° nello stesso punto vale 0: gli stessi 90° sull’asse rappresentano frazioni diverse del ciclo. La fase aggiunta nell’argomento del seno è −360° × s/T. Per esplorare, usa i [cursori](#/waves/parts).

## question how-many
Una sinusoide di ampiezza positiva ha periodo 180°. Quante volte si ripete fra 0° e 720°?

### answer
4, perché 720 diviso 180 fa 4.

## section sound
title: Un suono

Per un tono ideale, disegna la variazione della pressione intorno al suo valore medio. In orizzontale misura il tempo in secondi. Anche periodo T e spostamento s si misurano in secondi.

### explain
Un ciclo ogni T secondi dà la **frequenza** 1/T cicli al secondo, cioè hertz. Un periodo più corto dà una frequenza più alta e, per il tono ideale, una nota più acuta.

## question louder
height: L’altezza dell’onda
period: Il periodo
shift: Lo spostamento

Alzi il volume. La nota resta la stessa, ma è più forte. Che cosa cambia nell’onda?

### answer
L’altezza. L’aria si comprime e si allarga di più, ma lo stesso numero di volte al secondo: per questo la nota non cambia.
