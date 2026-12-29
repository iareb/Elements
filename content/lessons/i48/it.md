<!--
Testo italiano della lezione I.48, l’inverso del teorema di Pitagora. Ogni blocco comincia con
"## <tipo> <id>", come in lesson.yaml.
-->

# Dai lati all’angolo retto

## entry converse
title: Inverso del teorema di Pitagora (I.48)
search: Pitagora; inverso; angolo retto; triangolo rettangolo; 3 4 5; I.48

Se in un triangolo il quadrato su un lato è uguale ai quadrati sugli altri due, presi insieme, l’angolo fra questi due è retto.

## entry triples
title: Terna pitagorica
search: terne pitagoriche; 3 4 5; 5 12 13; numeri interi

Tre numeri interi positivi, come 3, 4 e 5, in cui il quadrato del maggiore è la somma dei quadrati degli altri due. Un triangolo con queste lunghezze ha un angolo retto.

## given squares
title: i quadrati

Un triangolo ABC, in cui il quadrato su BC è uguale ai quadrati su AB e su AC, presi insieme.

## section situation
title: Situazione

Vuoi segnare per terra un campo da gioco rettangolare. Gli angoli devono essere retti, ma la squadra che hai è troppo piccola per un campo intero.

Hai però una corda lunga.

### explain
La squadra piccola sembra bastare: la appoggi nell’angolo e prolunghi i lati. Ma un errore che sulla squadra non si vede, in fondo a un campo diventa un passo.

Serve un metodo che lavori in grande, con lati lunghi quanto il campo. Una corda può misurare lunghezze, non angoli. Bisogna quindi passare dalle une agli altri.

## section try-it
title: Provalo

Segna su uno spago dodici parti uguali, poi annodalo ad anello. Tienilo teso in tre punti, con due amici o con tre chiodini.

Fai un lato di 3 parti e quello accanto di 4.

### explain
Le parti devono essere uguali, ma non importa quanto sono lunghe: vanno bene un centimetro o un passo. Conta il numero di parti su ogni lato.

Tieni lo spago ben teso. Se un lato fa una pancia è più corto di quanto credi, e il triangolo cambia forma.

## question what-is-left

Quante parti restano per il terzo lato?

### answer
Ne restano 5: 12 − 3 − 4 = 5. Adesso appoggia l’angolo di un foglio sui tre angoli del triangolo. Su uno combacia.

## section cord
title: Il triangolo di spago

Questo è il triangolo di spago, con i lati di 3, 4 e 5 parti.

### explain
Quando i tre lati sono decisi il triangolo non può più cambiare forma. Puoi girarlo o capovolgerlo, ma gli angoli restano quelli. È la I.8: tre lati bastano.

Per questo tre lunghezze possono dirci qualcosa sugli angoli, anche senza goniometro.

### more
Prova 6, 8 e 10 oppure 5, 12 e 13. In entrambi i casi il quadrato del numero più grande è la somma degli altri due. Tre interi positivi con questa proprietà formano una **terna pitagorica**. Lo zero farebbe sparire un lato.

## question right-one

Uno dei tre angoli è retto. Qual è?

### answer
Quello in A, fra i lati di 3 e di 4. Sta di fronte al lato più lungo. E i quadrati tornano: 9 + 16 = 25.

## section open-and-close
title: Aprire e chiudere

Due lati sono lunghi 3 e 4, ma si aprono e si chiudono come un compasso. Trascina C: cambiano l’angolo in A e il quadrato su BC.

### explain
I due lati fissi non cambiano mai, e nemmeno i loro quadrati. Cambia solo l’apertura. Più apri, più il terzo lato si allunga, e il suo quadrato cresce.

A ogni apertura corrisponde quindi una sola area. Trascina C e fai una previsione. Dopo la risposta puoi continuare a muoverlo e confrontare le misure.

### more
Se il quadrato su BC è più grande di 25, l’angolo in A è ottuso. Se è più piccolo, è acuto. Lo dimostra Euclide nel Libro II.

## question twenty-five

I quadrati sui due lati fissi hanno area 9 e 16. Se il quadrato su BC ha area **esattamente** 25, quanti gradi misura l’angolo in A?

### answer
Misura 90° per la I.48, perché 9 + 16 = 25. Ora cerca quella posizione. Una lettura arrotondata a 25 può venire anche da un’apertura appena diversa da 90°.

## section statement
title: Enunciato

Se in un triangolo il quadrato su un lato è uguale ai quadrati sugli altri due, presi insieme, l’angolo fra questi due è retto.

### explain
Quello che sappiamo riguarda solo i lati. Quello che ricaviamo riguarda un angolo che non abbiamo misurato.

L’angolo retto sta sempre di fronte al lato più lungo, quello il cui quadrato è uguale agli altri due insieme. Nella figura quel lato è BC, e l’angolo è in A.

Prendi i lati 5, 6 e 8. Se ci fosse un angolo retto, 8 sarebbe l’ipotenusa e la I.47 imporrebbe 25 + 36 = 64. La somma invece è 61, quindi scartiamo l’ipotesi dell’angolo retto. Qui si usa la I.47 per assurdo.

### more
È il teorema di Pitagora letto al contrario. Là si parte dall’angolo retto e si arriva ai quadrati; qui si parte dai quadrati e si arriva all’angolo retto.

## section proof
title: Perché vale

L’idea è costruire un secondo triangolo, che l’angolo retto ce l’ha di sicuro, e scoprire che è uguale al primo.

### explain
Non possiamo usare Pitagora sul triangolo che abbiamo: vale solo se c’è un angolo retto, ed è proprio quello che non sappiamo.

Allora costruiamo un triangolo di confronto. Ha due lati uguali a quelli del primo, e in mezzo un angolo che facciamo retto noi. Su di lui Pitagora si può usare.

## step another-triangle
title: Un secondo triangolo

Da A alza la perpendicolare ad AC dalla parte opposta a B (I.11). Prolungala quanto basta per segnare AD = AB (I.3), poi unisci D con C.

### explain
Il lato AC serve a tutti e due i triangoli. AD è lungo come AB. Mancano da confrontare solo BC e DC.

Per ora sappiamo che DAC è retto perché l’abbiamo costruito così. BAC è l’angolo ancora da dimostrare.

## step same-squares
title: Quadrati uguali

AD e AB sono uguali, quindi anche i loro quadrati. Aggiungi a tutti e due il quadrato su AC: le somme restano uguali.

### explain
Due quadrati con il lato uguale sono uguali. Quello su AC è lo stesso per tutti e due i triangoli. Se a cose uguali aggiungi la stessa cosa, i totali restano uguali: è la seconda nozione comune.

I quadrati nella figura non ci sono, ma puoi immaginarli appoggiati sui lati.

## step pythagoras
title: Entra Pitagora

Nel triangolo DAC l’angolo in A è retto. Quindi il quadrato su DC è la somma dei quadrati su AD e su AC.

### explain
Qui l’angolo retto c’è, quindi il teorema di Pitagora si può usare. Il lato di fronte all’angolo retto è DC.

Per BAC l’angolo retto è ancora da dimostrare. Su BC sappiamo soltanto quello che ci è stato dato.

## step third-side
title: Il terzo lato

Anche il quadrato su BC vale quanto quelli su AB e AC: era il dato. Quindi i quadrati su BC e DC sono uguali, e BC = DC.

### explain
Metti in fila quello che sappiamo:

**Dal dato.** Il quadrato su BC è uguale ai quadrati su AB e AC, insieme.

**Da Pitagora.** Il quadrato su DC è uguale ai quadrati su AD e AC, insieme.

Le due somme sono uguali, quindi lo sono anche i quadrati su BC e DC. E due quadrati uguali hanno lati uguali: se un lato fosse più lungo, il suo quadrato sarebbe più grande.

## step so-right
title: Tre coppie di lati uguali

I due triangoli hanno tre coppie di lati uguali. La I.8 dà BAC = DAC. Sappiamo dalla costruzione che DAC è retto, quindi lo è anche BAC.

### explain
I tre lati si corrispondono: AB con AD, BC con DC, e AC con se stesso. L’angolo in A sta in tutti e due i triangoli di fronte al lato che abbiamo appena confrontato.

Se pieghi lungo AC, il triangolo DAC va a coprire BAC. La piega mostra la corrispondenza D con B, A con A e C con C.

## section two-ways
title: Andata e ritorno

Una frase vera, letta al contrario, può diventare falsa. Se piove la strada è bagnata; ma se la strada è bagnata, non è detto che piova.

Per questo il ritorno vuole una dimostrazione sua. Quella della I.48 si appoggia sull’andata: nel terzo passo usa proprio il teorema di Pitagora.

### explain
Le due proposizioni servono in momenti diversi. Se *sai* che l’angolo è retto, la I.47 ti fa trovare un lato. Se *vuoi sapere* se è retto, misuri i lati e usi la I.48.

Non è un giro vizioso usare l’andata per dimostrare il ritorno. L’andata è già dimostrata, e la usiamo su un altro triangolo.

Lo stesso cambio di direzione c’è fra [la I.27 e la I.29](#/i27/converse). Quale parte dall’uguaglianza degli angoli e quale parte dalle parallele?

E se l’angolo non è retto? C’è una correzione da fare, e si sa quanto vale: è il [teorema del coseno](#/cosines/statement).

## section whose
title: Il triangolo 3, 4, 5

Con uno spago puoi rifare il triangolo 3, 4, 5 in qualsiasi scala. Il conto 3 × 3 + 4 × 4 = 5 × 5 stabilisce l’angolo retto con la I.48.

### more
*Storia documentata.* Le tavolette babilonesi testimoniano calcoli con terne pitagoriche. Il [racconto storico](#/i47/whose) distingue questi calcoli da una dimostrazione generale.

## section again
title: Un angolo da controllare

Per sapere se due muri sono ad angolo retto basta un metro. Segna un punto su ciascun muro, misura quanto distano dall’angolo e quanto distano fra loro.

### explain
Per il triangolo di spago i lati erano 3, 4 e 5. Qui puoi scegliere due distanze qualsiasi, e calcolare quanto deve venire la terza.

Conviene prenderle lunghe. Un errore di mezzo centimetro pesa molto su un triangolo piccolo, poco su uno grande.

Con i muri veri tutte e tre le misure hanno un margine d’errore. Nei due quesiti qui sotto le distanze sono esatte.

## question true-corner

Su un muro segni un punto a 60 centimetri dall’angolo, sull’altro uno a 80. Se l’angolo è retto, quanti centimetri ci sono fra i due punti?

### answer
Ce ne sono 100: 60 × 60 + 80 × 80 = 3600 + 6400 = 10 000, cioè 100 × 100. È il triangolo 3, 4, 5, ingrandito venti volte.

## question exact-distances
hundred: Solo con 100 cm
hundred-one: Solo con 101 cm
both: In entrambi i casi

Ora conosci le tre distanze esatte. Due sono 60 e 80 cm. Con quale terza distanza puoi concludere che l’angolo è retto?

### answer
Con 100 cm, perché l’uguaglianza dei quadrati è il dato che permette di applicare la I.48. Con 101 cm, un angolo retto obbligherebbe ad avere 101² = 60² + 80² per la I.47. I due valori sono 10 201 e 10 000, quindi l’angolo non è retto.
