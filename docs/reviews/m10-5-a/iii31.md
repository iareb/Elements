# Pythagoras · III.31 · Why does the paper find a diameter?

[Review index](README.md) · [Italian lesson](../../../content/lessons/iii31/it.md) · [Scenes and questions](../../../content/lessons/iii31/lesson.yaml) · Baseline `7eb6345` · Levels 1–4 · 10 sections, 5 proof steps, 6 questions.

**Goal.** Distinguish the two directions of the paper construction. Keep the centre problem, both arguments for a right angle and the comparison across spaces.

## Meaning and questions

- `iii31/situation` and `iii31/try-it`. Trace the rim, put the corner P on it and follow each edge through the interior to its second intersection X or Y. Name XY a chord. Ask where the segment passes and record the centre as a conjecture. The infinite line contains the diameter segment.
- `iii31/running-point`. Give the learner a diameter BC. Let them follow each half of the rim from B to C and shade the half-disk it bounds with BC. Bring the folded definition of semicircle into the first reading. Ask how the opening changes before displaying BAC. Keep the later unit-circle link optional.
- `iii31/statement`. Keep A distinct from B and C in all versions. In the folded case of a chord missing the centre, point to the longer and shorter arcs before comparing their angles. Keep the general same-arc result linked to `sines/running`.
- `iii31/why`. Trace the two copies of α and of β. The angle in A contributes one of each. I.32 gives 2(α + β) = 180°. The question asks for the sum, so test an asymmetric case where the individual angles differ.
- `iii31/inside-outside`. Predict the obtuse opening with values hidden. Along B–G–A–H, BGC is exterior to GAC and exceeds GAC = 90° by I.16. BAC is exterior to AHC and exceeds AHC = BHC. Thus H gives an acute angle. Exclude collinear and coincident cases from the triangle argument.
- `iii31/whose`. Keep the late report about Thales separate from the folded Aristotle evidence for earlier knowledge. Check F-17 and F-86 against a modern source as well as Heath, including the exclusivity and dating of the report.
- `iii31/other-spaces`. Predict on the sphere first. For the examples with two isosceles triangles and E inside BC, A still takes half the total. I.32 no longer fixes that total. Restrict the sphere example to the chosen short arcs with an unambiguous diameter through E. At rest BAC reads about 113.63° on the sphere and 50.43° in the disk. Keep the disk comparison in the answer and note.
- `iii31/centre`. Return to both sheets. Distinguish moving a corner along an arc with fixed exits from choosing a new pair of exits. Keep the rope in the note as an application of I.48. Specify whether the learner can halve a segment before asking for the minimum.

## Proof audit · `iii31/proof`

| Step | Reason to retain or supply |
|---|---|
| `three-radii` | Join EA (Postulate 1). EA = EB = EC by the definition of a circle (I.Def.15). |
| `two-pairs` | Apply I.5 with bases AB and AC separately. Equal α and β in the symmetric case still allow both applications. |
| `whole-angle` | E is between B and C, so AE lies inside BAC. Add the paired equal angles by Common Notion 2. |
| `outside` | Extend BA beyond A to F by Postulate 2. I.32 gives FAC equal to the sum at B and C. |
| `so-right` | Identify the shared sum by Common Notion 1. AB and AF are opposite rays. Equal adjacent angles with common arm AC are right by I.Def.10. Attach both reasons explicitly. |

## The missing converse

The comparison at G and H fixes **a known diameter**. The paper gives **a known right angle**, with no evidence yet that the centre lies on XY. The current folded conclusion switches givens.

Proposed argument for `centre` after the direct proof. Imagine the line from X through the unknown centre and call its other intersection Y′. If P were Y′, PX would already be a diameter and the other edge perpendicular to it at P would be tangent, contrary to the two exits. Otherwise XPY′ is right by III.31. PY and PY′ are therefore the same perpendicular line to PX through P. It has only one other intersection with the rim, so Y = Y′. The centre is used in the reasoning only. The learner never has to locate it first.

Before publication, source the tangent case, uniqueness of the perpendicular and the intersection bound. A shorter alternative if III.10 is already supported is to draw the auxiliary circle with diameter XY. For any noncollinear P the ray XP meets that circle again when the angle at X is acute, as it is in the right triangle XPY. The inside/outside argument places P on that circle. Two distinct circles cannot share X, P and Y (III.10), so it is the plate circle. Check the ray intersection premise too. Choose one supported path. Until then keep the converse labelled as a result still to justify.

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| C31.1 · High | Domain. The given excludes endpoints. The statement and lookup omit the exclusion. | Repeat it in both. At A = B or C explain the missing ray and retain the last valid figure. |
| C31.2 · High | Proof. “Per H è il contrario” omits the second triangle. The note then assumes the converse. | Show both I.16 comparisons and justify the paper construction separately. Ask the learner which diameter was known at the start of each argument. |
| C31.3 · High | Degeneracy. The plate guards P = X and Q = Z but misses the opposite endpoints. | Check P against X and Y, Q against Z and W. Suppress invalid readings, explain the missing ray and test recovery. |
| C31.4 · High | Task. A single diameter suffices if its midpoint may be constructed. Two copies of one line never specify a unique intersection. | Ask “Se puoi solo intersecare diametri, quanti ne servono?” Require two distinct lines. Accept one with midpoint in the unrestricted discussion. |
| C31.5 · Medium | Prediction. BAC already reads 90° before the question. | Let A move, hide the reading and any right-angle cue until the response or voluntary reveal. Preserve immediate statement access. |
| C31.6 · Medium | Vocabulary. Semicircle is folded and arc and chord lead to later lessons. | Use the rim, two exits and shaded half-disk locally. Check a direct arrival from Def.18 without opening the fold. |

## Reproduce and retrieve

With B = (−2, 0), C = (2, 0), A = (0, 2), G = (−1, 1) and H = (1, 3), expect approximately 116.565°, 90° and 63.435°. The circle scene retains a valid position when A reaches B. In the centred plate scene set P = −X or Q = −Z separately. The evaluator returned about 93.65° and 81.38° respectively without a degeneracy warning. With Z = X both angles still read 90° and the two lines coincide. Keep the angle readings valid in this last case and explain the failed intersection.

Consulta opens III.31 at the statement, “diametro” at `figures/circle`, “semicerchio” at Def.18 in `running-point` and “arco” and “corda” in the later sines lesson. Keep a short introduction here and reserve the systematic circle and locus treatment for M13.

## Independent task

«Due compagni mettono la punta del foglio in punti diversi del bordo. Il primo segna le uscite R e S, il secondo S e R. Basta incrociare le tracce? Come faresti una terza prova utile?»

Expect the same segment twice. Choose a new exit T different from R and S, with both edges crossing the interior. Its diameter cannot be RS. Intersect the distinct lines. Neutral prompt — «Che cosa è cambiato sul bordo e che cosa sul disegno?»
