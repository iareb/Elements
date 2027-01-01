# Fifth postulate and curvature · Curvature

[Review index](README.md) · [Italian lesson](../../../content/lessons/curvature/it.md) · [Scenes and questions](../../../content/lessons/curvature/lesson.yaml) · Baseline `d0f64ec` · Levels 2–4 · 9 sections, 6 questions.

**Goal.** Explain which quantity stays fixed when the triangle changes, what happens when the space changes and how the units enter the calculation. Keep the label, the rolling sheet and the fixed-side sky comparison.

## Meaning and questions

- `curvature/situation` needs the straight cylindrical part of a bottle. Try a narrow paper label on that part, then on the shoulder and a ball. Require contact over a patch without stretching, tearing, creasing or gaps. Distinguish the outside silhouette from what can be measured on the surface.
- `curvature/rolling` predicts the angle sum. Follow the same ink strokes through the roll. A tiny neighbourhood of each printed corner can be flattened without stretching, preserving the angle there. “Three sides fix the angles” needs a fixed geometry. In the fold, move the vertices near opposite edges and ask whether a printed path remains a shortest path if the seam is joined.
- `curvature/per-area` asks what doubling area on one sphere does to the ratio. Define signed difference as sum minus 180° before the first negative value. In the disk it is the negative of the positive defect. Require an ordinary nondegenerate geodesic triangle in the stated constant-curvature models. On the plane the difference stays zero. Retain the fold distinguishing the sphere proof from the cited disk result. Use [D11](curvature-comparison.md) to check one area independently.
- `curvature/growing` changes the sphere while holding three physical side lengths at 1. Ask which approaches 180°. Replace “another equal triangle” with “another triangle with the same three side lengths”. The angles are precisely what we are testing. At radius 10 the excess is about a quarter degree.
- `curvature/definition` asks for the factor from radius 1 to 10. Identify the measured quotient and the normalised curvature separately. A length unit u gives area in u² and curvature in 1/u². Introduce the radian by marking an arc one radius long, then give 180°/π ≈ 57.30°. Leave the derivation optional. Ask “Per quale numero devi dividere la curvatura iniziale?” and accept 100.
- `curvature/one-for-each` needs a scope for the classification. Stay within the standard complete simply connected constant-curvature models at a common scale. The cylinder and plane have equal local curvature but differ globally. For a fixed nonzero curvature equal angles determine area. Comparing scaled copies on different radii changes curvature. Explain the 720° by multiplying 1/r² by 4πr² and converting 4π radians. Divide by one full turn to get 2. Source the link with Euler separately or leave it as a preview. In the Gauss fold distinguish the historical length scale from signed curvature and check the attribution under P5.
- `curvature/sky-triangle` compares the angle at E for EA = EB = 1 and AB = 1/2. Keep the three lengths visible on all three maps. Ask which of these specified models predicts the widest view. One ideal angle distinguishes these exact predictions. A real observation requires a distance model and uncertainty.
- `curvature/universe` turns the triangle into an analogy for a known physical scale and its observed angular size. Name the data combination and the different, dimensionless parameter Ω_K. Keep the fold contrasting the data selections. Put the uncertainty in the statement before any conclusion about flatness. See the source check below.
- `curvature/wrapping` returns to the cylindrical side. Ask whether a sheet can cover the side alone and then whether it also covers the ends without a cut. A sphere cannot be covered smoothly by the same unstretched flat patch. Keep the material assumptions in the question.

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| CU1 · High | The rolling explanation invites the inference that three lengths fix angles across spaces. | Use local flattening and the same ink marks. Compare the three sky triangles with identical lengths but different angles. Separate a path traced on the sheet from a shortcut across a joined seam. |
| CU2 · High | The sphere caption gives area the unit of radius. The reader shows the ratio in degrees while the definition calls the normalised value curvature. | Show u, u², degrees per u² and K in inverse square units at the point of use. Keep the sign in lookup. Verify r = 1, 2 and 10 and a change of length unit. |
| CU3 · High | The displayed quotient can look inconsistent. Small valid triangles can display zero for both operands and a nonzero quotient. | Use approximation signs and adaptive precision. Never present a visible 0/0 as a division. Test the tiny disk case, valid small triangles, exact plane zero and a suspended degenerate state. |
| CU4 · High | The computed area in the curved scenes already uses the angle sum. The invariant is built into these readings. | Mark the calculation as an application of an earlier result and give the independent octant check in D11. Ask which quantity was found without using the triangle angles. |
| CU5 · High | The classification can be read as applying to any surface. The transition from 720° to Euler skips the unit and the theorem. | State the model family and compare a cylinder with a plane. Give the integrated quantity and conversion, then cite the theorem connecting it to topology before drawing a general conclusion. |
| CU6 · High | The sky conclusion identifies a physical space from one angle and then reuses the curvature name for a parameter with the opposite sign convention. | Keep the three-model prediction separate. Identify Ω_K and its uncertainty. Ask whether a value compatible with zero proves exact flatness. |
| CU7 · Medium | “The first two always change” fails on the plane and under rigid motion. Only the plane sky view requests side readings. | Use “can change” with a fixed-space area comparison. Verify the three lengths remain available after each map switch and on direct entry. |

## Reproduce and retrieve

In the default sheet scene at 0%, 50% and 100% the intrinsic area is 4.155 and the sum 180°. On a sheet of width 8 put A = (−3.5, 0), B = (3.5, 0), C = (0, 1). The ink segment AB measures 7. If the edges are identified, a path across the seam has length 1. Do not silently substitute that path for the printed segment.

At default the plane gives area 1.52 and zero difference. The sphere gives 0.62226047 and +35.65290°. The disk gives 1.31071630 and −75.09851°. In disk coordinates A = (0, 0), B = (0, 0.001), C = (0.001, 0) evaluates without suspension to area ≈ 0.000002 and excess ≈ −0.00011459°. The current two-decimal formatting in `src/reader/LessonReader.tsx` drops both to zero. This last case was checked in the evaluator and formatting logic. No claim is made about reaching those positions by hand.

In Chrome the default growing scene shows 28.40°, 0.50 and 57.30°. Dividing the first two displayed numbers gives 56.80. Internally 28.39549587° / 0.49559490 ≈ 57.29578°. Changing the radius by keyboard to 2 and 10 gives displayed ratios 14.32° and 0.57°. The sky angles computed at E are 28.955° in the plane, 34.197° on the unit sphere and 24.825° in the normalised disk.

**Source check.** [Planck 2018 results VI, §7.3, equations 46–47](https://arxiv.org/pdf/1807.06209#page=42) reports Ω_K = 0.0007 ± 0.0019 at 68% for the stated CMB, lensing and BAO combination. Zero lies in the interval [−0.0012, 0.0026]. Preserve the sign warning already in F-121. Proposed copy “I dati analizzati da Planck insieme alle misure delle galassie sono compatibili con uno spazio piatto. Consentono anche una piccola curvatura di entrambi i segni.” Present this as a dated result.

Trace F-40, F-55, F-117–121 and V-88–90. Keep “curvatura” at `definition` with the signed convention and scale visible. Verify any new classification and history wording against sources before publication.

## Independent task

«Su una sfera di raggio 2 m disegni un triangolo di area 3 m². Su una sfera di raggio 4 m vuoi lo stesso eccesso angolare. Quale area serve? Se sulla seconda mantieni invece l’area di 3 m², che cosa cambia?»

Expect K to fall from 1/4 to 1/16 m⁻². Matching the original 0.75 radians needs 12 m². At 3 m² the excess is 0.1875 radians, one quarter of the original. Prompt «Hai cambiato il triangolo, la sfera o l’unità?»
