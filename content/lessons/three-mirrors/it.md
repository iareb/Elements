<!--
Testo italiano della lezione sui tre specchi. Ogni blocco comincia con "## <tipo> <id>", come in
lesson.yaml. Viola è il triangolo che si sposta, oro la copia da coprire.
-->

# Tre specchi bastano

## entry isometry
title: Movimento
search: isometria; spostamento; congruenza; trasformazione; rotazione; traslazione; riflessione; specchio

Una regola che porta ogni punto in un altro punto senza cambiare le distanze: due punti e le loro immagini sono sempre lontani uguale. Si chiama anche isometria.

## entry three-mirrors
title: Teorema dei tre specchi
search: tre riflessioni; tre specchi; isometria; movimento; composizione di riflessioni

Ogni movimento si ottiene con al massimo tre specchi, uno dopo l’altro. Vale nel piano, sulla sfera e nel piano iperbolico.

## given equal-distances
title: X è lontano uguale da P e da Q

X è un punto qualunque con XP = XQ.

## given two-places
title: un triangolo e la sua copia

I triangoli ABC e A′B′C′ hanno i lati uguali: A′B′ = AB, B′C′ = BC e C′A′ = CA.

## given a-movement
title: le distanze non cambiano

Il movimento porta A in A′, B in B′, C in C′, e non cambia nessuna distanza.

## section situation
title: Situazione

Due fogli identici cadono sul tavolo. Uno qui, uno là, girati a caso. Uno dei due, magari, a faccia in giù.

Vuoi spiegare per telefono come spostare il primo per coprire il secondo. Di quante istruzioni hai bisogno?

### explain
Puoi dire «spostalo di tanto, giralo di tanto, forse voltalo». Funziona, ma sono tre istruzioni di tipo diverso, e per ognuna servono misure.

Con gli [specchi](#/two-mirrors) l’istruzione è sempre la stessa: «riflettilo in questa retta». Resta da capire quante volte serve.

## section movement
title: Due copie

Il triangolo viola è ABC. Quello oro, A′B′C′, è la sua copia: gli stessi lati e gli stessi angoli, in un altro posto. Trascina A′, e girala con il cursore.

### explain
Portare una figura sulla sua copia, senza cambiare nessuna distanza, si chiama **movimento**. Scorrere, girare e riflettere sono movimenti. Ingrandire no, perché cambia le distanze.

Prova a immaginare la prima retta. Quale specchio porterebbe A in A′?

## question how-many
one: Uno, se scelgo bene la retta
three: Al massimo tre
depends: Dipende da quanto sono lontane

Quanti specchi servono per coprire la copia, comunque sia messa?

### answer
Al massimo tre. Con uno si riesce solo se la copia è messa proprio bene. La distanza non conta: uno specchio può portare lontano quanto si vuole.

Il perché sta nel numero dei vertici: uno specchio per vertice.

## section between
title: La retta di mezzo

Prima ci serve un fatto semplice. Lo specchio che porta P in Q sta esattamente a metà fra i due. Quali punti ci stanno sopra?

### explain
Trascina X: resta sulla retta, e le sue distanze da P e da Q sono sempre uguali. Adesso facciamo il contrario: se le distanze sono uguali, X deve stare lì.

## step middle
title: Il punto di mezzo

Prendi un punto X con XP = XQ, e il punto M a metà di PQ. I triangoli XMP e XMQ hanno XM in comune, PM uguale a MQ, e XP uguale a XQ.

### explain
Se X fosse proprio M non ci sarebbe niente da dimostrare: M sta sullo specchio.

## step on-the-mirror
title: X sta sullo specchio

I tre lati sono uguali: per la I.8 sono uguali anche i due angoli in M. Stanno uno accanto all’altro su una retta, quindi sono **retti**. X sta sulla retta m, perpendicolare a PQ nel mezzo: **lo specchio fra P e Q**.

### explain
Tieni a mente la frase, che serve tre volte: *chi è lontano uguale da P e da Q sta sullo specchio fra loro*. E chi sta su uno specchio non si muove.

## section three-distances
title: Tre distanze dicono tutto

Il punto P dista un certo tanto da A, un tanto da B e un tanto da C. I tre cerchi passano tutti per P. Si incontrano insieme anche da un’altra parte?

### explain
Due cerchi si incrociano di solito in due punti. Il terzo sceglie quello giusto.

Il motivo è la retta di mezzo. Se due punti diversi avessero le stesse tre distanze, A, B e C starebbero tutti e tre sullo specchio fra quei due. Ma A, B e C non sono in fila. Quindi il punto è uno solo.

### more
Per questo basta sapere dove vanno **tre punti non in fila**, e si sa dove vanno tutti gli altri. Prova a mettere A, B e C quasi in fila: i tre cerchi quasi si incontrano due volte.

## section statement
title: Il teorema

**Ogni movimento si ottiene con al massimo tre specchi**, uno dopo l’altro.

### explain
Nella figura sono disegnati tutti e tre, per portare il triangolo viola su quello oro. Sposta la copia: cambiano le rette, ma sono sempre tre.

Se la copia capita in una posizione fortunata, ne bastano di meno.

## section proof
title: Uno specchio per vertice

L’idea è mettere a posto un vertice alla volta, senza toccare quelli già sistemati.

### explain
In ogni passo il triangolo viola è dove siamo arrivati, e quello oro è dove vogliamo arrivare.

## step first
title: Il primo mette a posto A

Lo specchio r sta a metà fra A e A′, quindi porta A in A′. Gli altri due vertici finiscono dove capita, in B1 e in C1.

### explain
Se A fosse già in A′ questo specchio non servirebbe, e si passerebbe al prossimo.

## step second
title: Il secondo mette a posto B

Lo specchio s sta a metà fra B1 e B′, quindi porta B1 in B′. E A′? La distanza A′B1 è AB, e anche A′B′ è AB. A′ è lontano uguale da B1 e da B′: **sta sullo specchio s, e non si muove**.

### explain
Ecco la frase della retta di mezzo. È il punto più bello della dimostrazione: lo specchio che sistema B lascia stare A senza che nessuno glielo chieda.

## step third
title: Il terzo mette a posto C

Adesso manca solo C. A′ è lontano uguale da C2 e da C′, e anche B′. Quindi stanno tutti e due sullo specchio fra C2 e C′, che è la retta A′B′. Riflettendo in t, **C2 va in C′**, e A′ e B′ restano fermi.

### explain
A volte C2 è già in C′, e il terzo specchio non serve. Succede quando la copia non è ribaltata.

## step all-the-rest
title: E tutti gli altri punti

I tre specchi portano A, B e C dove li porta il movimento. Un altro punto qualunque deve avere le distanze giuste da A′, B′ e C′. Ma tre distanze dicono tutto: di posti così ce n’è uno solo. Quindi i tre specchi portano **ogni punto** dove lo porta il movimento.

### explain
Non sappiamo in che modo si è mosso il foglio: può aver fatto mille giri. Conta solo da dove è partito e dove è arrivato.

## section even-odd
title: Due specchi, un punto fermo

Qui la copia non è ribaltata. Ogni specchio ribalta, quindi il loro numero dev’essere pari: ne bastano **due**. Si incrociano in O.

### explain
Due specchi che si incrociano fanno una rotazione. Quindi O resta fermo: se sovrapponi due fogli uguali, spostati e girati a caso, c’è un punto che sta esattamente sopra se stesso.

Per trovarlo bastano due rette di mezzo, una fra A e A′ e una fra B e B′. O è lontano uguale da ogni punto e dalla sua copia.

### more
Se la copia è ribaltata gli specchi sono uno o tre, e di solito nessun punto resta fermo.

## question no-turn
middle: Va a metà fra le due copie
away: Va sempre più lontano
stays: Resta dov’è

Con il cursore riduci l’angolo di cui è girata la copia, fino a quasi zero. Che cosa fa O?

### answer
Va sempre più lontano. Quando l’angolo è zero i due specchi sono paralleli, e O non c’è più: la copia è soltanto scivolata. Nel piano, un foglio non ribaltato o è girato, o è scivolato. Non ci sono altri casi.

## section three-spaces
title: In tutti e tre gli spazi

Lo stesso triangolo, la stessa costruzione. Gli specchi sono r, s e t, e in grigio ci sono le due tappe intermedie.

### explain
Riguarda la dimostrazione: usa i punti di mezzo, gli angoli retti e la I.8. Non parla mai di parallele, né di angoli che fanno 180°. Per questo non si accorge in che spazio si trova.

Cambia solo quello che gli specchi fanno in coppia: girare, scorrere o, nel piano iperbolico, [qualcosa in mezzo](#/two-mirrors/at-infinity).

## scene copies
title: Piano

Gli specchi sono rette.

## scene disk
title: Disco

È una mappa del piano iperbolico. Gli specchi sono le sue rette, che qui appaiono curve. I triangoli sembrano di grandezza diversa, ma sono uguali: guarda le misure.

## scene sphere
title: Sfera

Gli specchi sono cerchi massimi. Due si incrociano sempre: ogni movimento che non ribalta è una rotazione.

## section what-is-geometry
title: Che cos’è una geometria?

*Storia documentata.* Il matematico Felix Klein (1849–1925) rovesciò la domanda. Invece di partire dalle figure, partì dai movimenti permessi. La geometria, per lui, studia **quello che i movimenti lasciano com’è**.

### explain
Questa idea si chiama *programma di Erlangen*, dal nome dell’università in cui Klein lavorava.

Se i movimenti sono gli specchi, restano com’erano le distanze, gli angoli e le aree. Sono le cose di cui parla Euclide.

Se permetti anche di [ingrandire](#/similarity), le distanze cambiano. Restano gli angoli e i rapporti fra i lati: è la geometria della similitudine.

Se permetti le [ombre e le fotografie](#/perspective), cambiano anche gli angoli. Restano le rette, gli incroci e il [birapporto](#/cross-ratio): è la geometria proiettiva.

### more
Più movimenti si permettono, meno cose resistono. Ma quelle che resistono valgono per molte più figure.

## section puzzle
title: Un pezzo di puzzle

Un pezzo di puzzle è stampato da una parte sola. Lo prendi dalla scatola a faccia in su, e lo metti al suo posto facendolo scivolare e girare sul tavolo.

### explain
Non puoi voltarlo, altrimenti la figura finisce sotto. Quindi il numero di specchi dev’essere pari.

## question puzzle-piece
one: Uno
two: Due
three: Tre

Il pezzo ha cambiato posto ed è girato. Quanti specchi bastano per descrivere il suo spostamento?

### answer
Due. Uno solo o tre lo ribalterebbero. E se il pezzo è girato i due specchi si incrociano: c’è un punto del tavolo intorno a cui basta una rotazione sola per metterlo a posto.
