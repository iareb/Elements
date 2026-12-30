# Similarity · Which length goes first?

[Review index](README.md) · [Italian lesson](../../../content/lessons/similarity/it.md) · [Scenes and questions](../../../content/lessons/similarity/lesson.yaml) · Baseline `c970b7b` · Levels 1–2 · 8 sections, 7 questions.

**Goal.** Match sides, state the direction of a comparison and predict the change in perimeter and area. Keep the three photo edits and the turned copy.

## Meaning and questions

- `similarity/situation` and `similarity/photo`. Compare the mountain and its frame. From 3 × 2, the 6 × 2 edit gives factors 2 and 1, the 5 × 4 edit gives 5/3 and 2, and only 6 × 4 gives 2 twice. Ask which measurement rules out each rejected edit. Adding the same amount can work for a square frame, so it is an unreliable general recipe.
- `similarity/grow`. Follow OA to OD and similarly for B and C. Predict angles before revealing the figure. Doubling every angle would contradict I.32. That rules out one guess. It does not prove that the three openings are unchanged. Keep this as observation. Try a reduction and the exact overlap.
- `similarity/sides`. Compare DE with AB in the same unit. Ask “Per quale numero devo moltiplicare AB per ottenere DE?” Division answers that question. In the photo 10/4 = 2.5 gives 6 × 2.5 = 15 cm. The additive guess 12 fails. Hold k fixed and drag a vertex before moving the slider. Retain the folded distinction between evidence and proof.
- `similarity/similar`. Match corresponding corners in cyclic order, allowing reversal for a reflection. For simple convex polygons require equal corresponding angles and one positive factor for all corresponding sides. Bring the folded k = 1 case into the main reading. The particular nonsquare rectangle preserves angles alone and the nonsquare rhombus preserves side ratios alone. The rotated square satisfies both. State that the two conditions together define similarity here. VI.4 and VI.5 will show why either suffices for triangles.
- `similarity/area`. Count rows and columns. Doubling 2 × 1 gives 4 × 2. The new area is 8 square units and the area factor is 4. Perimeter changes from 6 to 12 units. At half scale the same grid needs partial tiles.
- `similarity/copies`. Follow ABC, BDM, CME and the half-turn about the midpoint of BC into BCM. For triple scale count 1 + 3 + 5. For k = 2.5 expect an area factor of 6.25 without claiming a tiling by whole copies. Retain the folded VI.19 explanation and distinguish its general scope and VI.20 from the integer examples.
- `similarity/map`. Label map : ground = 1 : 25,000. Convert 4 cm to 100,000 cm and then 1 km. For the room, 400 cm divided by 50 gives 8 cm. For one square centimetre the represented area is 250² m². State the planar approximation before the folded sphere and hyperbolic links.

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| SIM1 · High | `sides` defines the factor as larger divided by smaller even at k = 0.5. | Use image divided by original. Reverse the comparison and get 2. Ask why k = 1 gives congruent figures. |
| SIM2 · High | `sides` says vertex dragging changes the ratios and that the sides are unequal. | Dragging changes lengths while k stays fixed. At k = 1 corresponding lengths agree. Describe the neutral stroke as an absence of an equality mark. |
| SIM3 · Medium | `similar` says one condition never suffices and relegates congruence to the fold. | Limit the warning to general polygons. Test a reflected scalene triangle, a congruent copy and the two nonsquare examples. |
| SIM4 · Medium | In `area` the choices 4 and 8 are both meaningful. The feedback explains the factor but leaves the total implicit. | Label 8 square units and ×4 separately. At half scale ask for both 0.5 square units and ×0.25. |
| SIM5 · Medium | `map` treats an actual trail as an exact planar copy. | Specify horizontal distance on an ideal plan. Compare a level path and one rising over the same plan projection. |
| SIM6 · Low | “Rapporto”, “proporzione” and “scala” all lead to `similar`. | Give a direct example of the quotient at `sides`, equality of ratios at `vi2/no-common-unit` and a scale key at `map`. Preserve lookup for VI.19. |

## Checks and sources

The evaluator gave DE/AB = 0.5, 1 and 2.5. The corresponding rectangle areas were 0.5, 2 and 12.5 for original area 2. Moving C to (0.2, −3) in the copies scene gave four areas of 1.98 and total 7.92. Try an equilateral triangle too, where all three length differences agree.

F-137 covers the definition and records a qualification about order. Identify the matching convention as ours. Check the Aristotle attribution against P5 before keeping it as documented. F-138 covers VI.19–20. Keep V-98–101 linked to the worked cases.

## Independent task

«Un disegno di 12 × 8 cm diventa 9 × 6 cm. Un compagno propone 9 × 5 cm perché ha tolto 3 a entrambi i lati. Come decidi? Che frazione del perimetro e dell’area rimane?»

Expect 9/12 = 6/8 = 3/4, whereas 5/8 differs. The perimeter factor is 3/4 and the area factor 9/16. Neutral prompt — «Quale misura stai usando come partenza?»
