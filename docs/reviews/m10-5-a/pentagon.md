# Similarity · Can the star justify the construction?

[Review index](README.md) · [Italian lesson](../../../content/lessons/pentagon/it.md) · [Scenes and questions](../../../content/lessons/pentagon/lesson.yaml) · Baseline `c970b7b` · Levels 3–4 · 10 sections, 12 proof steps, 4 questions.

**Goal.** Derive a proportion, transfer a common unit to a smaller pentagon and justify each compass choice. Keep the star, the folded tip and the construction as three distinct experiences.

## Meaning and questions

- `pentagon/situation` and `pentagon/star`. Trace every second vertex and distinguish that path from the convex boundary. Mark the three triangles from A. I.32 gives 540° in total, so regularity gives 108° each. Describe the centre by its boundary and letters alongside colour. Keep the dodecahedron link optional.
- `pentagon/statement`. Locate P on AC and read whole : longer = longer : shorter. Ask which segment plays two roles. Offer the definition on direct entry. In the proof introduction restrict the angle list to the angles used in the argument. Straight angles at intersections are also present.
- `pentagon/number`. Use AB as unit and write d = AC/AB. From d : 1 = 1 : (d − 1) obtain d(d − 1) = 1 by multiplication, since d > 1. In the fold expand (d − 1/2)² = 5/4. The positive branch follows from d > 1. Dividing by d gives 1/d = d − 1. For 10 cm round 10φ once to 16 cm.
- `pentagon/build-it`. Start with O, A, M, K and the given guides. The circle centred at M through K cuts the **segment** OA at N. Equal circles centred at O and N through each other meet at F and G. Join F and G to find B and E on the original circle. With centres B and E through A choose the **other** intersections C and D. The six moves refer to this route with the guides supplied.
- `pentagon/history`. Separate Euclid IV.10–11 from this construction. F-188 cites Heath. Verify modern coverage for the attribution, recognition sign and name before retaining the history label. Distinguish an attribution from proof of authorship.
- `pentagon/flowerbed`. Assume a convex boundary in cyclic order. Exact equality of all sides and all diagonals gives congruent consecutive triples by I.8 and hence equal interior angles. A rounded string checks a target approximately. It cannot certify exact regularity.

## Proof audit

| Address and step | Reason to retain or supply |
|---|---|
| `pentagon/proof` · `angles` | I.5 and I.32 give 36° at A and C of ABC. I.4 matches the two equal sides and included 108° in EAB and ABC. Repeat cyclically for each neighbouring pair. |
| `as-long-as-the-side` | CBP = 108° − 36° = 72° and BCP = 36°. Thus BPC = 72° and I.6 gives PC = BC. |
| `same-shape` | In order ABC ∼ APB by VI.4. AC corresponds to AB and AB to AP. The 108° angles are at B and P. |
| `ratio` | AB = BC = PC. Substitute twice. AC > PC implies PC > AP by the proportion. Relabel cyclically and reverse the order for the other end of each diagonal. |
| `pentagon/no-measure` · `suppose` | Fix u > 0 measuring both side s and diagonal d. Preserve this exact unit. |
| `small-side` | On A–P–Q–C, AP = d − s and PQ = AQ − AP = 2s − d. Both are measured by u. Repeat around the star. Equal middle segments give equal sides. At P the interior QPT is adjacent to BPC on line BE (B, P, T, E in order), so QPT = 108°. Repeat for all five corners. This establishes inner regularity before reuse. |
| `folded-tip` | The tip angle PAT is 108° − 2 × 36° = 36°. AP and AT are equal end pieces, so both base angles are 72°. In the regular inner pentagon the two diagonals RP and RT are equal by the same adjacent-triangle argument. At R the tip between them is 36°, leaving 72° at P and T. VI.4 with shared corresponding base PT gives factor 1 and RP = AP. |
| `less-than-half` | The inner diagonal is longer than its side by the same whole-and-part result, so AP > PQ and s = AP + PQ > 2PQ. |
| `impossible` | The positive integer count s/u decreases strictly at every repetition. As in `diagonal/proof/impossible` this cannot continue. A fractional d/s would supply a common unit. If retaining the decimal comment, say “no eventually repeating block” and supply a reason or link. |
| `pentagon/why-it-works` · `golden-cut` | Normalise by OA. I.47 gives MK² = 5/4, MN = MK by radii and 1/2 < MN < 3/2 places N inside OA. Thus x = ON/OA satisfies x(x + 1) = 1. The unique positive solution gives 1/x = φ. |
| `triangle` | F and G are equidistant from O and N. Justify the perpendicular bisector using the two equal-radius pairs and the midpoint construction. At its intersection with ON the two right triangles to B match by I.4. Hence OB = NB. VI.5 compares ONB to a triangle with sides proportional to 1, φ, φ. O faces a long side and has angle 72°. |
| `all-five` | Reflection supplies E. Equal radii and equal chords give successive equal angles by I.8. Choose the new intersection each time. The remaining sector is 72° by subtraction. I.4 gives equal sides and corresponding base angles, hence equal pentagon angles. |

### Independent reference triangle

To justify the 72° comparison without presupposing a constructed regular pentagon, consider a triangle ACD with angles 36°, 72°, 72°. Its existence for the argument can use angle construction from a sourced reference or the already established regular figure. For a self-contained alternative, start instead with an isosceles triangle of sides φ, φ, 1. On AD take AX = 1. Then DX = φ − 1 = 1/φ. Triangles ADC and CDX share the angle at D with proportional adjacent sides AD : CD = CD : DX. By the included-angle similarity criterion (VI.6), CX = 1. Thus AX = CX, so angles XAC and ACX agree. The similarity gives DCX equal to DAC too. Consequently the base angles are twice the apex angle, giving 36°, 72°, 72° by I.32. Source VI.6 and the construction assumptions before using this alternative. The shorter path can explicitly take the preceding star result as given.

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| PG1 · High | `small-side` and `folded-tip` need inner regularity and both 72° pairs. | Supply the cyclic argument and the two tip calculations. Open the fold directly and justify RP = AP without relying on motion or colour. |
| PG2 · High | `golden-cut` speaks in radius units while scene lengths use another scale. `triangle` jumps to the bisector and angle match. | Label the unit explicitly, show why the two intersections define the bisector and match opposite sides. Verify the argument after resizing and rotating OA. |
| PG3 · High | `flowerbed` accepts five adjacent hundredths and treats a rounded target as exact. | With 3 × 1.618 = 4.854 accept only 4.85 at the requested precision. Keep physical tolerance separate. Exact regularity would require 3φ m, not exactly 4.85 m. |
| PG4 · Medium | `number` and `impossible` omit the root choice and the distinction between repeated digits and periodicity. | Give the domain and connect irrationality to the common-unit argument. Avoid an unsupported decimal criterion. |
| PG5 · Medium | `build-it` describes six moves as universal. C and D in the reference scene are generated by turns. | State the guides and distinguish construction from the reference solution. Test both orders of the final circles and the alternative intersection A. |
| PG6 · Low | `star` and `small-side` rely on violet and gold descriptions and a rotated figure. | Name the central polygon PQRST and trace AP, PQ, QC with distinct marks. Test in monochrome. |

## Checks and lookup

At rest AB ≈ 2.82137, AC ≈ 4.56507, AP = RP ≈ 1.74370 and PQ ≈ 1.07767. In the construction OA = 2.4 and ON ≈ 1.48328, giving ON/OA ≈ 0.61803. With A at (3, 0), ON ≈ 1.85410 and NOB remained 72°. The build judge rejected prefixes of length 0–5, accepted all six moves and also accepted the reversed final pair. The numeric judge accepted 4.83 through 4.87 in hundredths. Chrome confirmed “Giusto” for 4,87.

“Sezione aurea” returns the definition and theorem at the same statement. “Pentagono” first opens `figures/parts`. Keep both routes. F-186–187 and V-148–151 cover the target proportion, arithmetic, descent and construction. Extend the register when filling the inner-angle argument.

## Independent task

«Il lato del pentagono esterno misura 8 cm. Un compagno sostiene che quello centrale sia lungo 4 cm. Come lo escludi senza misurare e senza usare 1,618?»

Expect AP + PQ = 8 and AP = RP > PQ because RP is an inner diagonal. Therefore PQ < 4. Neutral prompt — «Quale segmento del pentagono interno ha la stessa lunghezza di AP?»
