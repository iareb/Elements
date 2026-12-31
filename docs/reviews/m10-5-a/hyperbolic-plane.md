# Hyperbolic geometry · The hyperbolic plane

[Review index](README.md) · [Italian lesson](../../../content/lessons/hyperbolic-plane/it.md) · [Scenes and questions](../../../content/lessons/hyperbolic-plane/lesson.yaml) · Baseline `a927ac2` · Levels 1–4 · 9 sections, 7 questions.

**Goal.** Decide what the observer can measure on the map and what the traveller can infer. Keep the shrinking ruler and the same triangle on four maps.

## Meaning and questions

- `hyperbolic-plane/situation` invites the reader to look for an unchanged ruler. Ask which observer can compare two drawn steps. Describe the temperature story as a model.
- `hyperbolic-plane/try-it` asks whether a finite number of steps reaches the edge. Halving a remainder motivates “never”. Explicitly compare this pencil rule with equal intrinsic steps. The folded ten-step estimate assumes unit steps, unlike the default OA. Preserve the documented Poincaré attribution.
- `hyperbolic-plane/shortest` asks which way to bend with the picture hidden. Make the starting positions available in words. Compare the chord midpoint with a point on the geodesic **segment**. Introduce the complete geodesic and its two ideal ends before the folded description of orthogonality. See [D10](disk-angles.md).
- `hyperbolic-plane/two-parallels` lets C and D turn. Label the initial two lines as examples. To justify “infinitely many” show a nonempty interval of directions between limiting cases and link to `hyperbolic-parallels/two-kinds`. A finite drag samples that interval. Keep the distinction between the Euclidean fifth and its parallel formulation.
- `hyperbolic-plane/history` separates contradiction from surprise. Retain the consistency link. Recheck the priority wording, Gauss's motive and the Bolyai family story separately from publication dates under P5.
- `hyperbolic-plane/four-maps` asks what changes. Track AB through all views and name the readings as intrinsic. Add diameters to the Poincaré caption. In the half-plane include vertical rays. Identify the origin below the upper sheet in the hyperboloid view. Keep the Beltrami attribution under review.
- `hyperbolic-plane/true-angles` asks which map shows the right angle. Explain why PQ is perpendicular before measuring. Reflection in AB sends P to P′, fixes Q and exchanges the two opposite rays of PP′. The adjacent equal angles at Q therefore each measure 90°. Follow the tangent rays. The folded impossibility argument assumes a faithful map taking triangle sides to straight segments and preserving all three angles. Link to the strict angle bound.
- `hyperbolic-plane/name` asks how many ends. Let the learner follow each direction and answer “two distinct ideal points”. The fold switches to projective conventions. Distinguish opposite travel directions from a single projective point of a Euclidean line. Keep Klein's terminology separate from the hyperboloid coincidence.
- `hyperbolic-plane/clocks` asks which clock is lowest. Specify the observer at rest with A and equal elapsed time on each clock. Changing observer can make B lowest. Distinguish the spacetime metric from Euclidean lengths on a physical bowl. In the light-speed fold keep the boundary as a limit.

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| HP1 · High | The route answer depends on unseen endpoints and P stops being the chord midpoint after a drag. | Describe the initial chord before predicting. Compare a diameter, an off-centre chord and a point beyond B. Restrict equality to the closed segment. |
| HP2 · High | Right angles at the rim first appear in a fold. The model rule can sound like a property of every crossing. | Use D10 with a diameter, an arc and an oblique interior crossing. Require the reader to name both tangents and say whether the vertex belongs to the plane. |
| HP3 · High | Klein can preserve a particular right angle. The direction QB can also vanish while PQ still exists. | Ask which chart preserves **every** angle. Test Q at the centre, off centre and coincident with B. Show Q explicitly, use an oriented line direction and check a 90° intrinsic reading throughout. |
| HP4 · Medium | Pencil steps and the unit-step note allow conflicting estimates. | At 10 cm radius ten halvings leave 0.09766 mm. Ten intrinsic units leave about 0.00908 mm using 100(1 − tanh 5). Name both rules and keep the conversion optional. |
| HP5 · Medium | The infinite family and ideal endpoints are used before the reader sees the two limits. | Offer the two directions early with a return to the later name. Test a secant and two disjoint lines, then ask what the absent X alone establishes. |
| HP6 · Medium | “One point” and “two ends” across models, and clock height across observers, depend on the convention. | Add the convention at each transition. Ask what changes under reversal of travel and under a change of observer. |

## Reproduce and retrieve

Use disk scene coordinates. Default OA and DE both measure 0.617914. Initially AP + PB ≈ 5.59071 against s ≈ 5.37468. On the horizontal diameter at x = −0.3, 0.5, 0.7 for A, B, P the detour is 2.98963 against 1.71765. In `corner` take A = (−0.4, 0), P = (0, 0.3), B = (0, 0). Q is at the origin to rounding. The evaluator reports PQB = 180° with a right-angle flag. Moving B to (0.5, 0) restores 90°. Both diameters look perpendicular on both charts.

Trace F-40, F-48, F-51, F-53, F-56, F-97–101, V-15, V-51–55 and V-77. Keep “Piano iperbolico” at `two-parallels` and “Punto all’infinito” at `name`. Test a direct search for the disk geodesic construction.

## Independent task

«Due diametri si incrociano al centro formando 35°. Uno studente dice che la figura è impossibile perché le rette del disco devono formare angoli retti. Che cosa gli mostri?»

Expect 35° between the selected interior rays and 90° between each diameter and the rim tangent at its own endpoint. Neither endpoint belongs to the plane. Prompt «Dove hai appoggiato il goniometro?»
