# Trigonometry · Which arc does the angle intercept?

[Review index](README.md) · [Italian lesson](../../../content/lessons/sines/it.md) · [Scenes and questions](../../../content/lessons/sines/lesson.yaml) · Baseline `b62a3f0` · Levels 3–4 · 11 sections, 6 proof steps, 5 questions.

**Goal.** Identify the intercepted arc, explain the two possible angles on a fixed chord and recover the same diameter from either. Keep the broken plate and the opposite-side comparison.

## Meaning and questions

- `sines/situation` and `sines/three-corners`. Require three distinct noncollinear points. Build the perpendicular bisectors of BC and AB. A point on either bisector is equidistant from the endpoints by matching the right triangles at the midpoint. Conversely an equidistant point lies on that bisector by I.8 and equal adjacent angles, including the midpoint separately. Their intersection therefore gives OA = OB = OC and is the only possible centre. Explain the Euclidean intersection assumption with the existing folded link. Name the circumcentre and the perpendicular bisector locally pending M12.3–4.
- For the outside prediction compare an acute triangle, a right triangle with O at the hypotenuse midpoint and an obtuse triangle. Use the arc criterion below for each side. The centre is on the vertex side of the chord for an acute opposite angle, on the line for a right angle and across the line for an obtuse angle. Revisit this after III.20.
- `sines/running`. Fix endpoints B and C for the experiment. Trace the arc containing A, then point to the **other** arc BC, the one intercepted. Exclude both endpoints. Predict constancy before displaying readings. The diameter instance recovers III.31. Keep the Pascal link optional.
- `sines/other-side`. Begin with A and D on opposite sides of BC. Their intercepted arcs total 360°, so the angles total 180°. The example gives 60° and 120° with equal sine. Revisit the same side to contrast equality with supplementarity. Avoid orienting by screen height after moving B or C.
- `sines/statement`. Name α at A, β at B and γ at C before pairing each with its opposite side. The common quotient is a length. It stays fixed when moving a point on one circle. Dragging vertices freely can change the circle. An angle twice as large generally does not give twice the side. The current I.16 link proves an exterior-angle inequality, not the side ordering.
- `sines/back-to-chords`. For 0° < α < 180° take α as the ordinary angle EOP. Reflection gives PR = 2 HP = 2 sin α. If P is below the horizontal axis, HP is the magnitude of its ordinate. From A the intercepted arc goes through E and may exceed 180°. The folded Ptolemy account cites F-159 with a single-source reserve. Check the linked etymology and attribution against P5.
- `sines/other-spaces`. Use the unit sphere with angular side lengths and the curvature −1 disk with intrinsic lengths. Compare sin(side)/sin(opposite angle) and sinh(side)/sin(opposite angle) respectively. The raw Euclidean rule fails in general. Equal sides and equal angles still give equal raw ratios in an equilateral example. Keep the small-triangle note as an approximation. Do not identify these common values with a Euclidean diameter.
- `sines/across-the-river`. I.32 gives C = 30°. AB/sin C = 200 m determines the diameter. To recover AC we also need B = 45°. AC = 200 sin 45° = 100√2 m. Distinguish the distance from A to the tree from the perpendicular width of the river.
- `sines/plate`. Choose B and C and a distinct A between them on the remaining arc. For 150° and BC = 12 cm the diameter is 24 cm. If another fragment allows A on the opposite arc, its angle is 30°. The diameter survives this change because the sine agrees.

## Proof audit

| Address and step | Reason to retain or supply |
|---|---|
| `sines/centre` · `two-isosceles` | OA, OB, OC are radii. Apply I.5 separately to OAB and OAC when both are nondegenerate. α and β here label the two pieces at A, unlike the later whole triangle angles. Introduce that change or use separate names. |
| `outside-angles` | Extend AO through O to F. By I.32 the exterior angles BOF and COF are twice the corresponding base angles. When F coincides with B or C, omit the collapsed triangle and use the single remaining exterior angle. |
| `double` | If AO lies inside BAC, add the two contributions along the intercepted arc, including the reflex case. If AO lies outside BAC, subtract the smaller angle from the larger at both vertices. The choice follows the ray order at A. For BC a diameter use III.31. For fixed endpoints and the same intercepted arc the half-angle is fixed, giving III.21. |
| `sines/proof` · `draw-diameter` | Extend BO to D. When C differs from D, III.31 gives BCD right. When C = D, BC itself is a diameter, BAC is right and BC/sin 90° = BC directly. |
| `same-angle` | If A = D there is only one angle to compare. For distinct A and D on the same side use III.21. Across the chord use III.22 and sin(180° − α) = sin α. |
| `read-the-ratio` | In BCD the leg opposite D is BC and the hypotenuse is BD. Thus sin α = BC/BD. Divide by the positive sine of an interior angle. Repeat cyclically on the unique circle, using the diameter shortcut wherever needed. |

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| SN1 · High | `situation` generalises to any three points. `three-corners` gives the necessary location without proving sufficiency. | Supply both directions and the noncollinearity condition in the lesson and lookup. Test a right triangle, three aligned points and recovery. |
| SN2 · High | `double` uses the smaller central angle even when A intercepts the major arc. The cosine equality masks the error. | Trace the intercepted arc and check its actual measure against twice BAC. Cover sum, difference, one diameter arm and reflex cases explicitly. |
| SN3 · High | `proof` can construct D = C, leaving two spurious angle readings. | Branch to the direct diameter argument. Hide BCD and BDC when CD vanishes. Keep the original triangle and its valid ratio visible. |
| SN4 · High | `back-to-chords` allows P = R at both horizontal endpoints and P = A at one. | Suspend undefined inscribed angles, keep the zero chord length with an explanation and test a move away. Handle reflection below the axis and a reflex arc. |
| SN5 · Medium | `running` calls BC fixed although B and C move. `other-side` opens with both angles equal at about 47.54°. | Freeze the chord during the prediction or specify which point to move. Start the opposite-side activity on opposite arcs. Use angle names rather than “above” and “below”. |
| SN6 · Medium | `statement` points to I.16 for a different result. `plate` says the angle is always unchanged. | Source I.18–19 or defer side ordering to M12.1. Limit the angle claim to one arc and contrast it with the invariant sine. |
| SN7 · High | `across-the-river` accepts 142 only. The prompt mentions an approximate sine without requiring its use. | Prefer the exact special value and ask for the nearest metre (141). Explain why premature rounding gives 142. Alternatively require use of 0.71 and label it an estimate. Align V-114 and feedback with the selected task. |
| SN8 · Medium | `other-spaces` rules out coincidental equality. The folded history calls a reserved report documented. | Use an equilateral control and a scalene counterexample. Verify F-159 or omit the unsupported attribution. |

## Reproduce and retrieve

Use radius 2 with B and C at 210° and 330°. Vary A only.

| A | BAC | Intercepted arc | What is tested |
|---|---|---|---|
| 90° | 60° | 120° | 60° + 60° at O |
| 180° | 60° | 120° | 150° − 30° at O |
| 30° | 60° | 120° | F = B, one triangle collapses |
| 270° | 120° | 240° | 120° + 120° at O, smaller BOC still 120° |

The last case passes cos 120° = cos 240°. Use arc membership independently of BAC to choose the central sweep. Computing the sweep as twice BAC would make the check circular.

In the diameter scene set B = (−2, 0), C = (2, 0), A = (0, 2). The evaluator returned CD below 10⁻¹⁵ and both auxiliary angles about 90° without a warning. In the chord scene P at 180° gave PR below 10⁻¹⁵ and PAR = 180° although the rays are undefined. In the corners scene (0, 3), (0, 0), (4, 0) gave centre (2, 1.5) and radius 2.5. Chrome rejected 141 in both tested layouts.

“IV.5” and “asse di un segmento” lead to the centre construction. “Corda” and III.21 lead to the moving point, III.22 to the opposite side and “teorema dei seni” to the statement. Add the arc exclusion and distinct endpoints to the III.20–21 summaries. Reconcile F-155–159 and V-114–115 with the corrected cases.

## Independent task

«Su una circonferenza, una corda lunga 9 cm è vista da P sotto un angolo di 30°. Da Q, sull’altro arco, quale angolo vedi? Quanto misura il diametro? E se la corda fosse già un diametro?»

Expect 150° and diameter 18 cm from either position. With the same 9 cm chord as a diameter in a different circle both angles are right and the diameter is 9 cm. Neutral prompt — «Quale arco non contiene il punto da cui guardi?»
