<!--
Testo italiano della lezione sulle onde. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
A sinistra il cerchio, con P che gira; a destra Q, che ha la stessa altezza di P sopra l'angolo girato.
-->

# Le onde

## entry sine-wave
title: Onda del seno
search: sinusoide; onda; grafico del seno; grafico del coseno; cosinusoide

La curva che si ottiene segnando, per ogni angolo, l’altezza del punto che gira sul cerchio di raggio 1.

## entry wave-parts
title: Periodo, altezza e spostamento di un’onda
search: periodo; ampiezza; fase; sfasamento; altezza di un’onda; frequenza

Il periodo dice dopo quanto l’onda ricomincia uguale. L’altezza, o ampiezza, dice quanto si allontana dalla linea di mezzo. Lo spostamento, o fase, dice quanto è spostata di lato.

## section situation
title: Situazione

Una ruota panoramica gira piano, sempre alla stessa velocità. Tu sei a bordo, e ogni minuto scrivi a che altezza sei.

A casa metti i numeri in fila su un foglio: il tempo in orizzontale, l’altezza in verticale.

### explain
Nella lezione [Un punto che gira](#/unit-circle) ogni angolo dava un’altezza: il seno. Guardavamo un angolo per volta.

Adesso li guardiamo **tutti insieme**. Mettere in fila le altezze fa comparire una curva. È la forma che si ritrova in moltissime cose che vanno e tornano.

## section drawing
title: Srotolare il giro

A sinistra P gira sul cerchio di raggio 1, partendo da B. A destra segniamo la sua altezza, sopra il numero di gradi che ha girato.

Muovi il cursore «Angolo girato».

### explain
Q sta sempre alla stessa altezza di P: la linea tratteggiata PQ è orizzontale. Più P gira, più Q si sposta a destra. Le due altezze HP e FQ hanno lo stesso colore perché sono uguali.

Attenzione a non confondere le due figure. A sinistra vedi **dove si trova** P. A destra non c’è nessun punto che gira: c’è il **racconto** delle sue altezze. La strada orizzontale non è uno spazio percorso, sono i gradi.

La curva si chiama **onda del seno**, o sinusoide: sopra ogni angolo α c’è sin α.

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

Per trovare tutti gli angoli con una certa altezza, immagina una linea orizzontale a quell’altezza. In un giro la curva la incontra di solito due volte: sono i due posti [allo specchio](#/unit-circle/mirrors).

## question below
A quanti gradi P è nel punto più basso?

### answer
A 270°, cioè tre quarti di giro. Lì il seno vale −1.

## section steps
title: Quanto si sale in un passo

Due passi uguali di 30°: il primo da A a B, partendo da 0°; il secondo da C a D, fino alla cima.

### explain
In orizzontale i due passi sono lunghi uguale. Ma GB, la salita del primo, è 0,5. KD, la salita del secondo, è 0,13: quasi quattro volte di meno.

La velocità della ruota è sempre la stessa. A cambiare è **quanto di quella velocità serve a salire**. All’inizio P va dritto in alto. Vicino alla cima va quasi solo di lato.

Sulla curva questo si vede bene: dove è ripida l’altezza cambia in fretta, dove è piatta cambia piano. Dire con precisione quanto è ripida una curva in un punto è compito dell’analisi, che verrà più avanti.

## question which-climb
first: Nei primi 30°, da 0° a 30°
second: Negli ultimi 30°, da 60° a 90°
same: Uguale: la ruota gira sempre alla stessa velocità

In quale di questi due passi l’altezza cresce di più?

### answer
Nei primi 30°. Cresce di 0,5, mentre negli ultimi 30° cresce solo di 0,13.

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

La ragione è nel cerchio. Se guardi la ruota con la testa piegata di un quarto di giro, «di lato» diventa «in alto».

## question cosine-start
zero: Dalla linea di mezzo, come il seno
top: Dalla cima
bottom: Dal punto più basso

Da dove comincia l’onda del coseno, a 0°?

### answer
Dalla cima. A 0° il punto è tutto a destra, e il coseno vale 1.

## section parts
title: Tre modi di cambiarla

La linea tratteggiata è l’onda del seno. L’altra si può cambiare in tre modi, uno per cursore. Provane **uno per volta**, e poi rimettilo a posto.

### names
plain: seno

### explain
**Altezza.** Dice quanto l’onda si allontana dalla linea di mezzo, sopra e sotto. Si chiama anche *ampiezza*. È come cambiare il raggio della ruota. Con altezza 0 la ruota è un punto, e l’onda è piatta.

**Periodo.** Dice dopo quanti gradi l’onda ricomincia. È come cambiare la velocità della ruota: più va veloce, più il periodo è **corto**. Qui è facile sbagliarsi, perché un numero più grande dà un’onda più lenta.

**Spostamento.** Dice quanto l’onda è spostata verso destra. È come partire da un altro punto della ruota. Con 360° di spostamento, e il periodo di 360°, l’onda torna su se stessa.

Nessuno dei tre cambia il tipo di curva: resta sempre un punto che gira, visto di lato.

## question longer-period
taller: Più alta
stretched: Più allungata
squeezed: Più fitta

Il periodo dice dopo quanti gradi l’onda ricomincia. Se lo raddoppi, come diventa l’onda?

### answer
Più allungata: ci mette il doppio a ricominciare. L’altezza non cambia.

## section rule
title: Una regola per tutte

Chiamiamo h l’altezza dell’onda, T il periodo e s lo spostamento. Allora sopra x l’onda sta a

**y = h · sin (360° · (x − s) / T)**

### explain
Leggiamola da dentro a fuori.

**x − s**: quanta strada hai fatto da dove l’onda comincia. **Diviso T**: quanti giri sono, contando anche le parti di giro. **Per 360°**: quei giri, in gradi. **sin**: l’altezza a quell’angolo, con raggio 1. **Per h**: la stessa altezza, con il raggio giusto.

Controlliamo con un esempio: h = 2, T = 180°, s = 0. Sopra 45° abbiamo fatto 45/180 di giro, un quarto. Un quarto di giro è 90°, e sin 90° = 1. Quindi l’onda sta a 2, cioè in cima. Metti i cursori così e guarda.

Il meno davanti a s può confondere. Un’onda spostata a **destra** di 90° fa a 90° quello che prima faceva a 0°. Per sapere che cosa fa adesso bisogna guardare **indietro** di 90°.

## question how-many
Un’onda ha periodo 180°. Quante volte si ripete fra 0° e 720°?

### answer
4, perché 720 diviso 180 fa 4.

## section sound
title: Un suono

Un suono è aria che si comprime e si allarga, tante volte al secondo. Se si disegna la pressione dell’aria nel tempo, nel caso più semplice viene un’onda come queste.

### explain
Quello che senti si legge nell’onda. Se il periodo è più **corto**, l’aria vibra più volte al secondo: la frequenza è più alta, e senti una nota più **acuta**.

Qui in orizzontale c’è il tempo, non un angolo. Ma la regola è la stessa: un periodo è un giro completo.

## question louder
height: L’altezza dell’onda
period: Il periodo
shift: Lo spostamento

Alzi il volume. La nota resta la stessa, ma è più forte. Che cosa cambia nell’onda?

### answer
L’altezza. L’aria si comprime e si allarga di più, ma lo stesso numero di volte al secondo: per questo la nota non cambia.
