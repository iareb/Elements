# Hyperbolic geometry · Two kinds of parallels

[Review index](README.md) · [Italian lesson](../../../content/lessons/hyperbolic-parallels/it.md) · [Scenes and questions](../../../content/lessons/hyperbolic-parallels/lesson.yaml) · Baseline `a927ac2` · Levels 1–3 · 9 sections, 5 proof steps, 5 questions.

**Goal.** Distinguish a ray missing the wall from a whole line disjoint from it. Classify disjoint lines by ideal ends and test whether a constant offset can be straight.

## Meaning and questions

- `hyperbolic-parallels/situation` rotates a torch. A ray pointing away can miss the wall while the full line hits behind the observer. Ask the reader to turn around before declaring parallelism. Use an idealised infinite wall and ignore brightness.
- `hyperbolic-parallels/try-it` extends the pencils both ways. Ask for the number of disjoint **lines**, identifying opposite orientations. The disappearance of X alone cannot distinguish the limiting position from the interior of the fan. Provide one exact position of each type.
- `hyperbolic-parallels/two-kinds` names the two limiting lines through P. Each shares one ideal endpoint with AB. Through P there is one line towards each of I and J. A line through both would be AB itself. The dashed example shares neither. Retain the folded naming convention and label Saccheri's historical result separately.
- `hyperbolic-parallels/how-far` asks about constant separation. Compare KH with PQ in both views. PQ is a minimum only in the common-perpendicular case. In the asymptotic case positive distances can approach zero. The folded one-third estimate needs the small-distance condition and a unit step towards the shared end.
- `hyperbolic-parallels/angle` from P uses ray PQ and the ray towards I. Have the reader predict and compare θ at increasing distances. Reflection in PQ exchanges the two limiting directions and explains the half-angle. State the length scale before inverting the relationship. Keep the formula optional and define tanh or link its introduction.
- `hyperbolic-parallels/same-distance` asks whether the locus is a line. State a fixed **positive** distance on one side. Show the offset and the unique geodesic PE together. PQ = EF only checks the endpoints. Ask about a point between them.
- `hyperbolic-parallels/proof` uses three equal posts to decide the question without measuring the drawing. See below.
- `hyperbolic-parallels/proclus` identifies the bounded-distance assumption. Contrast a one-sided limit with a bound along the entire line. Keep the Clavius fold and the Wallis link. Check the historical wording against F-106–107 and distinguish a proof using an extra premise from a logical equivalence requiring both directions.
- `hyperbolic-parallels/rails` asks how many rails may be straight. Require equally long sleepers perpendicular to the first rail and extending to the same side. With one straight rail the second is an offset. Keep the physical analogy scoped to that construction.

## Proof audit

| Step | Action, warrant and test |
| --- | --- |
| `quadrilaterals` | Give H, G, M in order with G strictly between H and M. Erect three equal positive perpendicular segments on one side. Join KN and NL by postulate I. The two base angles in each quadrilateral are right by construction. |
| `diagonals` | In KHG and NGH match K ↔ N, H ↔ G, G ↔ H. Equal posts, common HG and equal included right angles by IV give KG = NH by I.4. Show the correspondence one triangle at a time. |
| `top-angles` | Match HKN to GNK. Use the posts, the previous diagonal equality and common KN for I.8. The summit angles HKN and KNG are equal. Mark them as a pair confined to this quadrilateral. |
| `acute` | KG partitions the convex quadrilateral. Sum the two strict triangle bounds and recombine the split angles. Subtract the two base right angles. Equal summits sharing less than 180° are each acute. Identify this use of the hyperbolic hypothesis. |
| `bend` | Repeat for G, M with their posts. The perpendicular through G separates H and M. The other posts stay on their respective sides by I.27, so K and L are on opposite sides of NG. If collinear, N lies between them. I.13 would require KNG + GNL = 180°, contradicting two acute angles. No equality between these two angles is needed. |

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| PA1 · High | The torch and the rotating line can give different answers. | Offer a ray pointing away whose reverse hits. Then provide secant, exact asymptotic and ultraparallel positions. Require a classification by common ideal ends after checking no finite crossing. |
| PA2 · High | “Towards the bottom” depends on orientation. A vanishing QB can return a straight angle with a right mark. | Identify the direction by the side containing the target line. Use the oriented tangent of AB at Q as in [D10](disk-angles.md). Test reflection and B = Q. |
| PA3 · High | The last contradiction needs betweenness. Positive height and distinct ordered feet are implicit. | State the givens, justify separation and compare unequal spacings. Ask which two summit angles have actually been proved equal. |
| PA4 · Medium | Only one limiting line appears in the half-angle scene. PQ also looks like a minimum in both distance views. | Show both limiting rays on request and mark θ on each. Label PQ as a reference value in the asymptotic case. Move K past P and predict KH. |
| PA5 · Medium | Zero offset is an exception to the lookup definition. The rail and Proclus conclusions can sound unconditional. | State positive distance and one side in both lookup and lesson. Ask what happens at distance zero and which assumption the historical argument adds. |

## Reproduce and retrieve

With default `kinds`, PQ ≈ 1.12493 and θ ≈ 35.975°. At distances 0.1, 1 and 3 expect approximately 84.3°, 40.4° and 5.7°. In disk coordinates A = (−0.4, 0), B = (0, 0), P = (0, 0.3) yields PQB = 180° despite the perpendicular, θ ≈ 56.602°. Moving B to (0.5, 0) and reflecting P across the diameter gives PQB = 90° with θ unchanged.

At default PQ ≈ 0.91833 in both distance views, KH ≈ 1.29145 for the ultraparallel and 0.42791 for the asymptotic case. The offset scene gives PQ = EF ≈ 1.14491. With equal spacing KNG and GNL both read about 58.394°. Supply H = (−0.26, −0.25) before the scene constraint. They become 72.794° and 58.394° with all three heights still 0.96808.

Trace F-48, F-53, F-105–107, F-109, V-53, V-62–63, V-67–68. Keep lookup targets `two-kinds`, `angle` and `same-distance`. Add a direct route back to the disk's ideal points.

## Independent task

«Due rette distinte non si incontrano. Da un punto della prima tracci un segmento perpendicolare a entrambe. Una terza retta ha invece un solo estremo ideale in comune con la prima. Quale coppia ha una distanza minima? Puoi usarla per costruire due binari sempre alla stessa distanza?»

Expect the common perpendicular to realise a positive minimum for the ultraparallel pair. The asymptotic pair has infimum zero without a minimum. Neither pair keeps the same separation. Prompt «Che cosa misuri mentre cammini?»
