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

### explain
Dettare tutte e sei le misure sembra la scelta più sicura. Ma se una è un po’ sbagliata, non va più d’accordo con le altre, e il piastrellista non sa a quale credere.

Cerchiamo quindi un gruppo di misure piccolo, che però decida tutto il triangolo. Le altre devono venire da sole.

## section try-it
title: Provalo

Disegna un angolo su un foglio. Su un lato segna un punto a 4 centimetri dal vertice, sull’altro a 6 centimetri. Unisci i due punti: hai un triangolo.

Ora chiedi a un’altra persona di disegnarne uno, senza vedere il tuo. Puoi dirle solo tre cose: i due lati e quanto è aperto l’angolo.

### explain
Non far vedere il tuo disegno e non aggiungere altro, nemmeno «viene un po’ stretto». Il gioco è capire se le tre informazioni bastano davvero.

Di’ anche dove sta l’angolo: è quello fra i due lati che hai misurato. Sembra ovvio, ma più avanti vedremo che senza questa parola le cose cambiano.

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

### explain
Un triangolo ha tre lati, ma qui due sono già decisi. L’unica cosa che puoi ancora cambiare è l’apertura. Prova a fermarti due volte sulla stessa apertura: ritrovi lo stesso terzo lato.

È l’idea di tutta la lezione: due lati e l’angolo fra loro non lasciano più niente da scegliere.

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

### explain
Le parole «ciascuno a ciascuno» dicono come si abbinano i lati: AB con DE, e AC con DF. L’angolo giusto è quello in cui i due lati si toccano: in A nel primo triangolo, in D nel secondo.

Il secondo triangolo è costruito solo con quelle tre misure, prese dal primo. Il terzo lato e gli altri due angoli non li abbiamo copiati: vengono uguali da soli. È questo che il teorema regala: controlli tre cose e ne sai sei.

### more
Nei libri di scuola questo enunciato si chiama spesso *primo criterio di congruenza*.

## section proof
title: Perché vale

Euclide fa quello che avete fatto con i fogli: mette un triangolo sopra l’altro.

### explain
L’idea è seguire i vertici uno alla volta. Se il primo triangolo, appoggiato sul secondo, manda ogni vertice sul suo compagno, allora i due triangoli sono la stessa figura in due posti diversi.

Guarda a che cosa serve ogni dato: un lato mette a posto B, l’angolo e l’altro lato mettono a posto C.

## step givens
title: Che cosa sappiamo

Sappiamo che AB = DE, che AC = DF e che gli angoli in A e in D sono uguali. Del terzo lato, ancora niente.

### explain
Conviene sempre separare quello che sappiamo da quello che vogliamo. Sappiamo tre uguaglianze, segnate nella figura. Vogliamo le altre tre: BC con EF, e gli angoli che restano. Finché non le abbiamo dimostrate non possiamo usarle, anche se nel disegno si vedono.

## step lay
title: Uno sopra l’altro

Metti il triangolo ABC sopra DEF: A su D, e il lato AB lungo DE. Se serve ribaltalo, così C cade dalla stessa parte di F.

### explain
Mettere A su D e orientare AB lungo DE lascia ancora due possibilità. Uno specchio lungo DE lascia fermi D e la semiretta DE, ma sposta C dall’altra parte. Prevedi quale delle due semirette a distanza angolare α da DE può raggiungere F. Scegli il ribaltamento solo se C è dalla parte opposta.

### more
Il ribaltamento lo aggiungiamo noi: Euclide non ne parla. Trascina A oltre il lato BC e premi «Rivedi»: il triangolo si piega come una pagina.

## step first-side
title: B cade su E

AB e DE partono dallo stesso punto e vanno nella stessa direzione. Sono lunghi uguali, quindi finiscono nello stesso punto: B cade su E.

### explain
Servono tutte e due le cose: la stessa direzione e la stessa lunghezza. Se AB fosse più corto, B cadrebbe prima di E. Se fosse più lungo, lo supererebbe.

## step second-side
title: C cade su F

AC e DF fanno lo stesso angolo con DE e sono dalla stessa parte di DE grazie alla scelta del ribaltamento. Partono quindi lungo la stessa semiretta. Poiché AC e DF hanno anche la stessa lunghezza, C cade su F.

### explain
È qui che serve l’angolo. Il lato AB è già al suo posto: se l’angolo in A è uguale a quello in D, il secondo lato parte nella direzione giusta. Con un angolo più grande o più piccolo, AC finirebbe di fianco a DF.

Poi serve la lunghezza, come nel passo di prima.

## step third-side
title: Il terzo lato

B è su E, e C è su F. Fra due punti c’è un segmento solo, quindi BC ed EF sono lo stesso segmento: BC = EF.

### explain
È il punto della dimostrazione in cui otteniamo qualcosa di nuovo: del terzo lato non sapevamo niente. Non l’abbiamo misurato. Sappiamo dove sono i suoi estremi, e questo lo decide per intero.

Se fra due punti ci fossero due segmenti diversi, il ragionamento si romperebbe proprio qui.

### more
Che il segmento fra due punti sia uno solo, Euclide lo intende nel postulato 1.


## step all-the-rest
title: Tutto il resto

I tre vertici combaciano e i tre lati anche. Combaciano quindi anche gli altri due angoli: i due triangoli sono uguali in tutto.

### explain
Gli angoli sono fatti dai lati: se i lati si sovrappongono, si sovrappongono anche le aperture.

Quando usi questo teorema, abbina bene gli angoli. Sono uguali quelli che stanno di fronte a lati uguali: l’angolo in B è di fronte ad AC, l’angolo in E è di fronte a DF.

## section given-ray
title: Una direzione data

Su carta quadrettata parti da B. La semiretta BG va verso destra. Per trovare la direzione di BA vai di tre quadretti a destra e quattro in alto. Segna A a distanza 3 da B su quella direzione. L’angolo β è fissato dal disegno, senza arrotondarlo.

Il terzo vertice deve stare sulla semiretta BG e distare 2,65 da A. Prima di aprire la figura successiva, prova a cercarlo col compasso.

## section not-between
title: Perché «compreso»

L’enunciato vuole l’angolo **fra** i due lati. È una pignoleria, o senza quella parola non vale più?

### explain
Prova con il compasso. Disegna l’angolo β e il lato AB. Poi punta il compasso in A, con l’apertura uguale al secondo lato: l’arco taglia la base in due punti, C e D.

Che cosa manca, rispetto alla dimostrazione? L’angolo in B dice in che direzione va la base, ma non dove finisce. Il secondo lato può toccarla in due posti, e nessun dato sceglie fra i due.

### more
Non succede sempre. Se il secondo lato è più lungo di AB, sulla semiretta c’è un punto solo.

## question how-many
one: Uno solo
two: Due
many: Quanti ne voglio

Usa la semiretta BG e l’angolo della [figura precedente](#/i4/given-ray). AB misura 3 e il vertice cercato deve distare 2,65 da A. Quanti punti sulla semiretta soddisfano la richiesta?

### answer
Due: i triangoli ABC e ABD. AC e AD sono lunghi uguali, e l’angolo in B è lo stesso, ma BC è molto più lungo di BD. Quindi la parola «compreso» serve: due lati e un angolo qualsiasi non bastano.

## section critical-note
title: Nota critica

Spostare un triangolo e appoggiarlo su un altro sembra innocuo. Ma nessun postulato di Euclide dice che una figura si possa spostare, né che spostandola resti la stessa.


### explain
Perché è un problema? Perché una dimostrazione dovrebbe appoggiarsi solo su regole dette prima. Che spostando una figura le sue misure non cambino ci sembra ovvio, perché è così che si comportano gli oggetti di tutti i giorni. Ma è una proprietà dello spazio, e va detta. Più avanti in questa lezione vedrai una città in cui non vale.

**Come si fa oggi.** Si può mettere l’enunciato fra i punti di partenza. Hilbert prende come assioma che gli altri due angoli sono uguali, e da lì dimostra che è uguale anche il terzo lato. Petrunin prende come assioma l’enunciato intero. Le altre regole di Hilbert sono in [Gli assiomi di Hilbert](#/hilbert/groups).

E che cos’è, in fondo, spostare una figura? Bastano al massimo tre specchi: [Tre specchi bastano](#/three-mirrors).

### more
La nozione comune 4 permette di concludere che due figure che coincidono sono uguali. Per arrivare a farle coincidere, serve anche una regola che giustifichi lo spostamento.

## section other-spaces
title: In altri spazi

La dimostrazione usa movimenti che conservano lunghezze e angoli e l’unicità di ogni lato una volta fissati i suoi estremi. Sulla sfera scegli come lati gli archi più brevi fra vertici distinti e non opposti.

### explain
Per sapere se un teorema vale altrove non serve rifarlo da capo. Basta guardare che cosa usa la dimostrazione, e chiedersi se nel nuovo spazio c’è ancora. Qui c’è.

La somma degli angoli, invece, cambia da uno spazio all’altro.

### more
Sulla sfera confronta un punto all’equatore e il polo con la coppia dei due poli. Nel primo caso gli estremi fissano un arco più breve. Fra poli opposti ce ne sono infiniti. Se B ed E coincidono dopo lo spostamento, e così C e F, il passo sul terzo lato usa proprio il fatto che l’arco più breve fra gli estremi è unico. La figura esclude le coppie antipodali.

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

Torna alla [distanza del taxi](#/space/taxicab). Le lunghezze contano gli spostamenti orizzontale e verticale senza segno. Per gli angoli usiamo le aperture ordinarie del disegno sul piano. Con queste due convenzioni, vale ancora «lato, angolo, lato»?

### explain
I numeri nella figura sono distanze del taxi. DE, per esempio, è un isolato in orizzontale più uno in verticale: 2. BC è due isolati più due: 4.

Prova a ruotare di 45° un solo segmento orizzontale lungo 2. Dopo la rotazione le componenti orizzontale e verticale valgono entrambe √2, quindi la lunghezza del taxi diventa 2√2. Una traslazione, invece, mantiene le stesse componenti. I due triangoli disegnati sono un altro confronto: hanno i due lati richiesti di lunghezza 2, ma basi di lunghezza 4 e 2.

È proprio la proprietà che la nota critica chiedeva di dire apertamente.

### more
Hilbert usa un’idea simile: cambia il modo di misurare le lunghezze, e mostra che gli altri suoi assiomi valgono ancora e questo no. Quindi non si può ricavare da quelli. Come si controlla che nessuna regola sia di troppo: [Regole che stanno in piedi](#/hilbert/held-together).

## question third-side
equal: Per forza uguale
different: Può essere diverso

Nella città a isolati due triangoli hanno tutti e due un angolo retto fra due lati lunghi 2 isolati. Com’è il terzo lato?

### answer
Può essere diverso: nel primo triangolo è lungo 4, nel secondo 2. I due lati e l’angolo compreso sono uguali, ma non basta: in questa città «lato, angolo, lato» non vale.

## section again
title: Dove lo ritrovi

Torna al telefono. Il piastrellista vuole poche misure e nessun dubbio.

### explain
Per ogni gruppo di misure chiediti: con questi numeri il piastrellista potrebbe tagliare due triangoli diversi? Se la risposta è sì, manca qualcosa.

## question on-the-phone
angles: I tre angoli
two-sides: Due lati
between: Due lati e l’angolo fra loro

Che cosa gli detti?

### answer
Due lati e l’angolo fra loro: con queste tre misure la piastrella può essere fatta in un modo solo.

Con i soli tre angoli la forma è giusta, ma la grandezza no: una piastrella ingrandita ha gli stessi angoli. Con due lati soltanto, l’angolo può aprirsi quanto vuole.
