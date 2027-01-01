# Fifth postulate and curvature · Never more than 180°

[Review index](README.md) · [Italian lesson](../../../content/lessons/at-most-180/it.md) · [Scenes and questions](../../../content/lessons/at-most-180/lesson.yaml) · Baseline `636d888` · Levels 2–4 · 8 sections, 5 proof steps, 4 questions.

**Goal.** Explain why the upper bound survives without V in the stated plane setting, which additional assumption makes a sufficiently long row possible and precisely where the spherical comparison stops working.

## Meaning and questions

- `at-most-180/situation` makes the ant pay for an ascent and a descent. Give the copies the same orientation along the ruler. Ask which lengths change when one triangle is added. The tops lining up is an observation about the paper.
- `at-most-180/tips` asks where BD is shorter than AC. Mark the first two copies and match A ↔ C, B ↔ D, C ↔ E. On the sphere the comparison is between two great-circle segments. The top connection need not follow a parallel of latitude.
- `at-most-180/statement` needs the plane assumptions at first reading and in Consulta. Work with distinct noncollinear vertices in the ordered plane with the Archimedean assumption used here. Compare equality in the Euclidean plane and strict inequality in the disk. In the fold identify the missing spherical property before sending the learner on. Check the Saccheri given name against the earlier lessons and use the surname pending P5 verification.
- `at-most-180/two-roads` asks whether the upper path can win. Count n bases and **n − 1** links between tips. Keep ascent and descent visible. Predict the fourth copy for the original position, change the height and ask again. A fixed number of copies cannot establish a universal result.
- `at-most-180/proof` uses a spherical witness for a temporary supposition. On direct entry explain the role of the selected model at each step. The Euclidean scene gives equality between steps and the disk reverses the hypothesised inequality. Preserve the conditional proof in all three views.
- `at-most-180/sphere-step` identifies where the accumulated route ceases to be the shortest segment. Retain the reverse camera and name the same endpoints before turning. At a half-turn multiple semicircles minimise length. From 180° to 360° the complementary arc is shorter. For multiple turns first remove complete revolutions.
- `at-most-180/what-is-left` links to the uniqueness argument. Promote the folded result that one equality forces equality for all triangles to the point where it is used. Mark it as imported. The previous proof assumes the universal statement. A measured sum below 180° alone cannot classify a physical space.
- `at-most-180/round-the-ball` asks about a new 60° base. Announce the change from 55°. Six bases close the ring. Include the last tip-to-first-tip link when counting the closed upper path. The earlier open route had two extra sloping ends. A general base need not divide a single revolution exactly.

## Proof audit

| Step | Action, warrant and test |
| --- | --- |
| `copy` | On the ray beyond C mark E with CE = AC. Copy the angle at A on the chosen side of CE and take CD = AB. Use extension, length transfer, I.23 and I.4 to match ABC to CDE. Repeat the same construction at each joint. Each bridge has the same length by the same included angle and adjacent sides. |
| `angle-left` | Extend AC through C. By I.16 the exterior angle BCE is greater than BAC, which was copied as DCE. Thus CD lies inside BCE. By I.13 the base angles together are below 180° (the conclusion of I.17). Thus the copied ray and CB bound a positive gap on the chosen side. By I.13 and angle addition δ = 180° − A − C. Only the temporary assumption gives β > δ. With A = 60°, C = 50° and total 190°, the comparison is 80° > 70°. |
| `tips-nearer` | AB = CD and BC is shared. The included angles are ABC and BCD. By I.24 the side opposite β, AC, exceeds the side opposite δ, BD. The hinge analogy illustrates this implication. |
| `long-row` | The lower path is n·AC. The upper is AB + (n − 1)·BD + BC. Subtract the costs for one triangle first. We need (n − 1)(AC − BD) > AB + BC − AC. The positive gain can exceed that fixed cost after finitely many copies by the Archimedean assumption. Repeated extension by itself gives no such comparison. |
| `impossible` | In the stated ordered plane consecutive bases in order form the segment between the endpoints. Repeated triangle inequality gives direct distance ≤ length of the upper path. Straight intermediate joins can give equality. This weak inequality already contradicts the strict reversal. Reject the temporary sum above 180°. On the sphere the accumulated bases can exceed the direct distance, so the same reasoning yields no contradiction. |

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| AM1 · High | The statement omits a hypothesis explicitly discussed later in `hilbert/continuity`. Only the endless line is listed in the proof. | Add an Archimedean assumption at `long-row`, cite F-126–127 and scope the statement and lookup. Ask separately what permits another copy and what guarantees enough copies. |
| AM2 · High | The gap calculation silently assumes the rays occur in order. | Justify the positive gap via I.16 and I.13, show the order at C and match the opposite sides for I.24. Check a scalene copy and the reflected orientation. |
| AM3 · High | The last step calls the bottom path a segment even when the displayed sphere contradicts that identification. | Keep route, direct distance and upper cost visible together. Separate the plane deduction from the spherical reading on direct entry. Require the learner to point to the failed equality. |
| AM4 · High | “Four suffice” depends on the height. The last proof step opens with three and the next section uses a fixed fourth-copy example. | State the default count and height or offer a named reset to the four-copy example. Preserve free counts and make the transition to the fixed comparison explicit. Test the changed-height case below. |
| AM5 · Medium | The jump from one triangle to the whole geometry is hidden in the fold. | Mark the imported one-to-all result inline. Ask which implication the earlier proof actually supplied. |
| AM6 · Medium | The closing ring changes base length and path type. | Label the new base and mark the closing link. Contrast six bases of 60° with six of 55° and ask how much remains. |

## Reproduce and retrieve

With default positions (degrees on the sphere), β and δ are 72.635° and 49.475°. In the plane both are 63.435°. In the disk they are 30.436° and 61.899°. Compare directions of the inequalities before consulting lengths.

| Spherical row | Bottom route | Top route | Direct AZ |
| --- | ---: | ---: | ---: |
| 3 copies, B at (45°, 25°) | 165° | 178.61° | 165° |
| 4 copies, same B | 220° | 216.72° | 140° |
| 4 copies, B at (10°, 25°) | 220° | 220.57° | 140° |
| 5 copies, same lower B | 275° | 274.66° | 85° |

At `proof/impossible` Chrome initially displayed three copies. Pressing “Un triangolo in più” showed 220° and 216.72° on both layouts. The direct-distance comparison comes from `far-side` or the complementary arc. The other heights were evaluated separately. At six 55° copies the remaining arc is 30°. Six 60° copies close the ring.

Trace F-39, F-111–114, F-126–127 and V-83–85. Keep lookup at `statement`. Link I.20 and I.24 where used and derive the two-angle bound from I.16 and I.13 without requiring a new catalogue entry for I.17.

## Independent task

«Ogni base misura 12 e ogni tratto fra due punte 11. Salita e discesa insieme misurano 17. Quanti triangoli servono perché la strada di sopra diventi strettamente più corta? Se la base è un segmento minimo, che cosa ne concludi?»

Six give 72 on both routes. Seven give 84 below and 83 above. The assumed lengths cannot persist for seven copies with the lower path minimising. Prompt «Quanti tratti collegano sette punte?»
