<!--
Testo italiano della lezione sugli assiomi di Hilbert. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
Nella costruzione senza cerchi M è a metà di AB, P e C stanno sulla perpendicolare in M, S sulla retta AB.
-->

# Gli assiomi di Hilbert

## entry hilbert-axioms
title: Assiomi di Hilbert
search: Hilbert; assiomi; fra; ordine; Pasch; gruppi di assiomi

Cinque gruppi di regole di partenza, pubblicati nel 1899: appartenenza, ordine, una sola parallela, congruenza, continuità. Dicono apertamente anche quello che Euclide leggeva dalla figura.

## given base
title: un segmento e la sua metà

Il segmento AB è la base. M è il punto a metà.

## assumption lay-segment
title: riportare un segmento

Su una retta, da un suo punto e dalla parte che vuoi, puoi riportare un segmento lungo quanto un altro. In un modo solo.

## assumption lay-angle
title: riportare un angolo

Da una semiretta, dalla parte che vuoi, puoi riportare un angolo uguale a un altro. In un modo solo.

## section situation
title: Situazione

Telefona a un amico e fagli disegnare questa figura, solo con le parole: un triangolo, e una retta che lo attraversa. Lui non vede il tuo foglio.

### explain
Ti accorgi subito di quante cose, guardando il disegno, dai per scontate. Dove passa la retta? Quali lati taglia? Il punto sta fra gli altri due, o più in là?

Chi vede la figura non ha bisogno di dirlo. Ma una dimostrazione dovrebbe funzionare anche al telefono: se un passo si capisce solo guardando, manca una parola.

Nel 1899 David Hilbert riscrive le regole di partenza della geometria per una telefonata così.

## section between
title: Che cosa vuol dire «fra»

Euclide usa spesso l’idea che un punto stia **fra** altri due, ma non dice mai che cosa significa. Si vede dalla figura.

Hilbert la mette fra le regole. Una dice: di tre punti su una retta, **uno e uno solo** sta fra gli altri due.

### explain
**Sulla retta**, trascina B oltre C. Adesso è C che sta fra gli altri due. Dovunque lo metti, uno dei tre sta sempre in mezzo.

**Sull’equatore** la regola cade. Da A a C si può andare passando da B, ma anche dall’altra parte, senza incontrarlo. Lo stesso vale per ognuno dei tre.

Quindi la regola non è un modo complicato di dire una cosa ovvia. Dice com’è fatta una retta: **non si richiude**.

### more
Le altre regole su «fra» sono semplici. Se B sta fra A e C, sta anche fra C e A. Fra due punti ce n’è sempre un altro. E oltre un punto ce n’è sempre un altro ancora.

Da queste segue che fra due punti i punti sono infiniti: se ce n’è uno, ce n’è uno anche fra lui e il primo, e così via.

## scene line
title: Retta

Trascina B lungo la retta.

## scene ring
title: Equatore

Trascina B lungo l’equatore. Puoi girare la sfera.

## question on-the-equator
yes: Sì, sempre una sola
no: No

Tre città stanno sull’equatore, in punti diversi. Si può dire quale delle tre sta **fra** le altre due?

### answer
No. Su un cerchio si può andare nei due versi, e ognuna può trovarsi in mezzo.

## section entering
title: Una retta entra in un triangolo

Una retta entra in un triangolo dal lato AB, nel punto D. Non passa per nessuno dei tre vertici.

Che cosa deve succedere, per forza?

### explain
Trascina G per girare la retta, e D per spostare l’ingresso. La retta esce sempre, da BC oppure da AC. Se passa proprio per C, è il caso che abbiamo escluso.

Sembra troppo ovvio per dirlo. Eppure prova a ricavarlo dai cinque postulati di Euclide: parlano di rette, cerchi, angoli retti, ma nessuno dice che un triangolo ha un dentro e un fuori.

Hilbert lo mette fra gli assiomi, e dà il merito a Moritz Pasch, che l’aveva studiato nel 1882. Da qui dimostra che ogni retta divide il piano in due parti.

## question way-out
always: Esce da uno, e uno solo, degli altri due lati
may-stop: Può anche non uscire
all-three: Può toccare tutti e tre i lati

Una retta entra dal lato AB, senza passare per i vertici. Come esce?

### answer
Da uno, e uno solo, degli altri due lati. Che ne esca è un assioma di Hilbert; che non li tagli tutti e due si dimostra.

## section things
title: Punti, rette, e nient’altro

Euclide comincia spiegando che cos’è un punto: «ciò che non ha parti». Hilbert no. Parla di tre sistemi di cose, che chiama punti, rette e piani, e non dice che cosa sono.

### explain
Sembra una rinuncia. È il contrario: dice che **conta solo come stanno fra loro**.

Non c’è bisogno di sapere che cos’è un punto per usare la regola «per due punti passa una retta sola». E la definizione di Euclide, nelle dimostrazioni di queste lezioni, non è mai servita.

C’è anche un guadagno. Se una dimostrazione usa solo le regole, vale per **qualunque** cosa le rispetti. Nel disco abbiamo chiamato «rette» degli archi: per chi segue le regole, lo sono davvero.

## section groups
title: Cinque gruppi

Gli assiomi di Hilbert sono divisi in cinque gruppi. Ognuno si occupa di una cosa sola. Mettiamoli accanto ai postulati di Euclide.

### explain
**1. Appartenenza.** Quali punti stanno su quali rette. Per due punti passa una retta, e una sola. È il primo postulato, e in più c’è scritto «una sola».

**2. Ordine.** Che cosa vuol dire «fra», e la retta che entra nel triangolo. In Euclide non c’è. Qui sta anche una parte del secondo postulato: oltre un punto, sulla retta, ce n’è sempre un altro.

**3. Parallele.** Per un punto fuori da una retta passa una parallela, e una sola. Prende il posto del quinto postulato.

**4. Congruenza.** Segmenti e angoli si possono riportare altrove, in un modo solo. Cose uguali a una stessa cosa sono uguali fra loro, e sommando segmenti uguali si ottengono segmenti uguali: erano nozioni comuni di Euclide. E c’è quasi tutta la I.4.

**5. Continuità.** Facendo tanti passi uguali, prima o poi si supera qualunque punto. Ha il nome di Archimede.

### more
Manca un gruppo sui cerchi, e non è una dimenticanza. Per Hilbert il cerchio è una definizione: tutti i punti alla stessa distanza da un centro. Il compasso non serve fra le regole, perché a riportare le lunghezze ci pensa il quarto gruppo.

Nel piano bastano questi. Per lo spazio, nel primo gruppo ci sono anche gli assiomi sui piani. C’è un teorema che ha bisogno proprio di loro, oppure di tutto il quarto gruppo: è quello di [Desargues](#/desargues/why-space).

## section now-theorems
title: Che cosa cambia posto

Alcune cose che Euclide chiedeva come postulati, Hilbert le dimostra. E una che Euclide dimostrava diventa un assioma.

### explain
**La I.4.** Euclide la dimostrava appoggiando un triangolo sull’altro, e abbiamo visto [perché non va bene](#/i4/critical-note). Hilbert ne prende una parte come assioma: due lati e l’angolo fra loro fissano gli altri due angoli. Che fissino anche il terzo lato, lo dimostra.

**La parallela.** L’assioma dice che ce n’è una, e una sola. Hilbert nota che la prima metà si ricava dagli altri gruppi, come nella I.31. Quella che serve davvero è la seconda: «una sola».

**E gli angoli retti?** A te la risposta.

## question right-angles
axiom: È ancora un assioma
theorem: È un teorema
definition: È una definizione

«Tutti gli angoli retti sono uguali» è [il quarto postulato di Euclide](#/foundations/postulate-4). Che cosa diventa con Hilbert?

### answer
Un teorema. Si dimostra con i gruppi dell’appartenenza, dell’ordine e della congruenza. Hilbert scrive che Euclide, secondo lui, sbagliava a metterlo fra gli assiomi.

## section proof
title: Il triangolo equilatero, senza cerchi

La prima proposizione di Euclide aveva [un buco](#/i1/critical-note): niente garantiva che i due cerchi si incontrassero. Rifacciamola usando solo due mosse: riportare un segmento e riportare un angolo.

### explain
Così non c’è nessun incontro da garantire. Ogni punto nasce perché una regola dice che c’è.

Il prezzo è che la costruzione è più lunga, e che si appoggia a Pitagora, che in Euclide arriva quarantasei proposizioni dopo. Non è un circolo vizioso: Hilbert arriva a Pitagora senza passare dalla I.1.

Trascina A e B: funziona con ogni base.

## step diagonal
title: Una diagonale

In M riporta un angolo retto, e sul suo lato riporta MP uguale ad MA. Il triangolo AMP ha due lati uguali e un angolo retto fra loro. Per Pitagora, il quadrato su AP è **due** volte il quadrato su MA.

### explain
Se MA è lungo 1, AP è lungo √2. È la diagonale di un quadrato.

E il punto a metà, M, come si trova? Con le stesse due mosse. Costruisci due segmenti uguali e paralleli, uno da A e uno da B, da parti opposte della retta AB: la linea che unisce le loro punte taglia AB a metà.

## step longer
title: Una diagonale più lunga

Sulla retta AB, da M, riporta MS uguale ad AP. Anche il triangolo PMS è rettangolo. Il quadrato su PS è un quadrato su MA, più due: in tutto **tre**.

### explain
Con MA lungo 1, i lati corti sono 1 e √2, quindi PS è lungo √3. Ogni volta la diagonale nuova aggiunge un quadrato.

## step tip
title: La punta

Sulla perpendicolare in M riporta MC uguale a PS. C è la punta del triangolo.

### explain
Il segmento PS era storto rispetto alla base. Lo abbiamo raddrizzato, riportandolo sulla perpendicolare.

Nella costruzione di Euclide, C era il punto d’incontro di due cerchi. Qui esiste perché un segmento si può sempre riportare.

## step equilateral
title: I tre lati sono uguali

Il triangolo AMC è rettangolo in M. Il quadrato su AC è un quadrato su MA, più tre: in tutto **quattro**. Anche il quadrato su AB è quattro volte quello su MA, perché AB è il doppio di MA. Quindi AC = AB, e per lo stesso motivo BC = AB.

### explain
È lo stesso triangolo della I.1, con la stessa base. È cambiato solo quello che gli sta sotto: nessun cerchio, e nessun «si vede».

## section continuity
title: Si può fare tutto senza compasso?

No. Il triangolo equilatero si può fare solo riportando segmenti e angoli. Altre costruzioni con il compasso, con queste due mosse, non riescono.

### explain
Hilbert dà un esempio: un triangolo rettangolo con il lato lungo 1 e un lato corto √2 − 1. Con il compasso si costruisce. Riportando segmenti e tracciando rette, no.

Quindi il buco della I.1 non si chiude da solo: che due cerchi si incontrino, in generale, i cinque gruppi non lo garantiscono. Se vuoi il compasso, devi aggiungere una regola che lo dica.

**E l’assioma di Archimede?** L’abbiamo già usato senza nominarlo: nella [fila di triangoli](#/at-most-180/proof/long-row), quando una differenza piccolissima, sommata tante volte, superava ogni lunghezza. Max Dehn, su suggerimento di Hilbert, mostrò che quel teorema non si può dimostrare senza.

### more
Hilbert aggiunge un’osservazione a parte, l’*assioma di completezza*: ai punti, alle rette e ai piani non se ne possono aggiungere altri senza rompere qualche regola. Con questo assioma i punti di una retta corrispondono ai numeri reali, uno a uno, e non ci sono buchi.

## section held-together
title: Regole che stanno in piedi

Scritte le regole, Hilbert si fa due domande. Possono contraddirsi? E ce n’è una di troppo, che si può ricavare dalle altre?

### explain
Risponde con lo strumento della lezione [Perché ci si può fidare](#/consistency): costruisce un modello.

**Non si contraddicono**, se non si contraddice l’aritmetica. Nel modello i punti sono coppie di numeri.

**«Una sola parallela» non è di troppo.** Dentro una sfera fissa costruisce un mondo in cui valgono tutte le altre regole, e quella no.

**Nemmeno la regola presa dalla I.4 è di troppo.** Cambia il modo di misurare le lunghezze, un po’ come nella [città a isolati](#/i4/taxicab), e tutte le altre reggono tranne lei.

### more
*Storia documentata.* Il lavoro uscì nel giugno del 1899, per l’inaugurazione a Gottinga del monumento a Gauss e a Weber.

Duemila anni dopo Euclide, l’idea è la stessa: poche regole dichiarate, e tutto il resto dimostrato. È cambiato quanto siamo severi nel dire che le abbiamo dette tutte.

## section round-table
title: Dove lo ritrovi

Tre amici si siedono su una panchina: uno sta in mezzo. Poi si spostano a un tavolo rotondo.

### explain
Chiediti ogni volta su quale delle due cose stai ragionando: una fila o un giro. Le fermate di una linea che va da un capo all’altro hanno un «fra». Quelle di una linea circolare no.

Da telefono, la differenza bisogna dirla. È tutto qui il lavoro di Hilbert: dire quello che si vedeva.

## question who-is-between
middle: Quello che stava in mezzo sulla panchina
nobody: Nessuno, oppure ognuno dei tre

Tre amici sono seduti a un tavolo rotondo. Chi sta fra gli altri due?

### answer
Nessuno più degli altri: ognuno ha gli altri due ai suoi lati. «Uno e uno solo sta in mezzo» vale per la panchina, non per il tavolo.
