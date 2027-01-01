# Fifth postulate and curvature · The fifth in disguise

[Review index](README.md) · [Italian lesson](../../../content/lessons/fifth-postulate/it.md) · [Scenes and questions](../../../content/lessons/fifth-postulate/lesson.yaml) · Baseline `636d888` · Levels 2–4 · 8 sections, 5 proof steps, 4 questions.

**Goal.** Distinguish testing a claim in a model from proving two implications with shared assumptions. Keep the early prediction and the later return from the disk. See the [route and trial](entering-curved-spaces.md).

## Meaning and questions

- `fifth-postulate/situation` uses the square three times. Ask the learner to point to each constructed right angle, then name the one still to be justified. Call the shape a quadrilateral until the fourth angle is known. Keep the existing link back to the globe.
- `fifth-postulate/rectangle` asks where the fourth angle must be right. Before comparing γ, ask whether the two chosen rays close a simple convex quadrilateral with four distinct vertices. The plane caption can refer to all valid positions. The disk caption needs a no-intersection state. On the sphere specify the intended short arcs and restrict the construction. Split a valid quadrilateral along a diagonal. Its total is the sum of two triangle sums, so after subtracting 270° the fourth angle is right, acute or obtuse respectively in plane, disk or sphere. Link to I.32, F-40 and F-41 on the return visit.
- `fifth-postulate/equivalent` needs the common background first. State Playfair for a line and **every external point**. Distinguish existence of one triangle with sum 180° from the universal premise in the proof. In the fold mark the step from one to all as a cited result. The disk can rule out derivability from the shared assumptions. A failed disk test supplies neither implication of equivalence by itself. Retain the Proclus, Wallis, sphere and coordinate links.
- `fifth-postulate/three-points` asks whether a circle always exists. If O exists, OA = OB = OC places it on both perpendicular bisectors. Conversely a common point gives a centre by transitivity. In the Euclidean plane the bisectors cannot be parallel, since AB and BC would then be parallel by the perpendicular directions, yet meet at B. Name the Euclidean result used. Avoid promising that arbitrary lines meet. Compare the examples below.
- `fifth-postulate/inside-an-angle` asks whether XY can pass through D. Keep the marked target fixed for that prediction. The default opening is about 48.287°. After answering, offer a second target on a known XY and a third on the limiting line IJ. Require two distinct contacts with the forward rays, away from V.
- `fifth-postulate/legendre` explains the obstruction. In the Klein view, VIJ is a straight-sided triangle with two excluded vertices. Finite X and Y on its two sides stay strictly on V's side of IJ. Hence no such segment reaches IJ or goes beyond it. Link defect additivity and the nonnegative bound needed to compare the remaining pieces. Repeated doubling needs a finite threshold argument. Check the ninth and twelfth edition claims under P5 before publication.
- `fifth-postulate/proof` establishes one direction from the universal angle sum to Playfair. Use the audit below. Link the reverse route from V through I.29 to I.32. Mark the Playfair–V equivalence as imported unless both directions are supplied.
- `fifth-postulate/courtyard` asks if four measured right angles prove V. Replace “too small” with finite precision and the distinction between an ideal theorem and a survey. Increasing the size can resolve a predicted discrepancy. It cannot certify exact equality from a finite reading.

## Proof audit

| Step | Action, warrant and test |
| --- | --- |
| `one-parallel` | Give the line and P outside. Drop PQ by I.12, erect PM by I.11. The two interior right angles on one side total two right angles, so I.28 supplies existence. Say which two rays are marked. |
| `first-triangle` | Mark R on the chosen ray at distance PQ by length transfer. I.5 gives equal base angles. The assumed sum leaves 90° for the pair, hence 45° each. Name this first use of the premise. |
| `half` | Extend QR past R, transfer PR to RS. I.5 gives equal angles at P and S in PRS. Subtract PRS from the straight pair at R and from the assumed triangle sum. Thus the two equal angles total QRP, giving 22.5° each. |
| `again` | Extend past S, take ST = PS and repeat the same supplementary-angle subtraction using the premise again. The new angle is 11.25°. Separate the recurrence from the Archimedean argument that a finite number of halvings puts it below any fixed positive δ. |
| `meets` | Handle PQ first, since it meets at Q. For any other line distinct from PM, choose the ray towards the base and the corresponding side of Q. With 0° < δ < 90° and angle at T strictly smaller than δ, QPH = 90° − δ < QPT. Thus the ray lies strictly inside angle QPT. The crossbar theorem gives a meeting with segment QT. Name it H only now. Reflect for the other side. Link the order result, distinguishing it from Pasch's line through a side avoiding the vertices. In the disk fold the equality used to compute QPT is unavailable. |

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| FP1 · High | The statement assumes closure. A spherical drag can collapse BC and then give an acute reading. | Check closure, distinct corners, direction of each constructed ray and convexity before classifying. Suspend γ outside that domain. Give different messages for a collapsed corner and disjoint supporting lines. |
| FP2 · High | The list, lookup and proof mix one instance, every instance and both directions. | Show the precise premise and conclusion of each arrow. Ask whether finding one failed example proves equivalence. |
| FP3 · High | The circle explanation uses an unrestricted promise of intersection. Near-collinearity alone gives no scale-independent test. | Use the two implications for bisectors and the paired fixtures below. Distinguish collinearity from a genuine counterexample. |
| FP4 · High | D is movable during a question with a fixed negative answer. It can leave the angle or move onto XY. | Freeze the original target for the question or bind feedback to its initial position explicitly. Then allow a reachable target and explain the limiting line. |
| FP5 · High | The final steps skip the finite threshold, the perpendicular itself and the interior-ray intersection warrant. | Add the cases and references above. Test δ = 11.25°, where strict inequality needs one more halving, and δ = 90°, where no halving is needed. |
| FP6 · Medium | “Too small” suggests a sufficiently large courtyard could prove V. | Ask what a reading of 90.00° can exclude. Repeat with a larger survey and separate measurement error from the universal claim. |

## Reproduce and retrieve

Use the evaluator with the original scene positions except for the stated inputs. At default γ is 90°, 43.413° and 113.927° in the three models. In `disk` B = (0.65, −0.3) yields no C. In `sphere` keep A = (0°, 40°), D = (35°, 40°) and change B in (latitude, longitude). At (0°, 120°) γ ≈ 124.393°. At (0°, 130°) BC vanishes. At (0°, 140°) the returned γ ≈ 55.607° falls outside the intended comparison. V-78 sampled side lengths up to 1.5 radians, below this transition. In `earth` the default γ ≈ 91.389°. V-82 gives about 8.5 × 10⁻⁹ degrees of excess at courtyard scale.

In `circle-disk` set A = (−x, 0), C = (x, 0) and B = (0, 0.01). At x = 0.45 the bisectors have no finite intersection. At x = 0.02 the evaluator finds a centre. Moving B to the origin makes the points collinear in both cases. In `halving` the default final comparison is 74° < 78.75° and H lies at x ≈ 5.580. In `inside`, the midpoint of the initial constrained XY has disk coordinates approximately (0.06379152, 0). Placing D there gives a reachable target with the same two sliders.

Trace F-39, F-110–113, V-78–82 and the order and continuity references in Hilbert. Check the scope of each equivalence against the actual source before publication. Keep “Frasi equivalenti” at `equivalent`.

## Independent task

«Una retta per P scende di 6° rispetto a PM. Bastano R, S e T per concludere che incontra la base? E se scende dalla parte opposta?»

Expect 45°, 22.5°, 11.25°, then 5.625° < 6°. Construct one further point, invoke the interior ray and repeat on the opposite side. Prompt «Quale disuguaglianza ti serve?»
