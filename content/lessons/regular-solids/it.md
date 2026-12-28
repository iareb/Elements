<!--
Testo italiano della lezione sui solidi regolari. Ogni blocco comincia con "## <tipo> <id>", come
in lesson.yaml.
-->

# Solo cinque

## entry regular-solid
title: Solido regolare
search: solidi platonici; poliedro regolare; tetraedro; cubo; ottaedro; dodecaedro; icosaedro

Un solido senza rientranze, con le facce tutte uguali e regolari, e con lo stesso numero di facce attorno a ogni vertice.

## entry only-five
title: I solidi regolari sono cinque
search: solidi platonici; cinque solidi; poliedri regolari; tetraedro; cubo; ottaedro; dodecaedro; icosaedro

Tetraedro, cubo, ottaedro, dodecaedro e icosaedro. Attorno a un vertice gli angoli delle facce fanno meno di 360°, e ci sono solo cinque modi di riuscirci.

## given regular
title: il solido è regolare

Le facce sono poligoni regolari uguali, e attorno a ogni vertice ce ne sono altrettante.

## assumption less-than-a-turn
title: Attorno a un vertice, meno di 360°

Gli angoli delle facce che si incontrano in un vertice di un solido senza rientranze fanno insieme meno di un giro. È la proposizione XI.21 di Euclide.

## section situation
title: Situazione

Vuoi costruire un dado di cartone. Per essere giusto, nessuna faccia dev’essere diversa dalle altre, e nessun vertice neppure.

Il cubo va bene: sei quadrati uguali. Ma si può fare anche con triangoli? Con pentagoni? Quanti dadi diversi esistono?

### explain
Con le figure piane non c’è limite: un poligono regolare può avere 3 lati, 5, 17, 1000.

Verrebbe da pensare che con i solidi sia lo stesso. Prova a costruirne uno, partendo da un vertice solo.

## section corner
title: Attorno a un vertice

Tre triangoli uguali, appoggiati sul tavolo, si toccano in V. Fra il primo e l’ultimo resta un vuoto. Usa il cursore per piegarli finché il vuoto si chiude: è nata una punta.

### explain
Aggiungi una faccia, poi un’altra. Il vuoto si stringe, e la punta diventa più bassa.

Gira la figura con il dito per guardarla di lato. Il vuoto serve proprio a questo: **senza vuoto non c’è niente da chiudere**.

## section six
title: E con sei?

Un triangolo con i lati uguali ha angoli di 60°. Con cinque triangoli gli angoli fanno 300°, e il vuoto è di 60°: quanto un altro triangolo.

### explain
Rispondi prima di guardare. Poi prova a muovere il cursore.

## question six-triangles
taller: Una punta più alta
flat: Resta tutto piatto
closed: Una punta, ma chiusa dentro

Metti sei triangoli attorno a V. Che cosa viene?

### answer
Resta tutto piatto. Sei volte 60° fa 360°, un giro intero: il vuoto non c’è più, e non si può piegare niente. È un pavimento, non un solido.

## section statement
title: I cinque solidi regolari

Un solido è **regolare** se non ha rientranze, le facce sono poligoni regolari uguali, e attorno a ogni vertice ce ne sono altrettante. **Ne esistono solo cinque.**

### explain
Scegline uno sotto la figura, giralo, e aprilo con il cursore: vedi la forma da ritagliare per costruirlo.

- **Tetraedro**: 4 triangoli, 3 attorno a ogni vertice.
- **Cubo**: 6 quadrati, 3 attorno a ogni vertice.
- **Ottaedro**: 8 triangoli, 4 attorno a ogni vertice.
- **Dodecaedro**: 12 pentagoni, 3 attorno a ogni vertice.
- **Icosaedro**: 20 triangoli, 5 attorno a ogni vertice.

## scene tetrahedron
title: Tetraedro

Quattro triangoli.

## scene cube
title: Cubo

Sei quadrati.

## scene octahedron
title: Ottaedro

Otto triangoli.

## scene dodecahedron
title: Dodecaedro

Dodici pentagoni.

## scene icosahedron
title: Icosaedro

Venti triangoli.

## section proof
title: Perché non di più

Si guarda un vertice solo, e si prova un poligono alla volta. Il cursore piega le facce, se c’è posto.

### explain
Se le facce sono tutte uguali e i vertici anche, basta decidere due cose: quale poligono usare, e quanti metterne attorno a un vertice.

## step three-at-least
title: Almeno tre facce

Con due facce sole non si fa una punta. Piegandole si chiudono una sull’altra, come un libro. Ne servono **almeno tre**.

### explain
Prova con il cursore: alla fine le due facce coincidono, e dentro non resta spazio.

## step less-than-a-turn
title: Meno di un giro

Gli angoli attorno al vertice devono fare **meno di 360°**. Con 360° le facce coprono il tavolo e non si piegano. Con di più si accavallano.

### explain
Euclide lo dimostra per ogni solido senza rientranze, nella XI.21. Qui lo prendiamo da lui.

### more
Per facce uguali si vede così. Appoggia la punta sul tavolo, con il vertice in alto, e guardala dall’alto. Ogni angolo in V, visto da lì, sembra più grande di com’è, perché i lati sono inclinati e la loro ombra è più corta. Gli angoli delle ombre fanno un giro intero, 360°. Quelli veri sono più piccoli.

## step triangles
title: Con i triangoli: tre modi

L’angolo è di 60°. Tre triangoli fanno 180°, quattro fanno 240°, cinque fanno 300°. Sei fanno 360°, e sono troppi. Restano **tre modi**: tetraedro, ottaedro, icosaedro.

### explain
Viola con tre, oro con quattro, rosa con cinque. Chiudili insieme con il cursore: più sono i triangoli, più la punta è larga e bassa.

## step squares
title: Con i quadrati: un modo

L’angolo è di 90°. Tre quadrati fanno 270°: è l’angolo del **cubo**. Quattro fanno 360°, e restano piatti.

### explain
A sinistra tre quadrati, a destra quattro. Quando muovi il cursore, si piegano solo i tre.

## step pentagons
title: Con i pentagoni: un modo

L’angolo è di 108°, come abbiamo visto con [la stella](#/pentagon). Tre pentagoni fanno 324°: è il **dodecaedro**. Quattro farebbero 432°, più di un giro.

### explain
Il vuoto è di soli 36°. Per questo la punta del dodecaedro è così poco appuntita.

## step hexagons
title: Dagli esagoni in poi: nessuno

L’angolo dell’esagono è di 120°. Già tre fanno 360°, e restano piatti. Se i lati sono più di sei gli angoli sono ancora più larghi, e tre facce non ci stanno. Quindi i modi sono 3 + 1 + 1: **cinque in tutto**.

### explain
Tre è il minimo, e tre esagoni sono già troppi. Tutti i poligoni con più lati sono esclusi in un colpo solo.

## section not-enough
title: Che cosa non abbiamo detto

Questo solido ha sei facce, tutte triangoli con i lati uguali. Sono due tetraedri incollati. Eppure non è fra i cinque.

### explain
Conta quante facce si incontrano in ogni vertice. Comincia dalla punta in alto.

La dimostrazione, poi, dice che i modi sono **al massimo** cinque. Non dice che i cinque solidi si chiudono davvero: potrebbe andare storto l’ultimo pezzo. Per questo Euclide li costruisce uno per uno, dalla XIII.13 alla XIII.17. Noi abbiamo controllato con il calcolo quelli della figura.

## question why-not
faces: Le facce non sono regolari
corners: I vertici non sono tutti uguali
sides: Gli spigoli non sono tutti lunghi uguale

Perché questo solido non è regolare?

### answer
I vertici non sono tutti uguali. Nelle due punte si incontrano tre facce, negli altri tre vertici se ne incontrano quattro. Se bastasse avere facce regolari uguali, i solidi sarebbero più di cinque.

## section history
title: L’ultimo libro degli Elementi

*Storia documentata.* Gli *Elementi* di Euclide finiscono qui. Il Libro XIII costruisce i cinque solidi, li confronta, e si chiude con l’osservazione che non ce ne sono altri. L’argomento è quello degli angoli attorno a un vertice.

### explain
Un’antica nota dice che tre dei cinque, il cubo, il tetraedro e il dodecaedro, sono dei pitagorici. Gli altri due, l’ottaedro e l’icosaedro, sarebbero di Teeteto, un matematico vissuto un secolo prima di Euclide.

Si chiamano spesso «solidi platonici». Ma la stessa nota avverte che non sono di Platone.

## section football
title: Un pallone da calcio

Il pallone classico, a pezzi bianchi e neri, è fatto di esagoni e pentagoni. Attorno a ogni vertice ci sono due esagoni e un pentagono.

### explain
Non è un solido regolare, perché le facce sono di due tipi. Ma la regola del vertice vale lo stesso: gli angoli devono fare meno di 360°, altrimenti il pallone sarebbe piatto.

La figura ha le facce piane. Il pallone vero è gonfio, e ne riparliamo nella [prossima lezione](#/euler-formula).

## question gap

L’angolo dell’esagono è di 120° e quello del pentagono di 108°. Quanti gradi mancano per fare un giro, attorno a un vertice del pallone?

### answer
12 gradi: 120 + 120 + 108 fa 348, e 360 − 348 fa 12. Il vuoto è piccolo, e per questo il pallone è quasi rotondo.
