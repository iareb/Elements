<!--
Testo italiano della lezione su Euclide sulla sfera. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
N e S sono i poli; M e Q stanno sull'equatore.
-->

# Euclide sulla sfera

## entry spherical-geometry
title: Geometria sulla sfera
search: geometria sferica; sfera; rette sulla sfera; cerchi massimi; Euclide sulla sfera; niente parallele

Sulla sfera le rette sono i cerchi massimi. Due rette distinte si incontrano ai due estremi di un diametro. Fra due punti distinti c’è almeno una retta, e se sono antipodi ne passano infinite.

## section situation
title: Situazione

Una formica cammina su un pallone, sempre dritta, senza mai girare né a destra né a sinistra.

Che cosa le succede, prima o poi?

### explain
Che cosa vuol dire andare dritto, su un pallone? La formica non può uscire dalla superficie. Va dritta se le zampe di destra e quelle di sinistra fanno la stessa strada. Se da una parte ne facessero di più, starebbe girando.

Una striscia stretta di nastro su un pallone ti aiuta a immaginare la direzione sotto le zampe. È un’approssimazione locale. Un cerchio massimo può continuare oltre mezzo giro e ritornare alla partenza, mentre il percorso minimo fra due estremi segue al più mezzo giro.

### more
Torna al punto da cui è partita. Sulla sfera una retta è un cerchio massimo, e un cerchio massimo si chiude su se stesso.

## section try-it
title: Provalo

Dall’equatore, segui a nord i meridiani che partono da M e Q. In quei due punti le loro [direzioni locali](#/great-circles/local-directions) formano angoli retti con l’equatore. Anche al polo l’angolo deve essere retto?

### explain
**Che cosa succede.** Le due rette partono dall’equatore come due binari. Nel piano resterebbero sempre alla stessa distanza. Qui la distanza si stringe appena lasciano l’equatore.

Nessuna delle due ha girato. È la superficie che le porta a incontrarsi.

Con i due punti iniziali a −25° e 40° di longitudine, il triangolo ha due angoli retti e un’apertura di 65° in N. Apri «Foglio al polo». Il piano tangente in N è parallelo al piano equatoriale. Guardando lungo l’asse della Terra, ciascuna direzione da N punta verso il corrispondente raggio equatoriale. Il loro angolo è la differenza di longitudine più breve.

Prova 90° e torna a 65°. Gli angoli in M e Q restano retti. Se M e Q coincidono o sono antipodi, i meridiani completi coincidono. Nel caso degli antipodi, la distanza lungo l’equatore è mezzo giro e manca una scelta unica del verso di MQ.

## question do-they-meet
never: Mai
once: In un punto
twice: In due punti

Due meridiani distinti tagliano l’equatore ad angolo retto. In quanti punti si incontrano se li segui per tutto il giro?

### answer
In due punti, N e S. Verso nord incontri prima N. Seguendo i cerchi completi trovi anche S. Nel piano due rette distinte perpendicolari alla stessa retta sono parallele.

## scene meridians
title: Globo dei meridiani

Parti da M e Q e segui le due rotte verso nord.

## scene pole-paper
title: Foglio al polo

Guarda N lungo l’asse terrestre. Le due direzioni sul suo foglio tangente seguono i raggi equatoriali verso M e Q.

## section postulates
title: I postulati, letti sulla sfera

Tra due punti distinti della sfera c’è almeno un cerchio massimo. Per due antipodi ne passano infiniti. Due cerchi massimi distinti si incontrano, perciò sulla sfera non ci sono rette disgiunte. Leggi ogni postulato con le sue ipotesi.

Trascina P: oltre 90° la circonferenza si stringe attorno al punto opposto ad A.

### explain
**Come si legge un postulato.** È una richiesta: Euclide elenca che cosa ti chiede di accettare prima di cominciare. Per leggerlo sulla sfera cambia una parola, «retta» diventa «cerchio massimo», e guarda se la richiesta si può ancora accettare.

**Che cosa provare.** Il raggio è AP. Allontana P piano: fino a 90° la circonferenza cresce, poi si stringe. Quando il raggio arriva a 180° si è chiusa in un punto solo.

**L’errore da evitare.** Pensare che, caduto un postulato, cada tutto. Restano vere le proposizioni che non hanno bisogno di lui.

### more
**1. Esistenza.** Il piano per il centro e i due punti distinti fornisce una retta. Con due antipodi qualunque piano per il loro diametro va bene. L’unicità è una richiesta in più, come in [Fondamenti](#/foundations/on-the-sphere).

**2. Prolungamento.** Puoi continuare sul cerchio massimo quanto vuoi. Dopo 360° ritorni alla partenza. Il cerchio completo non ha l’ordine di una retta del piano.

**3. Cerchio.** Per un raggio misurato come distanza minima fra due punti, i valori possibili vanno da 0° a 180°. A 90° ottieni un cerchio massimo. A 180° resta il solo antipode. Una distanza minima maggiore di 180° non esiste.

**4. Angoli retti.** Una rotazione porta un vertice e la sua prima direzione su un altro vertice e la direzione corrispondente. Sul piano tangente le direzioni perpendicolari formano un quarto di giro. Una riflessione permette di scambiare i due versi.

**5. Condizione sugli angoli.** La somma dei due angoli interni sull’equatore vale 180°. Il [quinto postulato](#/foundations/postulate-5) parla del caso in cui è strettamente minore. Quell’ipotesi manca qui. Se invece chiedi quante rette disgiunte passano per un punto esterno a una data retta, sulla sfera ne trovi zero. La regola di [Playfair](#/foundations/parallels) ne richiede una. La sfera cambia anche altre ipotesi, come l’unicità della retta per due antipodi. Confronta il [disco](#/foundations/in-the-disk).

## section equilateral
title: Il primo triangolo di Euclide

Come in I.1, traccia due circonferenze di raggio AB con centri A e B. Cerca un’intersezione C da una parte del cerchio massimo di AB. Perché la costruzione riesca, C deve stare fuori da quel cerchio massimo.

### explain
**Che cosa guardare.** Allontana B da A e tieni d’occhio AB sotto la figura. Vicino a 120° il triangolo si spalanca: i tre lati finiscono quasi sullo stesso cerchio massimo.

Prendi d = AB fra 0° e 180°. Uguali distanze sulla sfera danno uguali corde. I punti equidistanti da A e B stanno quindi nel piano perpendicolare che dimezza la corda AB. Sul suo cerchio massimo la distanza da A è almeno d/2, perché il percorso da A a B attraverso un punto equidistante misura due volte quella distanza. Il punto medio dell’arco corto raggiunge il limite. Applica lo stesso conto all’antipode di un punto per ottenere l’altro limite, 180° − d/2.

Lungo ciascuno dei due semicerchi dal punto medio al suo antipode, la distanza varia con continuità. Ogni distanza intermedia si raggiunge da due parti: una circonferenza con quella distanza da A sta su un piano, e l’intersezione dei due piani è una retta che taglia la sfera in al più due punti.

Per avere distanza d serve d ≤ 180° − d/2, cioè d ≤ 120°. A 120° resta il solo punto J, sul cerchio massimo di AB. Con A e B coincidenti, raggio e lato valgono zero. Se sono antipodi, ciascuna circonferenza di raggio 180° si riduce a un punto diverso.

## question always-built
always: Sempre
not-too-far: Solo se A e B non sono troppo lontani
never: Mai

Sulla sfera, la costruzione funziona sempre?

### answer
Per 0° < AB < 120° ci sono due incontri, uno per lato, e puoi scegliere C. A 120° c’è il solo contatto J e il triangolo è appiattito sul cerchio massimo. Oltre 120° le circonferenze sono separate. Prova i tre valori già segnati.

## section what-stays
title: Che cosa resta vero

Qui AB e AC sono uguali per costruzione. Muovi i punti: gli angoli alla base restano uguali, come nella I.5.

Per la I.4, con lati minori di mezzo giro e direzioni definite, una rotazione allinea il vertice e la prima direzione. Se serve, una riflessione allinea anche il lato dell’apertura. Le stesse lunghezze lungo quelle direzioni danno gli stessi estremi. Per la I.15 usa le due coppie di direzioni opposte nel piano tangente al loro incrocio.

### explain
**Perché resta vera la I.5.** Rifletti il triangolo nel piano del cerchio massimo che biseca l’angolo in A. Le direzioni AB e AC si scambiano. Le due lunghezze uguali portano B in C e C in B. Quindi si scambiano anche i due angoli alla base, che sono uguali.

In questo ragionamento non ci sono parallele, né rette lunghe quanto vuoi. Basta poter ribaltare la figura, e sulla sfera si può.

**L’errore da evitare.** Restano uguali fra loro, non uguali a quelli del piano: con gli stessi lati, sulla sfera, gli angoli misurano un’altra cosa.

## section what-falls
title: Che cosa cade

Sul globo NMQ e MQS sono angoli alterni retti. I due meridiani si incontrano al Polo Nord. Quale passaggio della prova euclidea della I.27 perde la sua giustificazione?

### explain
**Cerca il passaggio, non solo il risultato.** Euclide ragiona così: se le due rette si incontrassero, formerebbero un triangolo con un angolo esterno uguale a un angolo interno opposto. La I.16 dice che è impossibile, quindi non si incontrano.

Nel triangolo MNQ l’angolo interno in Q è NQM. Prolungando NQ verso S, trovi l’esterno MQS. È retto e uguaglia l’interno opposto NMQ. Con le posizioni iniziali il terzo angolo è 65° e gli interni sommano 245°.

La I.27 cade perché si appoggia alla I.16. Il resto del ragionamento va bene.

### more
Scegli una differenza di longitudine di 90° per vedere tre angoli retti. La [I.16](#/i16/statement) richiede una disuguaglianza stretta, mentre qui l’esterno è uguale all’interno opposto. Inoltre i due retti alla base non soddisfano la premessa stretta del quinto postulato. Questo esempio non dimostra l’indipendenza del postulato.

## section changed
title: Che cosa cambia

Altre proposizioni non cadono del tutto, ma cambiano.

Per un triangolo sferico non degenere di archi brevi, gli angoli sommano più di 180°. L’ottante ne ha 270° e tre lati uguali non nulli, quindi il quadrato su un lato non può essere la somma di due quadrati uguali a lui. Al posto di I.47 vale [la formula con i coseni](#/cosines/three-spaces).

### explain
**Cadere e cambiare non sono la stessa cosa.** Una proposizione cade quando non c’è niente da salvare. Cambia quando al suo posto ce n’è un’altra, che le somiglia.

Al posto di «180°» si dice «più di 180°», e quello che avanza misura l’area. Al posto di Pitagora c’è la [formula con i coseni](#/cosines/three-spaces).

**Perché Pitagora non può valere.** Se i tre lati sono uguali, i tre quadrati sono uguali. Nessuno dei tre può essere la somma degli altri due.

Per [III.31 sulla sfera](#/iii31/other-spaces), prendi un cerchio di raggio maggiore di 0° e minore di 90°. Unisci gli estremi attraverso il centro lungo il diametro breve e scegli un terzo punto distinto sui bordi. L’angolo in quel punto è ottuso. Nei triangoli molto piccoli lo scarto dalle formule del piano può restare sotto la precisione della misura.

## section history
title: Menelao

Nel primo libro della [Sphaerica di Menelao](#/spherical-triangles/history) si incontra la somma degli angoli di un triangolo sulla sfera.

### explain
I tre angoli che superano due retti non smentiscono Euclide. La I.32 parla di triangoli del piano, Menelao di triangoli della sfera: hanno ragione tutti e due, ognuno sulla sua superficie.

Quando un risultato sembra contraddirne un altro, la prima cosa da controllare è se parlano della stessa cosa.

## section ships
title: Due navi

Due navi partono dall’equatore, una lontana dall’altra, e puntano tutte e due verso nord. All’inizio le loro rotte sono perpendicolari all’equatore, come due binari.

### explain
**Che cosa inganna.** All’inizio le due rotte sembrano davvero due binari: vicino all’equatore si avvicinano pochissimo. Poi sempre di più. A 60° di latitudine, lungo il parallelo, la distanza è già la metà di quella di partenza.

Nessuno ha toccato il timone. Chi sta su una nave non si accorge di niente, finché non vede arrivare l’altra.

**Che cosa cambia con la distanza.** Se partono più lontane arrivano al polo da direzioni più diverse. Ma ci arrivano lo stesso, tutte e due.

## question where-meet
never: Non si incontrano mai
pole: Al Polo Nord
depends: Dipende da quanto sono lontane

Le rotte si incontrano? Se le navi partono insieme e tengono la stessa velocità fino al polo, arrivano insieme?

### answer
Le rotte per meridiani distinti si incontrano al Polo Nord. Ciascuna nave percorre un quarto di cerchio massimo. Arrivano insieme se partono nello stesso momento, mantengono la stessa velocità e non si fermano. Se una parte un’ora dopo nelle medesime condizioni, arriva un’ora dopo.

Si può fare in modo che si incontrino tutte anche nel piano: basta aggiungere [un punto per ogni direzione](#/points-at-infinity).
