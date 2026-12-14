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

## section try-it
title: Provalo

Prendi uno spago lungo quanto la base e usalo per trovare i punti alla distanza giusta da ciascun estremo. Prima di usare il secondo estremo, prevedi dove potrebbe stare il punto comune.

## question meeting-points
one: Uno solo
two: Due, uno da ciascuna parte della base
many: Più di due

Le due circonferenze, una con centro in ciascun estremo e raggio uguale alla base, in quanti punti si incontrano?

### answer
Si incontrano in due punti, uno da ciascuna parte della base: sono simmetrici rispetto alla retta che passa per gli estremi. Per questo sulla stessa base stanno due triangoli equilateri, uno sopra e uno sotto. Che due circonferenze non possano avere più di due punti comuni, Euclide lo dimostra solo più avanti, nel terzo libro.

## section to-the-drawing
title: Dal concreto al disegno

A e B rappresentano gli estremi della base. Ogni circonferenza raccoglie le posizioni alla distanza AB dal suo centro. Trascina A o B e osserva come si spostano le intersezioni.

## section statement
title: Enunciato

Su un segmento dato di estremi distinti, nel piano euclideo, si può costruire un triangolo equilatero: un triangolo che ha i tre lati uguali.

### more
Euclide dice soltanto «su una retta finita data»: oggi la chiamiamo segmento. Che gli estremi siano distinti e che si lavori nel piano euclideo qui lo diciamo apertamente; negli *Elementi* è sottinteso.

## section proof
title: Perché vale

La costruzione a passi, con la ragione di ogni uguaglianza.

## step given
title: Il dato

Parti da un segmento di estremi distinti. La sua lunghezza sarà quella di ciascun lato.

## step circle-a
title: Cerchio di centro A

Traccia la circonferenza di centro A e raggio AB. Su di essa stanno le posizioni che hanno la distanza richiesta da A.

## step circle-b
title: Cerchio di centro B

Traccia la circonferenza di centro B e raggio BA. Le due circonferenze esprimono i due vincoli sul vertice.

### more
AB e BA indicano la lunghezza dello stesso segmento.

## step intersection
title: Intersezione

Scegli un punto comune alle due circonferenze. C soddisfa entrambi i vincoli.

### more
Che il punto comune esista è un'ipotesi: Euclide la usa senza enunciarla. La nota critica mostra quando due cerchi si incontrano e quando no.

## step sides
title: Congiungi i lati

Congiungi A e B a C. Il triangolo è costruito: ora si giustificano le uguaglianze.

## step radii-a
title: Raggi di A

AC = AB, perché sono raggi della stessa circonferenza di centro A.

## step radii-b
title: Raggi di B

BC = BA, perché sono raggi della stessa circonferenza di centro B. BA ha la stessa misura di AB.

## step conclusion
title: Conclusione

AC e BC sono uguali alla stessa lunghezza AB, quindi sono uguali fra loro. Il triangolo ABC è equilatero.

## section again
title: Dove lo ritrovi

Torna alla cornice. Se devi montarla dall'altra parte della base, cerca la posizione riflessa rispetto ad AB: è l'altra intersezione delle due circonferenze.

## section critical-note
title: Nota critica

Heath segnala che Euclide assume, senza dirlo, che le due circonferenze si incontrino. Avvicina e allontana i centri di due circonferenze con lo stesso raggio e guarda quando i punti comuni ci sono e quando spariscono.
