<!--
Testo italiano della lezione I.4. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
α, β e γ sono gli angoli in A, in B e in C, e quelli che sono uguali a loro.
-->

# Lato, angolo, lato

## entry side-angle-side
title: Lato, angolo, lato (I.4)
search: primo criterio di congruenza; criterio di congruenza; criteri di uguaglianza dei triangoli; LAL; due lati e l’angolo compreso; I.4

Se due triangoli hanno due lati uguali, ciascuno a ciascuno, e uguale l’angolo compreso fra quei lati, sono uguali in tutto: nel terzo lato e negli altri due angoli.

## given sides
title: i lati uguali

AB = DE e AC = DF.

## given angle
title: l’angolo uguale

L’angolo in A è uguale all’angolo in D.

## assumption superposition
title: le figure si possono spostare

Euclide sposta un triangolo e lo mette sull’altro. Che si possa fare, e che spostandolo resti lo stesso, lo usa senza enunciarlo.

## section situation
title: Situazione

Si è rotta una piastrella a forma di triangolo. Il piastrellista è al telefono e aspetta le misure per tagliarne una uguale.

Un triangolo ha tre lati e tre angoli: sei misure. Ogni misura in più è un’occasione per sbagliare. Quante ne bastano, e quali?

## section try-it
title: Provalo

Disegna un angolo su un foglio. Su un lato segna un punto a 4 centimetri dal vertice, sull’altro a 6 centimetri. Unisci i due punti: hai un triangolo.

Ora chiedi a un’altra persona di disegnarne uno, senza vedere il tuo. Puoi dirle solo tre cose: i due lati e quanto è aperto l’angolo.

## question same-triangle
always: Sì, sempre
lucky: Solo se c’è fortuna
never: No

Ritagliate i due triangoli e metteteli uno sopra l’altro. Combaciano?

### answer
Sì, sempre. A volte uno dei due va ribaltato, perché l’altra persona può aver messo i lati al contrario. Resta qualche piccolo scarto: disegnare e ritagliare non è mai preciso.

Nessuno ha misurato il terzo lato, eppure viene uguale. Perché?

## section opening
title: Come un compasso

Due aste sono fissate in A, come quelle di un compasso. Le loro lunghezze, AB e AC, non cambiano. Trascina C e guarda il terzo lato, BC.

Finché non decidi l’apertura, il terzo lato può avere tante lunghezze diverse. Deciso l’angolo in A, ne resta una sola.

### more
Che a un angolo più aperto corrisponda un terzo lato più lungo, Euclide lo dimostra nella I.24.

## question wider
shorter: Si accorcia
same: Resta uguale
longer: Si allunga

Apri di più l’angolo in A. Che cosa succede al terzo lato?

### answer
Si allunga. È più lungo quando le due aste sono quasi una di seguito all’altra, più corto quando sono quasi chiuse.

## section statement
title: Enunciato

Se due triangoli hanno due lati uguali, ciascuno a ciascuno, e uguale l’angolo **compreso** fra quei lati, sono uguali in tutto: nel terzo lato e negli altri due angoli.

Nella figura AB = DE, AC = DF, e gli angoli in A e in D sono α. Trascina i punti: anche il terzo lato resta uguale, BC = EF.

### more
Il secondo triangolo è costruito solo con quelle tre misure prese dal primo. Il terzo lato e gli altri due angoli non li abbiamo copiati: vengono uguali da soli.

Nei libri di scuola questo enunciato si chiama spesso *primo criterio di congruenza*.

## section proof
title: Perché vale

Euclide fa quello che avete fatto con i fogli: mette un triangolo sopra l’altro.

## step givens
title: Che cosa sappiamo

Sappiamo che AB = DE, che AC = DF e che gli angoli in A e in D sono uguali. Del terzo lato, ancora niente.

## step lay
title: Uno sopra l’altro

Metti il triangolo ABC sopra DEF: A su D, e il lato AB lungo DE. Se serve ribaltalo, così C cade dalla stessa parte di F.

### more
Il ribaltamento lo aggiungiamo noi: Euclide non ne parla. Trascina A oltre il lato BC e premi «Rivedi»: il triangolo si piega come una pagina.

## step first-side
title: B cade su E

AB e DE partono dallo stesso punto e vanno nella stessa direzione. Sono lunghi uguali, quindi finiscono nello stesso punto: B cade su E.

## step second-side
title: C cade su F

Gli angoli in A e in D sono uguali, quindi anche AC si appoggia lungo DF. E AC è lungo come DF, quindi C cade su F.

## step third-side
title: Il terzo lato

B è su E, e C è su F. Fra due punti c’è un segmento solo, quindi BC ed EF sono lo stesso segmento: BC = EF.

### more
Che il segmento fra due punti sia uno solo, Euclide lo intende nel postulato 1.

Nel testo greco c’è anche una frase che lo ricorda, ma per gli studiosi è un’aggiunta di altri, finita nel testo più tardi.

## step all-the-rest
title: Tutto il resto

I tre vertici combaciano e i tre lati anche. Combaciano quindi anche gli altri due angoli: i due triangoli sono uguali in tutto.

## section not-between
title: Perché «compreso»

L’enunciato vuole l’angolo **fra** i due lati. È una pignoleria, o senza quella parola non vale più?

### more
Prova con il compasso. Disegna l’angolo β e il lato AB. Poi punta il compasso in A, con l’apertura uguale al secondo lato: l’arco taglia la base in due punti, C e D.

Non succede sempre. Se il secondo lato è più lungo di AB, sulla semiretta c’è un punto solo.

## question how-many
one: Uno solo
two: Due
many: Quanti ne voglio

Di un triangolo conosci due lati e un angolo: AB è lungo 3, AC è lungo 2,65 e l’angolo in B misura circa 53°. Quell’angolo non sta fra AB e AC. Quanti triangoli diversi puoi fare?

### answer
Due: ABC e ABD. AC e AD sono lunghi uguali, e l’angolo in B è lo stesso, ma BC è molto più lungo di BD. Quindi la parola «compreso» serve: due lati e un angolo qualsiasi non bastano.

## section critical-note
title: Nota critica

Spostare un triangolo e appoggiarlo su un altro sembra innocuo. Ma nessun postulato di Euclide dice che una figura si possa spostare, né che spostandola resti la stessa.

Per Heath, Euclide usava questo metodo controvoglia: dove poteva, lo evitava.

### more
La nozione comune 4, «cose che coincidono sono uguali», sembra messa lì apposta per giustificarlo. Per Heath, però, è più probabile che l’abbia aggiunta qualcun altro.

L’obiezione è vecchia. Nel 1557 Jacques Peletier osservava che, se bastasse sovrapporre le figure, tutta la geometria sarebbe piena di dimostrazioni così.

**Come si fa oggi.** Si può mettere l’enunciato fra i punti di partenza. Hilbert prende come assioma che gli altri due angoli sono uguali, e da lì dimostra che è uguale anche il terzo lato. Petrunin prende come assioma l’enunciato intero.

## section other-spaces
title: In altri spazi

La dimostrazione non usa mai il quinto postulato. Usa due cose: che una figura si possa spostare senza cambiarla, e che fra due punti ci sia un segmento solo.

### more
È il contrario di quello che succede alla somma degli angoli, che cambia da uno spazio all’altro.

Sulla sfera c’è un’eccezione da conoscere: fra due punti opposti, come i due poli, i percorsi più brevi sono infiniti. Nei triangoli di questa figura non capita, perché due vertici non sono mai opposti.

Che cosa resta vero sulla sfera, e che cosa no: [Euclide sulla sfera](#/euclid-on-the-sphere/what-stays); nel piano iperbolico: [Euclide nel piano iperbolico](#/euclid-in-the-hyperbolic-plane/up-to-28).

## scene disk
title: Disco

È una mappa del piano iperbolico. I due triangoli non sembrano uguali, perché vicino al bordo la mappa rimpicciolisce. Le misure però dicono che BC = EF.

## scene sphere
title: Sfera

I lati sono archi di cerchi massimi. Trascina i vertici: BC ed EF restano uguali.

## question still-true
both: Vale in tutti e due
disk-only: Vale solo nel piano iperbolico
none: Non vale in nessuno dei due

«Lato, angolo, lato» vale anche nel piano iperbolico e sulla sfera?

### answer
Vale in tutti e due. Anche lì una figura si può spostare senza cambiarla. Scegli lo spazio qui sopra e controlla.

## section taxicab
title: Con la distanza del taxi

Torna nella città a isolati, dove una distanza è la somma di quanto ti sposti in orizzontale e in verticale. Vale ancora «lato, angolo, lato»?

### more
I numeri nella figura sono distanze del taxi. DE, per esempio, è un isolato in orizzontale più uno in verticale: 2. BC è due isolati più due: 4.

Che cosa si rompe? In questa città non puoi girare una figura come vuoi. Se giri il primo triangolo di 45°, i suoi lati cambiano lunghezza. E allora metterlo sopra l’altro non serve più.

Hilbert usa un’idea simile: cambia il modo di misurare le lunghezze, e mostra che gli altri suoi assiomi valgono ancora e questo no. Quindi non si può ricavare da quelli.

## question third-side
equal: Per forza uguale
different: Può essere diverso

Nella città a isolati due triangoli hanno tutti e due un angolo retto fra due lati lunghi 2 isolati. Com’è il terzo lato?

### answer
Può essere diverso: nel primo triangolo è lungo 4, nel secondo 2. I due lati e l’angolo compreso sono uguali, ma non basta: in questa città «lato, angolo, lato» non vale.

## section again
title: Dove lo ritrovi

Torna al telefono. Il piastrellista vuole poche misure e nessun dubbio.

## question on-the-phone
angles: I tre angoli
two-sides: Due lati
between: Due lati e l’angolo fra loro

Che cosa gli detti?

### answer
Due lati e l’angolo fra loro: con queste tre misure la piastrella può essere fatta in un modo solo.

Con i soli tre angoli la forma è giusta, ma la grandezza no: una piastrella ingrandita ha gli stessi angoli. Con due lati soltanto, l’angolo può aprirsi quanto vuole.
