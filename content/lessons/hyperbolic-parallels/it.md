<!--
Testo italiano della lezione sui due tipi di parallele. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
r è la retta per A e B, P il punto fuori; Q ed F sono i piedi delle perpendicolari da P e da E; θ è l'angolo di parallelismo.
-->

# Due tipi di parallele

## entry asymptotic
title: Parallele asintotiche e ultraparallele
search: parallele asintotiche; asintotica; ultraparallela; ultraparallele; parallele iperboliche; rette parallele; piano iperbolico

Nel piano iperbolico due rette che non si incontrano sono **asintotiche** se hanno in comune un punto all’infinito, **ultraparallele** se non hanno in comune nemmeno quello.

## entry angle-of-parallelism
title: Angolo di parallelismo
search: angolo di parallelismo; parallelismo; Lobačevskij; parallela asintotica

L’angolo fra la perpendicolare condotta da un punto a una retta e una delle due parallele asintotiche per quel punto. Nel piano iperbolico è sempre minore di 90°, e dipende solo dalla distanza del punto dalla retta.

## entry equidistant
title: Curva equidistante
search: equidistante; curva equidistante; ipercicli; iperciclo; stessa distanza da una retta

I punti che stanno tutti alla stessa distanza da una retta, dalla stessa parte. Nel piano di Euclide formano una retta, nel piano iperbolico una curva.

## section situation
title: Situazione

È notte, e davanti a te c’è un muro dritto, lunghissimo. Accendi una torcia e la giri piano verso un lato. La macchia di luce corre sul muro, sempre più lontana, e a un certo punto sparisce.

Quando sparisce, la torcia punta in una direzione che non incontra il muro. Quante direzioni così ci sono?

## section try-it
title: Provalo

Con una matita per la retta e una per la torcia puoi provare sul tavolo. Fai girare la seconda intorno a un punto. Da ogni posizione, immagina di prolungarle tutte e due.

Sul foglio c’è una sola posizione in cui non si incontrano mai: è la parallela di Euclide. Ora la stessa prova nel piano iperbolico, con la retta per A e B, e quella che gira intorno a P.

## question how-many-directions
none: Nessuna: si incontrano sempre
one: Una sola, come sul foglio
many: Tante, una accanto all’altra

Quante posizioni ci sono, in cui la retta per P non incontra quella per A e B?

### answer
Tante. Trascina D lungo il cerchio: il punto d’incontro X scappa verso il bordo e sparisce, e torna dall’altra parte solo dopo un bel pezzo di giro. In mezzo, la retta per P è sempre parallela a quella per A e B.

## section two-kinds
title: Due tipi di parallele

Fra le rette per P che incontrano quella per A e B e quelle che non la incontrano, ci sono due rette di confine. Si chiamano **asintotiche**: raggiungono la retta solo all’infinito, una in I e una in J. Per ogni punto fuori da una retta ne passano esattamente due.

Tutte le altre che non la incontrano si chiamano **ultraparallele**. Una è tratteggiata.

### more
Un’asintotica si avvicina alla retta sempre di più, da una parte, senza toccarla mai. Un’ultraparallela invece ha un punto in cui è più vicina, e poi si allontana da tutte e due le parti. Quella tratteggiata è perpendicolare allo stesso segmento a cui è perpendicolare la retta per A e B.

## section angle
title: L’angolo di parallelismo

Dal punto P scendi ad angolo retto sulla retta: arrivi in Q. L’angolo θ fra PQ e l’asintotica è l’**angolo di parallelismo**. Dice di quanto puoi girare la torcia, partendo dalla perpendicolare, prima di perdere il muro.

Sul foglio è sempre di 90°, vicino o lontano che tu sia. Nel piano iperbolico è minore.

### more
L’angolo dipende solo dalla distanza. A distanza 1 misura circa 40°, a distanza 3 meno di 6°, a distanza 0,1 circa 84°. La formula è cos θ = tanh PQ.

Molto vicino alla retta, θ è quasi di 90°: da vicino, il piano iperbolico somiglia a quello di Euclide.

## question move-away
grows: Diventa più grande
same: Resta uguale
shrinks: Diventa più piccolo

Se allontani P dalla retta, che cosa fa θ?

### answer
Diventa più piccolo. Trascina P e guarda θ e PQ. Da lontano, basta girare di poco la torcia per non vedere più il muro. Se P si avvicina alla retta, θ torna verso 90°.

## section same-distance
title: Alla stessa distanza

Sul foglio, i punti a 2 cm da una retta, tutti dalla stessa parte, formano un’altra retta. La disegni facendo scorrere una squadra.

Nel piano iperbolico prendi P, e tutti i punti lontani da AB quanto P, dalla stessa parte.

## question is-it-straight
straight: Sì, una retta
curved: No, una curva

Questi punti formano una retta?

### answer
No, una curva: si chiama **equidistante**. PQ ed EF sono lunghi uguali. Fra P ed E la retta vera è quella tratteggiata, e passa più vicina a quella per A e B. Trascina E lungo la curva: la distanza non cambia mai.

## section proclus
title: Il tentativo di Proclo

*Storia documentata.* Nel quinto secolo Proclo cercò di dimostrare il quinto postulato. Diede per scontato che due rette parallele, per quanto le prolunghi, restino a una distanza limitata.

Sembra evidente, ma nel piano iperbolico è falso: da una parte almeno, due parallele si allontanano senza limite.

### more
Nel Cinquecento Clavio partì da un’altra idea: che i punti alla stessa distanza da una retta formino una retta. Si accorse che andava dimostrata, e ci provò. Hai appena visto perché non si può: nel piano iperbolico quei punti formano una curva.

Molti tentativi sono finiti così: per dimostrare il quinto postulato usavano, senza accorgersene, una frase che vale quanto lui. Un altro esempio è nella lezione [Euclide nel piano iperbolico](#/euclid-in-the-hyperbolic-plane/wallis).

## section rails
title: Dove lo ritrovi

I due binari di una ferrovia dritta stanno sempre alla stessa distanza, altrimenti il treno deraglia. Nel nostro mondo sono due rette, e non ci pensi nemmeno.

## question two-rails
both: Sì, tutti e due
one: Al massimo uno
neither: Nessuno dei due, mai

In un mondo iperbolico i binari potrebbero essere tutti e due dritti, e sempre alla stessa distanza?

### answer
Al massimo uno. Se il primo è una retta, il secondo segue l’equidistante, che è una curva. Che i nostri binari siano dritti tutti e due è un modo di dire il quinto postulato.
