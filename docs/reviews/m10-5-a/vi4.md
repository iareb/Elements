# Similarity · From one matched side to three

[Review index](README.md) · [Italian lesson](../../../content/lessons/vi4/it.md) · [Scenes and questions](../../../content/lessons/vi4/lesson.yaml) · Baseline `c970b7b` · Levels 2–4 · 10 sections, 11 proof steps, 2 questions.

**Goal.** Explain why two matched angles fix the scale of every side. Distinguish the forward theorem, its converse and the altitude application. Preserve the two placements and the return to I.47.

## Meaning and questions

- `vi4/situation` and `vi4/shadow`. Require upright objects, a shared horizontal plane, simultaneous measurements and effectively parallel rays. I.29 gives matching ray angles. Right angles and I.32 supply the rest. Predict the height before justifying the method. At rest 6/1.5 = 4, giving 4 m for a 1 m stick. Move P and compare the factor.
- `vi4/statement`. Keep A ↔ D, B ↔ E, C ↔ F throughout. Identify opposite sides by the matched angle even after rotation. The folded two-angle reduction uses I.32. Say “a nonsquare rectangle” in the counterexample. Include congruent triangles.
- `vi4/elsewhere`. Matching angles imply congruence for the intended nondegenerate hyperbolic and ordinary short-arc spherical triangles. k = 1 still satisfies the proportional conclusion. What fails is free rescaling. Name the domain and trace Euclidean dependencies through I.29, VI.2 and I.37. Keep the Wallis note linked and check the attribution against F-108.
- `vi4/pyramid`. The relevant shadow starts at the projection of the apex. For a centred square base of side 10, the hidden distance is 5 along a side normal and 5√2 towards a corner. Mark this direction. Keep the report as tradition. The folded inference about Thales’ knowledge exceeds what a later report establishes. Check F-150 for modern coverage.
- `vi4/tower`. Match 36/3 = 12 with the height factor to get 24 m. Keep the nearby lamp counterexample and the alternative angle link. State the common level-ground model in the task and allow direct arrival.

## Proof audit

| Address and step | Reason to retain or supply |
|---|---|
| `vi4/proof` · `on-top` | Compare AB and DE alone. Swap names if necessary. Equality gives congruence by two angles and the included side (I.26). Otherwise mark AG = DE inside AB by I.3. See the noncircular placement below. |
| `parallel` | The current proof uses equal corresponding angles and I.28. If the parallel is constructed instead, use I.31 and I.29 in the opposite direction. Update the cited dependencies with that choice. |
| `two-sides` | VI.2 gives AG : GB = AH : HC. Invert to GB : AG = HC : AH, then compose by V.18 to get AB : AG = AC : AH. With 2 : 1 parts the required factor is 3/2, not 3. |
| `third-side` | Place E at B and D at M with BM = DE. Draw MN parallel to AC. Match B ↔ E, M ↔ D, N ↔ F. VI.2 and the same inversion and composition give AB : BM = BC : BN. Replace BM and BN by DE and EF. V.11 links both comparisons through AB : DE. |
| `vi4/converse` · `copy-angles` | On the side of EF opposite D copy B and C by I.23. Their sum is less than two right angles by I.32 in ABC. Postulate 5 supplies the meeting G. I.32 then gives G = A in angle. |
| `same-sides` | By VI.4 and the given, GE : EF = AB : BC = DE : EF and GF : EF = AC : BC = DF : EF. V.11 and V.9 give both equalities. |
| `so-equal` | EF is common. I.8 gives matching angles from three corresponding pairs. The reflected position illustrates the conclusion. |
| `vi4/altitude` · `one-angle-each` | D is interior on BC. Both right angles at D come from the perpendicular. Match the shared B or C, then use I.32 for the remaining angles. |
| `three-alike` | In corresponding order ABC ∼ DBA ∼ DAC by VI.4. Read BC : AB = AB : BD and BC : AC = AC : DC. Comparing DBA with DAC gives BD : AD = AD : DC. In the fold, apply VI.17 to turn this mean proportional into an equal-area square. |
| `vi4/pythagoras-again` · `square-on-ab` | Use VI.8 then VI.17. AB² = BC × BD gives 9 = 5 × 1.8 in the initial figure. Name the rectangle by width BD even after a drag. |
| `both-squares` | Likewise AC² = BC × DC. Add areas by Common Notion 2. BD + DC = BC, so the two strips fill the square without overlap. |

### Noncircular placement to source before editing

The given “ABC è il più grande” does not establish that both adjacent sides are longer. Through the interior point G draw the parallel to BC, meeting AC at H. Explain the interior intersection using the plane separation or triangle crossing assumption with its source. It cannot exit through BC and it already meets AB at G. Now AGH and DEF have angles A = D and AGH = E and included side AG = DE. I.26 gives AH = DF and GH = EF. This justifies the fit. Repeat at B. Check I.26 and the inversion rule in Heath and add references before adopting this route. Alternatively retain the original placement on extended rays and prove H is interior before applying VI.2.

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| V4.1 · High | `on-top` assumes the fit on both sides. The live pair is already scaled by 0.6. | Use one independent comparison as above. Handle equality and swapping. Ask where the second length was established. |
| V4.2 · High | `two-sides` compares the whole to the other piece in its explanation. | Preserve denominator order through V.18. Show the factor 3/2 on both placements and test a different split. |
| V4.3 · High | `copy-angles` assumes intersection. The scene creates G by reflection. | Explain existence separately. Mark the figure as an illustration of the result. Avoid “sotto” and test the opposite orientation. |
| V4.4 · High | `altitude` promises three different sizes. At the midpoint the two parts are congruent. | Specify rectangular paper. Cut a square as the symmetric case. Confirm both smaller triangles still satisfy VI.8. |
| V4.5 · High | `pythagoras-again` permits A below BC. Fixed square rotations put the triangle inside the square on BC. | Choose exterior constructions from orientation or restrict this scene explicitly to one semicircle. Check recovery at endpoints and equal areas in both orientations. |
| V4.6 · High | `pyramid` always adds half the side. The folded note upgrades a tradition to evidence. | State the centred, perpendicular case and compare the corner direction. Qualify or remove the historical inference. |
| V4.7 · Medium | `elsewhere` dismisses the congruent case. The angle criterion and examples use unqualified family names. | Name the surviving factor 1, use a nonsquare rhombus in the converse and a nonsquare rectangle in the forward comparison. |
| V4.8 · Medium | Seven proof screens extend below the narrow viewport at rest. | Start with `one-angle-each` (about 117 px beyond the viewport). Keep both angle pairs and reasons accessible alongside the selected figure. Test scrolling and enlargement. |

## Checks and lookup

At A = (2.5, 2.5), BD = DC = AD = 2.5. At A = (1.8, −2.4) square areas still read 9, 16, 25 while the triangle overlaps the square on BC. In the converse A = (0.9, −1.9) puts G above EF. In the shadow scene TP = 3 gives SW = 0.75. An answer from the displayed 0.8 is 3.75, within the measured allowance of 0.3. Keep this distinct from fixed rounding questions.

VI.4, VI.5 and VI.8 reach the intended sections. “Media proporzionale” opens the altitude introduction. Link directly to the ratio and folded reason too. F-148–149 and V-108–109 cover the core results and applications.

## Independent task

«L’altezza sull’ipotenusa divide quest’ultima in 4 e 9 cm. Quanto misurano l’altezza e il cateto vicino al pezzo di 4 cm? Perché usi due prodotti diversi?»

Expect AD² = 4 × 9 and AB² = 13 × 4, giving 6 cm and √52 cm respectively. Identify the two smaller triangles for the first comparison and the whole and one part for the second. Neutral prompt — «Quali due triangoli stai confrontando?»
