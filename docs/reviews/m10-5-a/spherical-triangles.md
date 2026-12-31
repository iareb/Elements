# Spherical geometry · Spherical triangles

[Review index](README.md) · [Italian lesson](../../../content/lessons/spherical-triangles/it.md) · [Scenes and questions](../../../content/lessons/spherical-triangles/lesson.yaml) · Baseline `3c9e115` · Levels 1–3 · 9 sections, 4 proof steps, 5 questions.

**Goal.** Read the three angles locally and explain why their excess measures a share of the surface. Keep the peel, the rotating twin and the octant as independent ways of checking the reasoning.

## Meaning and questions

- `spherical-triangles/situation` asks what to measure on an orange. Trace the boundary on the peel. Fix the radius before comparing physical areas.
- `spherical-triangles/try-it` joins two 45° pieces. Each takes an eighth, together a quarter. Ten equal pieces give 36° each and three give 108°. State proportionality for arbitrary openings as the extra assumption. Doubling alone only covers particular cases.
- `spherical-triangles/slices` needs “fuso” and its two bounding semicircles before the fold. Use [local directions](entering-curved-spaces.md) at the pole. Ask for the share at 36°, 90° and 180°. Dragging to longitude 270° selects the smaller opening of 90°. Explain the range before asking for a prediction.
- `spherical-triangles/statement` needs the region first. Take three distinct, pairwise non-antipodal vertices off a single great circle and the convex triangle bounded by the short arcs. Name the excess E = sum − 180°. In degrees the surface fraction is E/720°, the percentage is 100 times that fraction. Three right angles give exactly 12.5%.
- `spherical-triangles/proof` is audited below. Preserve the optional Euler connection.
- `spherical-triangles/small` starts with sides about 1001, 1139 and 1067 km and sum 180.69°. For the 1 and 100 km equilateral examples explain that 1″ is 1/3600° before comparing about 0.0022″ and 22″. Ask whether a display of 180.00° establishes equality. Reveal extra precision or an approximation label.
- `spherical-triangles/no-models` rotates two copies (both about 2.75%). Ask what happens to E if a second triangle on this sphere has twice the area. Expect twice E. Equal sums alone cannot establish equal individual angles.
- `spherical-triangles/history` separates Menelaus and the surviving text from priority claims. Keep the Harriot and Cavalieri fold distinct from the Girard publication date. Check each attribution and historical label under P5.
- `spherical-triangles/octant` needs the [right-angle argument](entering-curved-spaces.md) at the equator and the quarter turn between meridians at the pole. Ask for the number of copies first. Eight give the whole sphere, so one covers about 63.8 million km² with the adopted Earth radius.

## Proof audit

| Step | Action, warrant and missing bridge |
| --- | --- |
| `slice` | Extend the sides incident at A to its antipode. Select the lune containing T. Its fraction sA is A/360° by `assume.slices`. Mark both ends. |
| `three` | Repeat at B and C. Each lune is the intersection of two side hemispheres containing T. Their common part is T by the choice of the convex region. |
| `cover` | Pair each lune with its antipodal copy of equal area by symmetry. Give each point three signs for membership in the chosen hemispheres. Each matching pair of signs counts one of the six lunes. The all-plus and all-minus triangles count three times each. Every mixed pattern has just one matching pair. Boundaries contribute zero area. Thus twice the original sum is 1 + 4t, where t is the fraction covered by T. Halving gives 1/2 + 2t. |
| `girard` | Substitute (A + B + C)/360° for that sum. Multiply by 360°, subtract 180°, then divide by 720°. Keep the unit-sphere radian fold optional and link the angle conversion when available. |

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| ST1 · High | The 36° example can produce a non-finite lune. | Apply the [shared projection checks](implementation.md#spherical-geometry-work-packages). At 36° require 1/10 and a working next drag. |
| ST2 · High | Moving the vertices apart can shrink the area even if all three sides grow. | Replace the general instruction with a controlled change of longitude between meridians meeting the equator. Explain which two angles stay fixed. |
| ST3 · High | The cover scene shows the original three lunes and T. The hemisphere and opposite copies in the argument are hard to reconstruct. | Add selectable opposite copies and a count at one mixed region and both triangles. Return directly to each step and recover its full state. Provide a text equivalent of the sign argument. |
| ST4 · High | Exact octant feedback accepts 12.4 and 12.6 and then states 12.5. | Request an exact percentage with zero tolerance. Accept 12,5 and 12.5, reject both neighbours. Keep tolerances on estimates elsewhere. |
| ST5 · High | Doubling the three sides may be impossible. An octant would require three pairwise antipodal vertices. | Use the conditional area question above. For equal corresponding angles infer equal area on the same sphere by Girard. Avoid inferring congruence from area. |
| ST6 · Medium | Terminology, units and the triangle domain arrive too late for direct entry. | Name the lune and excess at first use. Check direct entry at the statement, a rounded small triangle and a collinear or antipodal drag with readings suspended. |
| ST7 · Medium | The octant relies on recognition of right angles in a projection. | Show why the two base angles stay right as the pole angle changes. Ask for a prediction at a non-quarter turn. |

## Reproduce and retrieve

Use (latitude, longitude) in degrees. A = (30, 0), B = (0, −20), C = (0, 20) gives sides 35.531°, 40°, 35.531° and E ≈ 10.820° (1.503%). Move to (2, 0), (0, −40), (0, 40). Sides become 40.042°, 80°, 40.042° and E ≈ 1.456° (0.202%). At the proof default the sum is about 212.46°, t ≈ 4.51% and the three lunes total about 59.02%.

Trace F41, F92–94, V10, V43–46 and V76. Check “fuso sferico” at `slices`, “Girard” and “eccesso sferico” at `statement`. Keep historical verification separate from the numerical checks.

## Independent task

«Due meridiani distano 40° in longitudine. Seguili dall’equatore al polo nord e chiudi il triangolo lungo l’arco breve dell’equatore. Quale parte della sfera occupa? Come puoi controllarlo senza la formula?»

Expect 90° + 90° + 40°, excess 40°, share 1/18. The equator bisects a lune of share 40/360 by reflection. Prompt «Dove finisce il fuso intero?»
