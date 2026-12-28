<!--
Testo italiano della lezione I.32. Ogni blocco comincia con "## <tipo> <id>", come in lesson.yaml.
α, β e γ sono sempre gli angoli in A, in B e in C.
-->

# La somma degli angoli di un triangolo

## entry angle-sum
title: Somma degli angoli di un triangolo (I.32)
search: angoli di un triangolo; 180°; 180 gradi; due angoli retti; angoli interni; I.32

Nel piano euclideo i tre angoli interni di un triangolo, sommati, fanno 180°.

## entry exterior-angle
title: Angolo esterno di un triangolo (I.32)
search: angoli esterni; angoli interni e opposti; I.32

Nel piano euclideo, se si prolunga un lato di un triangolo, l’angolo esterno è uguale alla somma dei due angoli interni non adiacenti.

## choice parallel-branch
title: da che parte sta E

La parallela per C va da due parti. Si prende E dalla parte che entra nell’angolo ACD, così CE lo divide in due.

## section situation
title: Situazione

Stai preparando delle bandierine di carta, tutte a forma di triangolo ma una diversa dall’altra. Ognuna ha tre punte: alcune strette, altre larghe.

Se stacchi le tre punte di una bandierina e le metti una accanto all’altra, con i vertici nello stesso punto, quanto spazio occupano?

### explain
Una punta stretta e una larga occupano spazi molto diversi. E ogni bandierina ha le sue: sembra che il totale debba cambiare da una all’altra.

Prova a disegnare una bandierina con una punta molto larga. Che spazio resta per le altre due **insieme**? Potrebbero cambiare entrambe allo stesso modo, oppure una allargarsi e l’altra stringersi?

## section try-it
title: Provalo

Ritaglia un triangolo di carta, della forma che vuoi. Segna le tre punte con una crocetta e strappale. Poi accostale lungo il bordo di un foglio, senza sovrapporle, con i vertici nello stesso punto.

Prima di farlo, prova a prevedere il risultato.

### explain
La crocetta serve a riconoscere la punta vera. Dopo lo strappo ogni pezzo ha anche altri bordi, storti: quelli non contano. Contano solo i due bordi dritti che si incontrano nella crocetta.

Non importa quanto è grande il pezzo che strappi. Un angolo è l’apertura fra due lati, e resta la stessa anche se i lati sono più corti.

## question corners-together
full: Un giro completo
half: Mezzo giro: i bordi esterni stanno in linea retta
depends: Dipende dalla forma del triangolo

Che cosa formano le tre punte, accostate?

### answer
Mezzo giro, qualunque sia la forma del triangolo. Ripeti con una bandierina molto diversa: succede ancora. Può restare un piccolo scarto, perché strappare e accostare non è mai preciso.

Provare con qualche triangolo, però, non basta per dire che succede sempre. Per questo serve una ragione, e la lezione ci arriva.

## section to-the-drawing
title: Dal concreto al disegno

Ogni punta è un angolo del triangolo. Chiamiamo α quello in A, β quello in B e γ quello in C. Trascina i vertici: i tre angoli cambiano, la loro somma no.

### explain
Lascia B e C al loro posto. Avvicina A al punto di mezzo di BC. Quando è vicino alla base, α è quasi piatto.

Ora porta A a destra di C, un po’ più in alto. Abbassalo verso il prolungamento della base, sempre a destra di C. Questa volta è γ che si avvicina a 180°. Guarda α e β mentre lo fai.

Se un angolo aumenta, diminuisce la **somma** degli altri due. Non occorre che diminuiscano tutti e due.

Il disegno però fa vedere solo i triangoli che provi, e le misure sono arrotondate. Per dire «sempre» ci vuole una ragione che non dipenda dalla figura.

### more
α, β e γ si leggono alfa, beta e gamma: sono le prime lettere dell’alfabeto greco, usate spesso per gli angoli.

Un giro completo misura 360°, quindi mezzo giro misura 180°: è quello che hai visto con le punte di carta.

Se porti i tre vertici su una stessa retta il triangolo si schiaccia, e le misure si fermano.

## section statement
title: Enunciato

Nel piano euclideo i tre angoli interni di un triangolo, sommati, fanno 180°: α + β + γ = 180°.

Se si prolunga un lato, l’angolo esterno è uguale alla somma dei due angoli interni non adiacenti. Nella figura BC è prolungato fino a D, e δ = α + β.

### explain
Sono due frasi legate fra loro. In C l’angolo γ e l’angolo δ stanno uno accanto all’altro, e insieme fanno mezzo giro. Anche γ con α e β fa mezzo giro. Quindi δ vale proprio quanto α e β insieme.

La I.16 diceva soltanto che δ è maggiore di α e maggiore di β. Adesso sappiamo esattamente quanto vale.

Una conseguenza facile: in un triangolo non possono esserci due angoli retti. Da soli farebbero già 180°, e per il terzo non resterebbe niente.

### more
Euclide non usa i gradi: dice che i tre angoli insieme valgono due angoli retti. E mette per primo l’angolo esterno, perché nella sua dimostrazione la somma viene da lì.

δ si legge delta.

## section missing-angle
title: L’angolo che manca

Se conosci due angoli di un triangolo, il terzo è obbligato. Trascina i vertici per cambiare il triangolo, poi calcola γ, l’angolo con il punto interrogativo.

### explain
«Obbligato» vuol dire che non puoi sceglierlo. Se due triangoli hanno due angoli uguali, hanno uguale anche il terzo, anche se uno è piccolo e l’altro enorme.

Gli angoli, da soli, non dicono quanto è grande il triangolo. Dicono solo che forma ha.

## question third-angle

In questo triangolo α misura {BAC} e β misura {ABC}. Quanto misura γ?

### answer
I tre angoli fanno 180°, quindi γ = 180° − α − β, cioè {ACB}. I valori sono arrotondati al grado, perciò la tua risposta può differire di 1.

## section proof
title: Perché vale

La dimostrazione di Euclide porta α e β accanto a γ, come hai fatto con le punte di carta. Per farlo usa una parallela.

### explain
Con la carta le punte si strappano e si spostano. In una dimostrazione non si strappa niente: bisogna *ritrovare* α e β vicino a γ, cioè mostrare che lì ci sono due angoli uguali a loro.

La parallela serve a questo. Porta la direzione di AB fino in C, e con la direzione porta gli angoli.

## step extension
title: Prolunga un lato

Prolunga BC oltre C, fino a D. Fra CA e il prolungamento si forma l’angolo esterno ACD, che nella figura è δ.

### explain
Il prolungamento prepara il posto. In C l’angolo del triangolo occupa solo una parte del mezzo giro dalla parte di A rispetto alla retta BD. La parte che avanza è ACD. È lì che cercheremo gli altri due angoli.

## step parallel
title: Traccia la parallela

Per C traccia la parallela ad AB. Scegli E dentro ACD. CE divide δ in ACE ed ECD.

### explain
Perché proprio AB? È il lato che tocca entrambi gli angoli che vogliamo ritrovare in C. Fai scorrere la costruzione e fermati quando la parallela si vede da entrambe le parti di C. Quale dei due tratti entra in δ?

La I.31 ci permette di **tracciare** la parallela. Per dire che gli angoli sono **uguali** servirà un altro risultato, la I.29.

### more
Parti da B e vai in C, poi da C vai in A. Il primo passo ha il verso di CD, il secondo quello di CA. Ripeti i due passi partendo da C. Ti sposti nella direzione da B ad A, fra i due lati dell’angolo ACD. Su questa semiretta scegli E.

### acts
- Cerca δ fra CA e CD.
- Quale tratto entra in δ, CH o CE?
- Tieni CE. Divide δ in due angoli.

## step alternate-angles
title: Gli angoli alterni

AC taglia le due parallele AB e CE. Gli angoli BAC e ACE stanno fra le parallele, da parti opposte di AC: sono angoli alterni, quindi sono uguali. Per questo ACE è un altro α.

### explain
Segui con il dito il percorso da B ad A, da A a C e da C a E. Forma una specie di Z, anche quando la capovolgi. AC unisce le due parallele. I due angoli nelle pieghe della Z sono uguali.

È la I.29. Qui entra in gioco il quinto postulato. Abbiamo usato la I.31 per costruire la parallela, ora la I.29 per riconoscere una copia di α.

## step corresponding-angles
title: La seconda coppia

Anche BD taglia le due parallele. L’angolo ECD, esterno, è uguale ad ABC, interno e opposto dalla stessa parte. Per questo ECD è un altro β.

### explain
Segui il tratto evidenziato da B a D. Le semirette BA e CE puntano nello stesso verso. La I.29 dice che gli angoli corrispondenti sono uguali. Se fai scivolare l’angolo ABC lungo BD fino a portare B su C, arriva su ECD.

Non confondere le due coppie. Per α la retta che taglia è AC, per β è BD.

## step exterior-angle
title: L’angolo esterno

ACE ed ECD insieme formano ACD. Il primo è uguale ad α, il secondo a β: quindi δ = α + β, come dice l’enunciato.

### explain
I due pezzi riempiono tutto l’angolo ACD, senza buchi e senza sovrapporsi: CE sta in mezzo. Per questo si possono sommare.

Metà del lavoro è fatta. I due angoli lontani, quello in A e quello in B, adesso stanno insieme in C.

## step sum
title: La somma

Aggiungi γ da tutte e due le parti: δ + γ = α + β + γ. Ma δ e γ, uno accanto all’altro sulla retta BD, fanno 180°. Quindi α + β + γ = 180°.

### explain
Parti da CB e gira dalla parte di A fino a CD. Intorno a C incontri prima γ, poi α, poi β. Hai fatto mezzo giro. Trascina A dall’altra parte di BD e ripeti il percorso.

Non abbiamo usato nessuna misura, né la forma del triangolo. Per questo il risultato vale per tutti.

### more
Adesso in C ci sono tutti e tre gli angoli, γ, α e β, accostati lungo BD: proprio come le punte di carta lungo il bordo del foglio.

Nel testo di Heath, in questo punto, il richiamo è solo alla I.13. La nozione comune 2, «uguali aggiunti a uguali», l’abbiamo indicata noi.

## section pythagoreans
title: La strada dei pitagorici

*Storia documentata.* Proclo riporta una testimonianza di Eudemo che attribuisce ai pitagorici questa dimostrazione. La testimonianza ci è arrivata. Chi abbia scoperto per primo il teorema resta incerto.

Traccia per A la parallela a BC. Accanto ad α compaiono un angolo uguale a β e uno uguale a γ, perché sono angoli alterni. I tre angoli in A formano mezzo giro, quindi 180°: sono le tre punte di carta, accostate lungo un bordo dritto.

### explain
È la stessa idea vista da un altro vertice. Euclide porta due angoli in C, qui se ne portano due in A. La parallela questa volta è alla base, e non serve prolungare nessun lato.

I due angoli nuovi stanno ai lati di α: β verso D, γ verso E. In mezzo c’è α, che non si è mosso.

Quale strada è migliore? Questa è più corta. Quella di Euclide dà in più l’angolo esterno.

### more
Anche questa strada passa per una parallela e per la I.29, quindi per il quinto postulato.

Per Heath, oltre questa testimonianza di Eudemo, non si può risalire con sicurezza.

## section other-spaces
title: In altri spazi

La dimostrazione usa una parallela e il quinto postulato. Dove il quinto postulato non vale, può cambiare anche il risultato.

### explain
Trascina i vertici in tutti e tre gli spazi e guarda la somma. Nel piano non si muove. Negli altri due cambia insieme al triangolo.

È una differenza grande. Nel piano due angoli bastano per avere il terzo. Sulla sfera e nel disco no: bisogna sapere anche quanto è grande il triangolo.

### more
**Quanto cambia?** Dipende dalla grandezza del triangolo. Nel piano iperbolico quello che manca a 180° è proporzionale all’area; sulla sfera lo è quello che avanza. Per questo un triangolo tracciato in un cortile fa 180° per qualsiasi goniometro, anche se la Terra è quasi una sfera: rispetto alla Terra è piccolissimo.

**Che cosa stai guardando?** Un angolo si misura fra le direzioni in cui partono i due lati. Nel disco gli angoli che vedi sono quelli veri. La sfera invece è vista di fronte, e verso il bordo il disegno li deforma: fidati della misura.

**Dove si ferma la dimostrazione?** Sulla sfera due cerchi massimi distinti si incontrano sempre. Non puoi [tracciare la parallela](#/i32/proof/parallel) per C. Nel disco le parallele ci sono, ma [gli angoli alterni possono essere diversi](#/i27/in-the-disk). È il passo che usa la I.29 a venire meno.

**Di quanto supera 180°, o quanto gli manca?** Sulla sfera lo dice la formula di Girard: [Triangoli sulla sfera](#/spherical-triangles/statement). Nel piano iperbolico il difetto: [Triangoli iperbolici](#/hyperbolic-triangles/statement). Un numero solo li mette insieme: [La curvatura](#/curvature).

**Perché la sfera può superare 180°?** Nella geometria neutrale del piano si conserva il resto delle ipotesi e si lascia da parte il quinto postulato. Si dimostra ancora che la somma [non supera 180°](#/at-most-180). La prova usa anche il fatto che una retta si prolunga senza tornare su se stessa. Sulla sfera un cerchio massimo torna al punto di partenza. Ecco [il passo che cade](#/at-most-180/sphere-step).

## scene plane
title: Piano

I lati sono segmenti. La somma è sempre 180°.

## scene disk
title: Disco

È una mappa del piano iperbolico: i lati sono segmenti delle sue rette, e qui appaiono come archi. La somma è sempre minore di 180°. Porta i vertici verso il bordo e guarda quanto scende.

## scene sphere
title: Sfera

I lati sono archi di cerchi massimi. La somma è sempre maggiore di 180°. All’inizio gli angoli sono tutti e tre retti: dal polo all’equatore, un quarto di equatore, e ritorno.

## question on-a-ball
less: Minore di 180°
same: Uguale a 180°
more: Maggiore di 180°

Disegni un triangolo grande su un pallone, facendo ogni lato lungo il percorso più breve. La somma dei suoi angoli com’è?

### answer
Maggiore di 180°. Parti dal polo nord e scendi dritto fino all’equatore. Percorri un quarto di equatore, poi risali al polo. A ogni vertice l’angolo è retto: in tutto fanno 270°.

Scegli lo spazio qui sopra, trascina i vertici e confronta le somme.

## section reversed
title: La bandierina capovolta

Questa volta A è sotto la retta BD. L’angolo esterno ACD misura 128° e l’angolo in B misura 53°. Trova i due angoli interni che mancano e spiega come lo sai, senza usare il goniometro.

## question inside-c

Quanto misura γ, accanto all’angolo esterno?

### answer
Le semirette CB e CD sono opposte. I due angoli insieme formano mezzo giro, quindi γ misura 180° − 128° = 52°.

## question inside-a

Quanto misura α? Prova a ricavarlo direttamente dall’angolo esterno.

### answer
Per la I.32 l’angolo esterno è la somma degli angoli interni in A e in B. Togli i 53° di B dai 128° esterni. Restano 75° in A. Come controllo, 75° + 53° + 52° = 180°.

## question why-parallel
existence: Per C posso tracciare una parallela ad AB
transfer: Le rette parallele formano angoli alterni uguali con AC
straight: Due angoli adiacenti su una retta formano mezzo giro

Immagina di tracciare per C la parallela ad AB. Quale fatto ti permette di ritrovare proprio α in C?

### answer
La I.29 dà l’uguaglianza degli angoli alterni tagliati da AC. La I.31 ti permette solo di tracciare la parallela. Sulla sfera, invece, non potresti neppure tracciarla.

## section again
title: Dove lo ritrovi

Torna alle bandierine. Ne devi rifare una che si è strappata: due punte sono intere, la terza manca. Misuri le due che restano con il goniometro, e la terza la calcoli.

### explain
Conviene misurare con cura. Se sbagli di un grado una delle due punte, sbagli di un grado anche quella che calcoli.

C’è un modo per controllare: ritaglia la terza punta con l’angolo trovato, e accosta le tre punte lungo il bordo di un foglio.

## question new-pennant

Le due punte rimaste misurano 50° e 65°. Quanto misurava la terza?

### answer
180° − 50° − 65° = 65°. Non serve averla: la carta distesa è piatta, e nel piano euclideo due angoli bastano per conoscere il terzo.
