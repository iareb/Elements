# Similarity · When are two ratios equal?

[Review index](README.md) · [Italian lesson](../../../content/lessons/vi2/it.md) · [Scenes and questions](../../../content/lessons/vi2/lesson.yaml) · Baseline `c970b7b` · Levels 2–4 · 8 sections, 7 proof steps, 4 questions.

**Goal.** Keep corresponding parts in order, justify both directions and explain why a finite slice count is only one case. Keep the notebook and the sliding apex.

## Meaning and questions

- `vi2/situation` and `vi2/notebook`. Count gaps, then marks. Five gaps require six ruled lines including the ends and four interior marks. The live example shows four gaps on five lines. For a 13 cm strip the five-gap span must be at most 13 cm. Tilt measured from the perpendicular increases as the strip length increases for fixed span. Compare the pieces within one placement.
- `vi2/same-height`. First count two and three equal-area slices by I.38. The common vertex and collinear bases give a common height. With area ABD = 2, ADC = 3. Explain multiplying by 3/2 and the allowance for rounded input. Some slices can also be congruent if A is above their shared endpoint. Separate this illustration from the general VI.1 claim.
- `vi2/statement`. Require D inside AB and E inside AC. Read each ratio from A towards the base. Try 1 : 1, 2 : 1 and 1 : 2. In the folded reversed example compare 2 : 1 with 1 : 2. A parallel is impossible by the direct theorem. Keep the name “Talete” distinct from III.31 and check the Todhunter and naming notes before reuse.
- `vi2/no-common-unit`. Start with a fixed pair BC, CD. Compare m copies of BC with n copies of CD and the **same** m and n copies of their respective triangle areas. I.38 and addition give the multiplied areas. Equal extended bases give equal areas. For unequal bases split the longer into the shorter length and a positive remainder, then use I.38 and addition. Thus all three outcomes agree for every positive integer pair, which is V.Def.5. The slider changes CD with m = 3 and n = 2 held fixed.
- In the folded exact example compare 3² with 2² × 2 and 7² with 5² × 2. This brackets √2 strictly between 7/5 and 3/2. Keep the analysis preview optional and source the uniqueness claim separately. F-146 has only Heath. Verify the attribution and the description of Eudoxus independently before publication.
- `vi2/roof`. Measure along the slopes from the ridge. Since 4 : 2 = 6 : 3, the missing piece is 3 m. Close the strip problem explicitly. Draw a perpendicular from A to the last ruling at X. At each interior ruling the pieces of AX are in the ratio j : (5 − j). Apply VI.2 in ABX to obtain that ratio on AB, so the marks are at j/5 of AB. If B = X the strip already lies along the perpendicular.

## Proof audit

| Address and step | Reason to retain or supply |
|---|---|
| `vi2/proof` · `join` | Keep DE parallel to BC as given. Join BE and CD by Postulate 1. Identify BDE and CDE before sliding. |
| `equal-areas` | Both have base DE and vertices on the same parallel. I.37 gives equal area. Sliding illustrates the invariant. Congruence is unnecessary. |
| `left-side` | With E fixed and height EH to line AB, VI.1 gives area(ADE) : area(BDE) = AD : DB. The foot may be outside the chosen base. |
| `right-side` | Keep ADE and change the base to AE. D and height DK to AC are common, giving area(ADE) : area(CDE) = AE : EC by VI.1. |
| `together` | V.7 permits replacing an equal denominator area. V.11 connects the ratios through the common comparison. Retain the same numerator throughout. |
| `vi2/converse` · `same-areas` | Begin with the ordered ratios as given. Apply VI.1 twice, then V.11. The **same area ADE** has the same ratio to BDE and CDE. Use the corresponding form of V.9, or justify inverting both ratios before using the version in Consulta. |
| `so-parallel` | Interior D and E put B and C on the same side of DE. Apply I.39 to the equal areas on that base. Vertices on opposite sides at equal distances would not establish this conclusion. |

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| V2.1 · High | `statement` says AD and AE are unequal. An isosceles triangle gives equality. | Say they need not be equal. Test both a symmetric and a scalene case. Name equal areas explicitly in the proof. |
| V2.2 · High | `same-height` generalises the slice illustration immediately. The unrestricted justification is mostly in answer feedback later. | Signal the pending general case and expose the multiples argument without requiring a response. Give V.Def.5 an example before V.7 is used. |
| V2.3 · High | `same-areas` reverses the two fractions silently. Both scenes construct E using parallelism. | Supply the exact V.9 direction and its source. State which fact is given in each proof. Test the reversed cut outside this constrained scene. |
| V2.4 · Medium | `no-common-unit` starts with CD = 1.4142, a rational approximation. Dragging varies the base instead of the multipliers. | Distinguish the moving example from the exact diagonal. Compare fixed lengths with two different multiplier pairs in text. Handle apparent ties explicitly. |
| V2.5 · Medium | `notebook` switches from five intervals to four and `roof` assumes the multi-line result. | Count both configurations, supply the auxiliary triangle and test a perpendicular strip as well as an oblique one. |
| V2.6 · Medium | `same-height` denies equal shape to every pair of slices. | Put A above the shared boundary at x = 1. Reflection matches the first two slices. State only what equal bases and height guarantee. |

## Checks and lookup

The notebook tracks stop at x = 1.4 for A and start at x = 2 for B. Attempting to align both at 1.4 leaves a gap of 0.6 horizontally. Try the perpendicular case on paper or extend one track before testing it on screen.

With A = (2.2, 3), B = (0, 0), C = (4.4, 0), D = (1.1, 1.5), all four parts measured about 1.8601 and all three areas 1.65. With CD = 1.4999, 1.5 and 1.5001, CL was 2.9998, 3 and 3.0002. ACL was 3.59976, 3.6 and 3.60024 against AHC = 3.6. Two decimal places hide all three distinctions. Use exact chosen cases for comparisons.

VI.2 opens the statement. “Talete” leads first to III.31. Distinguish the two results by their subjects. Check F-143–147 and V-105–107 with the expanded proof.

## Independent task

«Su AB, da A, trovi pezzi di 6 e 4 cm. Su AC, sempre da A, trovi 8 e 12 cm. La congiungente è parallela a BC? E se scambi i due pezzi su AC?»

Expect 6/4 ≠ 8/12, ruling out parallelism by the direct theorem. With 12/8 the ratios agree, so the converse gives parallelism. Neutral prompt — «Da quale vertice stai leggendo?»
