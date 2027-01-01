# Fifth postulate and curvature · Hilbert’s axioms

[Review index](README.md) · [Italian lesson](../../../content/lessons/hilbert/it.md) · [Scenes and questions](../../../content/lessons/hilbert/lesson.yaml) · Baseline `d0f64ec` · Levels 2–4 · 10 sections, 4 proof steps, 4 questions.

**Goal.** State a missing hypothesis precisely enough for another person to recreate the argument. Keep the telephone opening and use it again to test the ray and line cases from earlier lessons.

## Meaning and questions

- `hilbert/situation` asks the listener to draw a line crossing a triangle. Try two drawings consistent with the first instruction, one through a vertex. Repair the instruction by specifying an interior side point and excluding the vertices. Label the telephone as an analogy. Put the date in the sourced historical note.
- `hilbert/between` asks who is between the others. Require three distinct collinear points. On the equator one must specify an arc or a direction of travel from a starting point. With A at −60°, C at 60° and B at −10°, B lies on the shorter arc. Taking the complementary arc avoids B. This tests an unqualified notion of “between”. In the fold iterate subdivision within the remaining interval to guarantee distinct new points.
- `hilbert/entering` asks for exactly one exit. First state Pasch's existence claim. Then explain uniqueness by plane separation, with the separation result identified as a theorem. D strictly between A and B puts A and B on opposite sides of the cutting line. C lies on exactly one side, along with one endpoint. Only the segment to the other endpoint crosses. Link the separate interior-ray result required by `fifth-postulate/proof/meets`.
- `hilbert/things` introduces points, lines and planes by their relations. Ask the learner to translate “through two distinct points” using the open disk. The disk models the shared plane assumptions. It fails the unique-parallel requirement. Specify which rules a transferred proof actually needs.
- `hilbert/groups` needs the edition and the five checks below. In the fold separate defining a circle as a locus from guaranteeing its intersections. Keep the Desargues link as a later application and verify the alternative hypotheses against its own source.
- `hilbert/now-theorems` asks about equal right angles. Identify Hilbert's theorem 15 and the groups used. Contrast with Euclid's postulate IV. Keep the separation between existence and uniqueness of parallels, and between the angle conclusion assumed in IV.6 and the remaining side obtained in theorem 10. Present historical judgements as attributed opinions.
- `hilbert/proof` gives M as the midpoint, then constructs an equilateral triangle with length transfers and right angles. Audit below. Ask which premise supplies each new point before revealing the arithmetic.
- `hilbert/continuity` compares construction tools. Mark the impossibility example as a sourced result in the given system. The model admits the arithmetic expression √2 − 1 as a length. Producing the remaining leg is the issue. Separate the possibility of the equilateral construction from general circle intersection. Link to the exact repeated gain in `at-most-180/proof/long-row`. In the fold distinguish Archimedes from the additional completeness requirement.
- `hilbert/held-together` compares consistency relative to arithmetic with independence from the other axioms. Name the omitted rule in each model. The taxicab lesson is a comparison of measurements. A proof of independence must also verify all remaining axioms. Preserve the Gauss–Weber dedication fold subject to P5.
- `hilbert/round-table` returns to three people. Ask first without a direction, then choose the starting chair and direction. The answer changes when the extra information is supplied. Include a linear route and a circular route in the independent check.

## Five groups in the edition used here

| Group | Recall a specific use | Distinction to test |
| --- | --- | --- |
| Incidence | `consistency/proof/only-one` | Two distinct points determine a line. Existence and uniqueness are separate demands. |
| Order | `at-most-180/proof/impossible` and `fifth-postulate/proof/meets` | Ordered concatenation, a line avoiding the vertices and an interior ray from a vertex require different arguments. |
| Parallels | `fifth-postulate/proof/one-parallel` | I.28 supplies existence in the common setting. Which extra assertion rules out a second line? |
| Congruence | `i4/critical-note` and `hilbert/proof/tip` | Fix an initial point and a ray for a length transfer, and a starting ray and side for an angle transfer. |
| Continuity | `at-most-180/proof/long-row` | A fixed positive gain eventually exceeds a prescribed cost. Repeating an operation, reaching a threshold and filling every gap are different claims. |

## Proof audit

| Step | Action, warrant and test |
| --- | --- |
| `diagonal` | Given distinct A, B and their midpoint M, set a = MA = MB > 0. Supply a right angle to copy and select one side of AB. Transfer MP = a. By the Euclidean Pythagorean result AP² = a² + a². In the midpoint fold, describe how the auxiliary line meets the segment: equal parallel offsets on opposite sides give a parallelogram with AB as one diagonal. Its diagonals bisect each other. Cite or derive that theorem separately, or keep M given. |
| `longer` | Choose ray MB. Transfer MS = AP. Since AP² = 2a² > a², S lies beyond B. MP is perpendicular to MS, so PS² = MP² + MS² = 3a². Keep the same-side choice explicit even when the base is reversed. |
| `tip` | Choose ray MP. Copy PS onto it as MC. Existence and uniqueness on that chosen ray follow from the transfer axiom. The opposite ray produces the reflected solution. |
| `equilateral` | Both AMC and BMC are right at M. AC² = a² + 3a² and BC² = a² + 3a². AB = 2a gives the same square. Positivity permits equality of the lengths. Reveal the three equal-side marks only after this inference. |

Treat this as a conditional construction with the midpoint, a right angle and an independently established Euclidean Pythagorean theorem available. A link to Euclid's I.47 explains the formula. Its proof in the earlier Euclidean sequence cannot by itself certify independence from I.1. Supply a source for the Hilbert-based dependency chain before claiming a complete alternative foundation.

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| HI1 · High | The statement about three points can remain visible with B = A or B = C in both scenes. | State distinctness, signal coincidence and let B pass to the other side. Compare both arcs before and after choosing a route. |
| HI2 · High | The cutting line can run along AB or pass through A, B or C while the current explanation describes a guaranteed exit. | Separate the original answer from live applicability. Test the cases below. Identify the exit side only when the hypotheses hold. |
| HI3 · High | The earlier interior-ray proof links here, but the stated axiom specifically excludes vertices. | Add a labelled return example. In triangle PQT the supporting line of the interior ray separates Q and T. Separation gives a meeting with QT. The side of the parallel PM containing the base selects the forward ray. Identify the result as derived and preserve the direct Pasch example. |
| HI4 · High | The two-move claim hides the midpoint, an available right angle, incidence operations and the basis for using Pythagoras. | Mark inputs, permitted transfers and prior results before the steps. Verify a noncircular warrant or limit the claim to the given construction. Check a reflected and a rotated base. |
| HI5 · High | The compass comparison slides between the special I.1 construction, general intersection and completeness. | State the tool set and edition, distinguish a locus from an intersection axiom and show why the earlier special success supplies no general rule. Ask whether two arbitrary disjoint circles should ever be forced to meet. |
| HI6 · Medium | “One and only one exit” combines an axiom with an unexplained consequence. | Show which endpoints are on each side and cite separation. Retain the difference between existence and uniqueness in feedback. |
| HI7 · Medium | A learner can infer that the disk satisfies the entire system or that one failed measurement proves independence. | Name the shared groups and the exception. Compare the purpose of the arithmetic model with the two independence examples. Mention the historical edition in lookup. |

## Reproduce and retrieve

With default `line` or `ring`, assigning B the position of A or C yields coincident points without a degeneracy flag. In `entering` take A = (0, 0), B = (4, 0.4), C = (1.4, 3) and D = (1.6, 0.16). G = (3.4, 3) gives an exit on BC, G = (1, 3) on AC. G = C crosses a vertex. G = (2, 0.2) makes the line coincide with AB. D = A is an endpoint. These excluded configurations evaluate without a degeneracy flag. G = D retains the previous state and C = (2, 0.2) suspends measures.

In reduced-motion Chrome on both layouts answer the initial question correctly, focus D and hold ArrowLeft until D reaches A. Their SVG centres coincide while the initial answer remains marked correct. ArrowRight moves D away again. Proposed live text “D coincide con A. Per applicare l’assioma, sposta D fra A e B.” Preserve the original answer history. Test the analogous messages for a vertex and an overlapping side, including keyboard recovery.

For `no-circles` the default base 4 gives MP = 2, AP = MS ≈ 2.82843, PS = MC ≈ 3.46410 and final sides 4. With A = (1, 2), B = (4, 6), the base is 5, AP ≈ 3.53553 and MC ≈ 4.33013. The final sides all measure 5.

**Source check.** Compare [Hilbert §3, order and Pasch](https://geometor.github.io/hilbert/grundlagen/chapter_01/sec_03/index.html), [§8, Archimedes](https://geometor.github.io/hilbert/grundlagen/chapter_01/sec_08/index.html) and [§37, construction tools](https://geometor.github.io/hilbert/grundlagen/chapter_07/sec_37/index.html) with the registered Townsend edition. Trace F-58–61, F-122–127 and V-91–92. Keep “Assiomi di Hilbert” at `groups`. Give “Pasch” a route to `entering` and “fra” to `between`. Keep historical and dependency checks open until sourced.

## Independent task

«Al telefono descrivo una retta che attraversa il triangolo dal punto medio di AB e passa per C. Puoi usare direttamente l’assioma di Pasch? Cambia una sola istruzione per poterlo usare. Che cosa sai allora sull’uscita?»

Expect the vertex exclusion to fail. Replace “passa per C” with “evita tutti e tre i vertici”. Pasch supplies an exit on AC or BC. Separation explains why exactly one. Prompt «Quale parte della frase hai dovuto cambiare?»
