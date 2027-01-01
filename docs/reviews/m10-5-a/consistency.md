# Fifth postulate and curvature · Why the model can be trusted

[Review index](README.md) · [Italian lesson](../../../content/lessons/consistency/it.md) · [Scenes and questions](../../../content/lessons/consistency/lesson.yaml) · Baseline `636d888` · Levels 2–4 · 9 sections, 4 proof steps, 4 questions.

**Goal.** Explain how a model transfers a contradiction and what must be verified before that argument works. Keep the nine slips as a concrete translation the learner can check exhaustively.

## Meaning and questions

- `consistency/situation` needs the rule that a slip can be taken only once. Win as soon as any three held slips sum to 15. When all nine are taken without a win the game is drawn. Ask which moves remain legal after taking 2 and 5.
- `consistency/on-paper` moves T and K. The tangent at T makes KT perpendicular to OT. Turn both radii a quarter turn to obtain the tangent directions. Link the earlier [D10 construction](disk-angles.md). K = T would leave no circle, so keep the guard and an explanation.
- `consistency/dictionary` keeps the inner arc and changes its interpretation. Ask about a noncentral chord, then a diameter. Use the open diameter for a complete line. For angles compare tangents at an interior vertex. Distance needs at least one operational example or a link to the equal-step scene. Distances from a fixed interior point diverge towards the rim. The dictionary shown is an introduction to the model.
- `consistency/proof` must state the diameter case in the initial translation. Existence fulfils the literal first request. Uniqueness is additional. The four construction steps below treat the noncollinear branch.
- `consistency/the-others` asks where a circle's centre appears. Show both centres with distinct labels. For II and III identify the imported metric results before use. For IV compare measured angles via the tangent dictionary. For V link the strict-angle counterexample at `euclid-in-the-hyperbolic-plane/fifth-test` alongside the Playfair comparison. Preserve the fold about the scope of the calculation.
- `consistency/argument` asks where a contradiction would go. Translate a statement and its negation. An interpretation must preserve the rules, hypotheses and logical inferences, including the other background axioms. The lesson works through one geometric example. The full model theorem comes from F-54.
- `consistency/how-far` states the conditional correctly at first. Keep its direction explicit. The converse in F-54 needs a separate result. Independence requires a model satisfying the shared assumptions and failing V. The Hilbert arithmetic comparison is a second relative argument.
- `consistency/history` distinguishes the direction of the two historical constructions. Preserve the uncertainty about priority. Check the Lobachevsky, Beltrami and Hilbert claims under P5. Do not equate Hilbert's specific interpretation with every feature of the conformal disk.
- `consistency/same-game` asks for 8 given 2 and 5. Specify that it is still available. Map the diagonal both ways. Count all winning triples before claiming an exact match. The game has a reversible correspondence, whereas the disk argument just given needs one direction.

## Proof audit

| Step | Action, warrant and test |
| --- | --- |
| `partner` | Give distinct interior P and Q with O, P, Q noncollinear. The perpendicular at P meets the rim because P is inside. The perpendicular at T to OT meets OP since OP and OT have different directions. In right triangle OTR the altitude TP lands between O and R. The leg projection result from `i47/proof/left-side` gives OP·OR = OT². Since 0 < OP < OT, R is outside. |
| `centre` | R is on OP and Q is off it. Bisect PR and PQ, erect perpendiculars and use the Euclidean circumcentre argument for the noncollinear triple PQR. This is a Euclidean construction, so Euclidean intersection results are allowed. I.4 gives equal distances using the two half-segments, common perpendicular and right angles. If the centre coincides with a midpoint, that equality is immediate. Draw the circle with radius KP. |
| `crossing` | The circle through P and R crosses the rim by continuity. For midpoint M, subtract the two Pythagorean identities to cancel KM². Factor OM² − PM² using O, P, M, R in order. This gives OP·OR = OT² = OV². Substitute KP = KV, then I.48 makes OVK right. When K = M use OK = OM and KP = PM directly. No angle OMK exists then. |
| `only-one` | Introduce a candidate centre L before using any property of K. Prove that L must be on the bisector of PR as below. LP = LQ also puts it on the bisector of PQ by the converse locus property (I.8 with equal halves, or the midpoint case). The bisectors already have a unique intersection, so L = K. Separate this uniqueness from the wording of postulate I. |

### Repair for the reverse calculation

Use the projection N of L on the oriented line OP, with O at coordinate zero, P at p > 0 and R at r. Write n for the signed coordinate of N. The perpendicular decomposition gives OL² − LP² = n² − (n − p)² = 2pn − p². A right crossing gives the same difference as OT² = pr. Thus 2n = p + r. The projection is M, so LP = LR. This avoids presuming a second intersection or reusing the K that is to be proved unique. If using signed coordinates, link the earlier projection work and check the new derivation against a source before publication.

For the diameter branch two distinct interior points on one diameter already have a line. If one is O, an orthogonal circle through O would give OL² − LO² = OT² > 0, impossible. Otherwise choose a noncentral P. Any competing circle would contain P, its external partner R and the other interior point Q, three distinct collinear points. This is impossible for a circle. No second diameter contains both distinct points.

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| CO1 · High | The initial translation requires a circle for every pair. The construction also accepts Q outside the rim in the evaluator. | Split the initial statement and guard both open-disk inputs. Test the diameter, a central point, coincident inputs, boundary and recovery. |
| CO2 · High | The proof can display a right-angle flag on a collapsed KM. | Use the direct difference of squares when K = M. Suppress only the auxiliary angle. Preserve the right crossing and the valid line. |
| CO3 · High | The reverse argument talks about the other intersection before establishing its existence and position. | Introduce a fresh candidate and derive its projection. Include uniqueness for a diameter. Test separately what existence and uniqueness require. |
| CO4 · High | The centre question leaves the reference point unspecified and omits the concentric case. | Name C as the hyperbolic centre and mark the Euclidean centre of the drawn circle separately. Ask first at C = O and then away from O. At the centre both answers must coincide. |
| CO5 · High | The reversible game and “stand together” risk suggesting the converse was also proved. | Draw the implication from a hyperbolic contradiction to a Euclidean one. Take the contrapositive explicitly. Distinguish the cited full model result from the one worked construction and from the converse. |
| CO6 · Medium | The metric rule is only named. The comparison for V switches formulations silently. | Reuse equal steps, an interior crossing and the same-side pair for V. Ask which two facts come from the distance calculation. |
| CO7 · Medium | The game assumes availability and does not specify a draw. | State both rules and check a blocked winning move as well as a free one. Compare all eight lines with the eight triples. |

## Reproduce and retrieve

Use Euclidean scene coordinates in `through-two`. At default OP ≈ 10.18676, OR ≈ 22.08750 and their product is 225. KP = KV ≈ 11.60505 and OVK = 90°. With P = (9, 0), R = (25, 0). At Q = (10.6, 4.8), K and M coincide at (17, 0) to rounding. KM reads zero and OMK returns 90° despite its zero arm. OVK is valid because 17² = 15² + 8². With Q = (0, 15) or (18, 3) the evaluator still supplies K. With Q = (12, 0) it keeps the last valid state. A diameter remains a valid answer to the underlying problem.

In `circles` set C to (0, 0) with E unchanged. Rotational symmetry fixes the Euclidean centre there. At default C = (0.45, 0.2) the calculated Euclidean centre is approximately (0.39238, 0.17439), closer to O than C. Verify by averaging the opposite radial endpoints in disk coordinates. Avoid indicating that the Euclidean centre moves towards the rim relative to C.

Enumerating the 84 unordered triples gives 159, 168, 249, 258, 267, 348, 357 and 456 (digits denote separate slips). Compare with the rows, columns and diagonals of 276 / 951 / 438. Trace F-48, F-51, F-54, F-61, F-100, F-115–116 and V-86–87. Keep “modello” and “coerenza” at `argument` with the conditional immediately available.

## Independent task

«Hai il 4 e il 5, ma l’altra persona ha già il 6. Puoi completare quella terna? Un compagno traduce correttamente i punti e le rette del disco. Basta per dire che tutte le dimostrazioni si traducono?»

Expect the winning square to be unavailable. A translation must preserve legal moves, and the geometric interpretation must satisfy all required axioms and preserve valid inferences. Prompt «Quale regola manca nel dizionario?»
