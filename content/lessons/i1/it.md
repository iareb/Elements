<!--
Testo italiano della lezione I.1. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Dopo l'intestazione possono venire dei campi "nome: valore", poi una riga vuota e il testo in Markdown.
-->

# Costruire un triangolo equilatero

## entry equilateral-triangle
title: Triangolo equilatero
search: lati uguali; tre lati uguali; equilatero

Un triangolo che ha tutti e tre i lati della stessa lunghezza.

## entry proposition
title: Proposizione I.1
search: I.1; costruzione del triangolo equilatero; costruire un triangolo equilatero

Su un segmento dato di estremi distinti, nel piano euclideo, si può costruire un triangolo equilatero.

## given segment
title: Il segmento dato

Un segmento AB con estremi distinti.

## assumption circles-meet
title: I due cerchi si incontrano

Euclide dà per scontato che i due cerchi abbiano un punto in comune. Heath osserva che per affermarlo serve un principio di continuità, che gli Elementi non enunciano.

## section situation
title: Situazione

Hai già fissato un listello come base di una cornice triangolare. Dove appoggi la punta se i tre lati devono essere lunghi uguali?

### explain
Tagliare gli altri due listelli è facile: basta la stessa misura della base. Il difficile è sapere dove si incontrano le loro punte. Se appoggi la punta a occhio, un lato viene giusto e l’altro no: correggi quello, e si sposta il primo.

Cerchiamo un modo che dia il punto esatto al primo colpo, senza tentativi.

## section try-it
title: Provalo

Prendi uno spago lungo quanto la base e usalo per trovare i punti alla distanza giusta da ciascun estremo. Prima di usare il secondo estremo, prevedi dove potrebbe stare il punto comune.

### explain
Tieni fermo lo spago su un estremo e fai girare l’altro capo, ben teso. Tutti i punti che tocchi hanno la stessa distanza da quell’estremo. Sono tanti, e per un solo lato vanno tutti bene.

La punta della cornice però deve soddisfare due richieste insieme: la distanza giusta dal primo estremo e la distanza giusta dal secondo. È il secondo giro di spago che fa la scelta.

## question meeting-points
one: Uno solo
two: Due, uno da ciascuna parte della base
many: Più di due

Le due circonferenze, una con centro in ciascun estremo e raggio uguale alla base, in quanti punti si incontrano?

### answer
Si incontrano in due punti simmetrici, uno da ciascuna parte della retta che contiene la base. Ognuno può fare da punta. Per costruire una cornice te ne basta uno. Euclide dimostra solo nel Libro III che due circonferenze distinte hanno al massimo due punti comuni.

## section to-the-drawing
title: Dal concreto al disegno

A e B rappresentano gli estremi della base. Ogni circonferenza raccoglie le posizioni alla distanza AB dal suo centro. Trascina A o B e osserva come si spostano le intersezioni.

### explain
Lo spago teso è diventato il raggio, e il giro dello spago una circonferenza. Dove le due linee si tagliano, tutte e due le distanze sono giuste: lì può stare la punta.

C e C2 sono le due possibilità. Metti la base in verticale. Resta un punto da ciascuna parte della sua retta. Quale dei due ti basta scegliere per ottenere un triangolo?

## section your-turn
title: Adesso tocca a te

Hai solo il segmento AB, una riga e un compasso. Costruisci un triangolo con i tre lati uguali.

### explain
La riga unisce due punti e non ha tacche: non puoi misurare. Il compasso vuole un centro e un punto per cui passare.

Puoi usare soltanto punti che ci sono già. Dove due linee si tagliano nasce un punto nuovo, e da quel momento puoi usare anche quello. Se una mossa non ti serve, la togli.

## question own-triangle

Che cosa tracci per primo?

### answer
Bastano quattro mosse: due cerchi per trovare la punta e due segmenti per unirla ad A e a B. L’ordine dei due cerchi non conta, e la punta può stare da una parte o dall’altra di AB.

Trascina A e B. Il triangolo cambia grandezza e posizione, ma i tre lati restano uguali: non dipendono da come era messo il disegno. Il perché lo dice la dimostrazione.

## section statement
title: Enunciato

Su un segmento dato di estremi distinti, nel piano euclideo, si può costruire un triangolo equilatero: un triangolo che ha i tre lati uguali.

### explain
Questo enunciato afferma che la costruzione è possibile su ogni segmento con estremi distinti. Basta trovare un vertice adatto e provare che il triangolo ottenuto ha tutti e tre i lati uguali. Contare tutte le possibilità è un’altra domanda.

Le istruzioni usano solo la riga e il compasso, cioè i postulati 1 e 3. Con la riga si uniscono due punti, ma non si misura.

### more
Euclide dice soltanto «su una retta finita data»: oggi la chiamiamo segmento. Che gli estremi siano distinti e che si lavori nel piano euclideo qui lo diciamo apertamente; negli *Elementi* è sottinteso.

## section proof
title: Perché vale

La costruzione a passi, con la ragione di ogni uguaglianza.

### explain
I primi cinque passi costruiscono, gli ultimi tre dimostrano. La differenza conta: finito il disegno il triangolo sembra equilatero, ma non sappiamo ancora perché lo è.

## step given
title: Il dato

Parti da un segmento di estremi distinti. La sua lunghezza sarà quella di ciascun lato.

### explain
AB è l’unica cosa che ci viene data. Può essere lungo o corto, dritto o inclinato: trascina i suoi estremi. Quello che facciamo dopo deve funzionare in ogni caso.

## step circle-a
title: Cerchio di centro A

Il postulato 3 permette di tracciare la circonferenza di centro A e raggio AB. Su di essa stanno le posizioni che hanno la distanza richiesta da A.

### explain
La distanza da A alla punta sarà AC e deve essere uguale ad AB. Perciò il primo raggio deve essere AB. Un altro raggio darebbe AC di lunghezza diversa, se le due circonferenze avessero ancora un punto comune.

Il centro e il raggio sono entrambi dati dal segmento AB.

## step circle-b
title: Cerchio di centro B

Traccia la circonferenza di centro B e raggio BA. Le due circonferenze esprimono i due vincoli sul vertice.

### explain
È la stessa mossa, fatta dall’altro estremo. Il primo cerchio passa per B, il secondo passa per A: ognuno passa per il centro dell’altro. I due cerchi sono quindi grandi uguali.

### more
AB e BA indicano la lunghezza dello stesso segmento.

## step intersection
title: Intersezione

Qui serve un’ipotesi in più. Le due circonferenze hanno un punto comune. Scegline uno e chiamalo C.

### explain
C sta sul primo cerchio, quindi ha la distanza giusta da A. Sta anche sul secondo, quindi ha la distanza giusta da B. È il punto che cercavamo per la punta della cornice.

Basta scegliere un punto comune. La punta dalla parte opposta darebbe la cornice riflessa.

### more
Euclide usa questa ipotesi senza enunciarla. Nella [nota critica](#/i1/critical-note) puoi provare quando due cerchi si incontrano.

## step sides
title: Congiungi i lati

Congiungi A e B a C. Il triangolo è costruito: ora si giustificano le uguaglianze.

### explain
Il postulato 1 permette di unire due punti con un segmento. La costruzione finisce qui, e bastano una riga e un compasso.

Adesso i cerchi non servono più per disegnare. Servono per ragionare: AC e BC sono anche dei raggi.

## step radii-a
title: Raggi di A

La definizione di circonferenza dà AC = AB. Sono raggi della stessa circonferenza di centro A.

### explain
B e C stanno sulla circonferenza di centro A. Tutti i punti della circonferenza hanno la stessa distanza dal centro, quindi AB e AC sono uguali.

## step radii-b
title: Raggi di B

BC = BA, perché sono raggi della stessa circonferenza di centro B. BA ha la stessa misura di AB.

### explain
Attenzione a non usare il cerchio sbagliato. AC è un raggio del primo cerchio, BC del secondo. L’unico segmento che è raggio di tutti e due è AB, ed è lui che permette di confrontare gli altri.

## step conclusion
title: Conclusione

Per la prima nozione comune, AC e BC sono uguali fra loro perché entrambi sono uguali ad AB. I tre lati sono quindi uguali e il triangolo ABC è equilatero per definizione.

### explain
Riprendi le due uguaglianze. Dal primo cerchio hai AC = AB. Dal secondo hai BC = BA, e BA è lo stesso segmento di AB. Qual è la lunghezza comune che permette di applicare la prima nozione?

Così i tre lati sono uguali, ed è la definizione di triangolo equilatero. Nessun passo dipende da quanto è lungo AB: vale per ogni segmento.

## section again
title: Dove lo ritrovi

Torna alla cornice. Se devi montarla dall'altra parte della base, cerca la posizione riflessa rispetto ad AB: è l'altra intersezione delle due circonferenze.

### explain
In pratica non servono i cerchi interi. Bastano due archetti, uno per estremo, vicino al punto in cui ti aspetti la punta. Dove si incrociano, appoggi.

Il metodo serve anche quando i lati non sono uguali: si danno ai due archi due raggi diversi, uno per ogni lato da montare. Se i lati sono troppo corti rispetto alla base, però, gli archi non si incontrano.

Il triangolo equilatero torna utile anche per fare un conto: dà l’altezza di un punto che ha girato di [60°](#/unit-circle/sixty).

## section critical-note
title: Nota critica

Heath segnala che Euclide assume, senza dirlo, che le due circonferenze si incontrino. Avvicina e allontana i centri di due circonferenze con lo stesso raggio e guarda quando i punti comuni ci sono e quando spariscono.

### explain
Con raggi uguali e centri distinti, prova le tre distanze. Sotto il doppio del raggio ci sono due incroci. Alla distanza esatta di due raggi trovi solo T, il punto di tangenza. T è sulla retta dei centri e darebbe una cornice piatta. Oltre quella distanza le circonferenze sono separate. La posizione con i centri coincidenti viene esclusa perché le circonferenze si sovrapporrebbero per intero.

Nella costruzione della I.1 la distanza fra i centri è uguale al raggio. Resta da giustificare, con un’ipotesi adatta, che esista almeno un punto comune.

Il disegno lo mostra bene. Ma un disegno non è una ragione: bisogna dire da quale regola di partenza segue, e fra i postulati di Euclide questa regola non c’è.

La costruzione non è sbagliata. Le manca un pezzo, e il pezzo si può aggiungere.

Il triangolo equilatero si può anche costruire [senza cerchi](#/hilbert/proof): è più lungo, e usa Pitagora.
