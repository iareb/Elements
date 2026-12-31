# Hyperbolic geometry · Euclid in the hyperbolic plane

[Review index](README.md) · [Italian lesson](../../../content/lessons/euclid-in-the-hyperbolic-plane/it.md) · [Scenes and questions](../../../content/lessons/euclid-in-the-hyperbolic-plane/lesson.yaml) · Baseline `a927ac2` · Levels 1–3 · 9 sections, 5 questions.

**Goal.** Distinguish a valid implication, its failed converse and the exact counterexample to postulate V. Return to the [question raised before the globe](entering-curved-spaces.md).

## Meaning and questions

- `euclid-in-the-hyperbolic-plane/situation` asks how many pages must go. Let the reader sort claims into “argument still works”, “argument needs review” and “counterexample found”. A dependency in one proof alone cannot decide the truth of its conclusion. Add the external-point condition in the fold.
- `euclid-in-the-hyperbolic-plane/try-it` asks whether the two perpendiculars meet. Distinct feet give equal alternate angles and I.27 applies. The segment between the feet realises a minimum. Contrast the sphere's failed exterior-angle argument.
- `euclid-in-the-hyperbolic-plane/postulates` links to the consistency lesson. State which background assumptions the model satisfies before the independence argument. Compare the sphere using the revised first two folds in `euclid-on-the-sphere/postulates`.
- `euclid-in-the-hyperbolic-plane/equilateral` asks whether I.1 always works. For distinct A, B and d = AB, the circle about A contains B and the point opposite B through A at distance 2d from B. Each semicircle connects distance 0 to 2d from B. By continuity each reaches d. Explicitly identify this extra warrant. Then AC = BC = AB by the radii.
- `euclid-in-the-hyperbolic-plane/up-to-28` distinguishes the direction of I.27–28 from the converse in I.29. Name the common assumptions on incidence, order, congruence and continuity alongside Euclid's listed postulates. In the neutral geometry fold give a concrete survivor such as I.15.
- `euclid-in-the-hyperbolic-plane/i29` asks about alternate angles. Use two labelled selections as below. Keep the link to the angle of parallelism. State the alternate-angle clause as the part of I.29 being tested.
- `euclid-in-the-hyperbolic-plane/changed` asks about γ in a semicircle. Exclude both diameter endpoints. Show OC when the fold opens. OA = OC gives OAC = ACO and OB = OC gives OBC = OCB. Thus γ = A + B, so 2γ < 180°. Hold the central direction fixed for a radius comparison. Check the right-triangle values via `cosines/three-spaces`.
- `euclid-in-the-hyperbolic-plane/wallis` needs the premise “any prescribed scale” and the background in which its equivalence holds. Enlarging an image changes its pixels. Ask whether the resulting picture preserves the required intrinsic angles and lengths. Link to the angle-congruence theorem and avoid the unrestricted side-growth claim. Trace the historical attribution under P5.
- `euclid-in-the-hyperbolic-plane/rope` asks for the angle opposite 5. Fix adjacent sides 3 and 4. A right angle requires about 6.31 opposite. Cite the strict hinge comparison (I.24–25) to conclude that 5 makes a smaller angle. The failure of I.47 alone would leave the converse undecided. End with a statement about local approximations for the examples tested.

## Five folded checks

| Postulate | What to keep explicit |
| --- | --- |
| I | Joining two distinct points is the request. Uniqueness is an additional property of this model. |
| II | Extension continues for arbitrary finite distance. The drawn endpoints are excluded. Compare continuing round a great circle on the sphere. |
| III | Specify any centre and positive finite intrinsic radius. The map's circle centre need not be the hyperbolic centre. |
| IV | Explain that a rigid motion can align a point and a chosen ray with another such pair. Reflection handles orientation. |
| V | Exhibit a strict sum below 180° on one side and no meeting there. Link directly to the second selection in `i29`. |

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| EH1 · High | The introduction and closing paragraph infer too much from proof dependency. The sphere summary also obscures existence versus uniqueness. | Separate proof audit from counterexample. Compare the same literal I, II and V in Foundations, sphere and disk. Require a model with the shared background for independence. |
| EH2 · High | The two drawn right angles in `upright` use the direction towards B at both feet. They are corresponding at default. At M = B the auxiliary line fails. | Mark an actual alternate pair for I.27, using opposite rays along the transversal. Test both foot orders and a foot at B. |
| EH3 · High | Q can move past A. The right angle then remains 90° but stops being alternate. The same-side proof cites a different angle without changing the mark. | Select directions by ideal ends as in [D10](disk-angles.md). Test Q between A and B, beyond either end and at A. Require both the angle values and the correct sides. |
| EH4 · High | Unbounded space alone cannot warrant circle intersection. | Show the inside and outside witnesses and the continuity step. Distinguish a zero-length starting segment. |
| EH5 · Medium | The semicircle explanation refers to OC without showing it. The rope conclusion lacks a side-angle comparison. | Reveal the radius and two isosceles pairs, then supply the hinge argument. Check both diameter endpoints and a small rope. |
| EH6 · Medium | The Wallis analogy, like the triangle growth question, generalises from a constrained enlargement. | Name the assumed similarity for arbitrary scale. Test an attempted dilation, a congruent copy and a magnified drawing separately. |

## Reproduce and retrieve

In `alternate` the default angle QPI ≈ 32.165°. Compare it first with the right angle at Q directed **away from I**. The alternates differ. Then keep QPI and switch the lower ray **towards I**. The sum is about 122.165°, the strict premise holds and the lines share only an excluded ideal endpoint. At the spherical equator the analogous sum was 180°.

In disk coordinates set A = (0.2, 0), B = (0.6, 0), P = (0, 0.3). Q is the origin and I lies to the right. QPI ≈ 56.602° and PQA = 90° lie on the same side. With A = (0, 0), PQA is undefined. In `upright` supply M = B = (0.93, −0.3). Evaluation reports that M and M1 fail to determine a line.

Default equilateral sides measure about 1.52079. Check 52.6° for side 1 and 37.8° for side 2. Default semicircle readings give 17.450° + 26.902° ≈ 44.352°. For U = (tanh 0.5, 0) the rope sides are 4, 5, 3 and BAC ≈ 42.761°. At one tenth scale expect about 88.9°.

Trace F-05, F-09, F-40, F-48, F-64, F-72, F-81, F-105, F-108, V-15, V-27–28, V-30–31, V-39, V-64–66 and V-69–70. V-31's named angles describe a different figure. Add the actual ray-order regression here. Keep “Geometria iperbolica e Euclide” at `postulates` and preserve numbered Euclid lookup priority.

## Independent task

«Due rette disgiunte hanno un estremo ideale in comune. Una trasversale forma, dalla parte di quell’estremo, angoli interni di 40° e 90°. Che cosa accade al quinto postulato? E alla I.27 e alla I.29?»

Expect 130° and no finite meeting. The other lower angle is also 90° by supplementation, hence unequal alternates. I.29 fails. I.27 has no equal alternates to start from. Prompt «Quale angolo hai cambiato passando da una domanda all’altra?»
