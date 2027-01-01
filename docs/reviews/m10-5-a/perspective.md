# Projective geometry · The painter’s window

[Review index](README.md) · [Italian lesson](../../../content/lessons/perspective/it.md) · [Scenes and questions](../../../content/lessons/perspective/lesson.yaml) · Baseline `4a61c39` · Levels 1–2 · 9 sections, 6 proof steps, 3 questions.

**Goal.** Explain why two receding rails share a finite vanishing point, find a direction for which there is no such mark and identify what a projection preserves. Keep the two views of the glass, the floor and the photograph.

## Meaning and questions

- `perspective/situation` starts with familiar tracks. Use an image or a view from a station platform. Ask the learner to compare the width measured across two sleepers with the apparent separation in a photograph. Name the straight, parallel, level tracks as an idealisation.
- `perspective/glass` asks where Q moves as P moves away. State that the eye is fixed above level ground, the glass is vertical and the rail recedes. “Up” means towards eye height **on the glass**, independent of how the outside view is turned. Mark the vertical on the glass. In the fold about occlusion keep hidden portions distinct from extensions. The image is the intersection of OP with the picture plane when that finite intersection exists.
- `perspective/from-the-eye` switches the viewer's position while the construction eye O stays fixed. Ask the learner to predict why P and Q overlap, leave the eye and identify the same two points. Equal sleepers appear shorter farther away. Equal intervals between sleepers also shrink. Keep the two comparisons separate.
- `perspective/statement` compares A, B and C with their images. Put the segment parallel to the glass before drawing the conclusion about midpoints. Then change depth. Explain that length, angle, midpoint and parallelism **can** change. Collinearity survives wherever the images are defined. A line through the eye can collapse to one image point. For a plane parallel to the glass behind it the image is a reduced similar copy. Preserve the similarity link in the fold.
- `perspective/proof` uses the receding direction and two distinct planes. See the six steps below. Give the direction and the eye position in the statement before extending the result.
- `perspective/horizon` predicts the vanishing point of the selected family of tile diagonals. Specify which family. Use the other diagonal family for transfer, then ask about the transverse lines already present in the same grid. See [D12](directions-at-infinity.md).
- `perspective/eye-level` identifies the intersection of the horizontal plane through O with the vertical glass. For a receding direction on level ground the intersection is at eye height. A receding uphill direction has a higher vanishing point. Distinguish a finite point outside the frame from a direction parallel to the glass. Reserve the projective completion for the next lesson.
- `perspective/history` distinguishes attribution to Brunelleschi from Alberti's written account and the later Desargues link. Attach one vanishing point to **one** family of receding parallels. Keep date and priority claims under P5 review. A checked account of the drawing technique does not establish that the lesson's particular glass exercise was used historically.
- `perspective/photo` asks for the tallest physical pole. Keep the level ground, upright poles and camera height. The centre pole alone extends above the horizon. Replace the claim about adult and child heads with objects of known height. Eye height and the top of a person's head differ. An object's top at lens height projects to the horizon. Height relative to the lens alone cannot rank two unknown objects whose tops are both above it.

## Proof audit

| Step | Action, warrant and test |
| --- | --- |
| `sheet` | Give two distinct parallel rails on level ground, O above the ground and off the glass. O, A and B are noncollinear, so a unique plane contains them. Every sight line from O to a point of AB lies in that plane. Distinguish the triangular patch from the full plane. |
| `cut` | The sight plane and glass are distinct since O is off the glass. They meet at A and along a line by the plane-intersection assumption. A projects to itself. B projects to B′. Show both labels and distinguish the segment AB′ from its supporting line. A general sight plane parallel to the picture plane supplies no finite trace. |
| `both` | Repeat for CD. The two sight planes are distinct. A single plane containing both rails would be the ground plane, which excludes O. Since both contain O, their intersection is a line through O. |
| `ahead` | In the plane of O and AB draw the unique Euclidean parallel to AB through O. The direction is also that of CD. By coplanarity and uniqueness the same line belongs to the second sight plane. It meets the glass at V because it has a nonzero component across it. Definition 23 alone does not construct a parallel. |
| `meeting` | V lies on the glass and belongs to both sight planes. It therefore lies on both traces. Keep the two distinct traces visible with B′ and D′ marked between A or C and V. Check collinearity for **both** A, B′, V and C, D′, V. The concurrence concerns supporting lines. |
| `never` | OV is parallel to each rail, so no finite point on either rail has image V. This alone does not prove approach. Use the shrinking gap argument below. In the eye view mark the end of the drawn rail and the remaining gap separately. |

### Why the gap shrinks

For the given railway the eye is 4 units from the glass and 2 above ground. In a vertical side view two similar right triangles give the gap from eye level as 2 × 4/(4 + y), where y is ground depth behind the glass. At y = 0, 4, 8 the gap is 2, 1, 2/3. Increasing the eye-to-depth distance by a factor of two halves the gap. It stays positive at any finite depth and can be made smaller than any chosen positive tolerance. Since Q lies on the fixed sloping trace through V, this brings Q arbitrarily close to V. Keep the side view optional at level 2. Cite the earlier similar-triangle warrant and distinguish the finite slider from an unbounded rail.

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| PE1 · High | The lookup and eye-level text suggest a finite mark for every direction. V-118 divides by b without excluding b = 0. | Scope the rule, repair the register and test forward, diagonal, transverse and off-frame directions. Keep the projective extension explicitly separate. |
| PE2 · High | “B′ never bisects” fails at equal depth. The general line statement also needs a defined projection. | Supply equal-depth and reversed-depth positions, ask which relation survives both and name the exceptional sight lines. |
| PE3 · High | Distinctness of the planes, construction of the parallel and the intersection with the glass are implicit. | Supply the warrants above and give the construction and incidence their own references. Test direct entry at `ahead` and `meeting`. |
| PE4 · High | No finite preimage does not entail convergence. | Add the side view or a similar-triangle argument and test the gap after doubling the total depth. |
| PE5 · Medium | Chrome's meeting view lists B′ in the measurement but the figure text shows O, A, B, C, D and V. Only one alignment is checked. | Show both primed endpoints and use a thin extension from each to V. Confirm the label pairing in both camera views and with colour removed. |
| PE6 · Medium | Pole targets are announced as “Lato pA”, “Lato pB”, “Lato pC”. The text generalises lens height to people. | Give the targets stable pole names and an equivalent description of the tops relative to the horizon. Test keyboard selection after the question becomes visible. Use measured heights instead of age. |

## Reproduce and retrieve

Use (x, y, z) scene coordinates with the glass at y = 0. At default AB = BC ≈ 3.14682 and the projected halves are about 1.47580 and 0.84332. With A = (−2, 4, 0), C = (2, 4, 0) the real halves measure 2 and the projected halves both measure 1. With A = (−2, 6, 0), C = (2, 2, 0) projected halves are about 0.82462 and 1.37437. A = C retains the last valid state.

On the rail, P = (−1, 9, 0) gives Q ≈ (−0.30769, 0, 1.38462), still short of V = (0, 0, 2). The floor scene has a different eye distance, 3. Its U = (3, 0, 2) and V = (0, 0, 2). Pole heights are 1.6, 2 and 1.6 m. In Chrome both layouts accepted Enter on pB after scrolling the question into view.

Keep “proiezione centrale” at `glass` and “punto di fuga” at `proof`. Add direct access to `eye-level` for “orizzonte” alongside the ideal-line entry. Trace F-161–164 and V-117–119. [Petrunin, chapter 15D](https://arxiv.org/pdf/1302.1630v25#page=123) states the finite projection exception. [MacTutor, Mathematics and art](https://mathshistory.st-andrews.ac.uk/HistTopics/Art/) provides the historical discussion and the nonparallel condition for finite vanishing points.

## Independent task

«Guarda un pavimento con il vetro in verticale, parallelo alla prima fila di piastrelle. Segui le fughe delle piastrelle in avanti, di traverso e lungo le due diagonali. Quanti punti di fuga finiti ottieni sul piano del vetro, anche prolungandolo? Dove stanno?»

Three finite marks on the same eye-level line, one forward and one for each diagonal family. The transverse family remains parallel. Prompt «Quale retta tracciata dall’occhio non attraversa mai il vetro?»
