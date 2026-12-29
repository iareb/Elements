# M10.5 · Design and implementation proposals

[Review index](README.md) · [Roadmap](../../roadmap.md) · [Design](../../design.md) · [Principles](../../principles.md)

**Scope.** The [space](space.md) and [foundations](foundations.md) sheets preserve observations at `0fa5b22`. The table records the repairs to those findings. D01 and D02 are implemented as limited pilots. Adoption across the catalogue awaits learner evidence. Triangles adds the open packages below against `9976d79`.

## Reading and updating this document

Start from the finding ID, reproduce it on the current revision and check for work already completed. Preserve the baseline sheet. When handing back a change, record its status here, the affected addresses, the before and after behaviour and the verification evidence. Update the review index and lesson checklist for completed repairs. Keep learner observations separate from automated checks. The maintainer handles commits.

For each new review, put local corrections, examples and acceptance cases in the lesson sheet. Add a proposal here when a decision affects multiple lessons or needs a prototype. Give it a stable ID, linked findings, learner goal, interaction, smallest implementation, failure cases and a criterion for adoption. Record the decision and rationale if a prototype is adopted, deferred or rejected.

## Triangles work packages

**Proposed order.** Protect the mathematical cases first. Reproduce the fixtures in each sheet before changing the reader. Complete the local repairs independently of pilot adoption. Each row is a separate handoff.

| Package · Status | Scope | Behaviour and acceptance check |
|---|---|---|
| T-A · Open | [I.1, T1.1–4](i1.md#findings) | Correct the radius argument, separate one solution from counting all and delay the final comparison. Use D01 for centre distances just below, at and above 2 with unit radii. Return one named contact in the equality case. Inspect optional left/right branch selection before changing shared intersection semantics. Preserve both construction goals and reject coincident centres. |
| T-B · Open | [I.4, T4.1 and T4.4](i4.md#findings), [I.5, T5.1 and T5.3–5](i5.md#findings) | Make the reflection choice and chosen base explicit. Check a reflected tile, a fixed non-included angle with two solutions and an equilateral triangle with two base choices. Supply a long enough extension for I.3. Name both angle pairs before subtraction. |
| T-C · Open | [T4.3](i4.md#findings), [T5.2](i5.md#findings) | State that angles use the ordinary plane drawing while lengths count horizontal and vertical travel. Verify all labelled sides from absolute coordinate differences. Preserve the predictions. Require a specific unequal pair for I.5. Link back to `space/taxicab`. |
| T-D · Open | [T4.2](i4.md#findings), [T15.1](i15.md#reproducible-sphere-check), [T16.2](i16.md#reproducible-checks) | Specify shortest-arc conditions for I.4 and I.5. Check the actual path through E in I.15. Try drawing the four local arms without redefining spherical distance. For I.16 compare three equatorial positions with the pole fixed. Preserve free exploration and distinguish initial values from live values. |
| T-E · Open | [T15.2–5](i15.md#findings), [T16.1 and T16.3–5](i16.md#findings) | Contrast adjacent with supplementary, then reuse cancellation on the second pair. Reconstruct the second exterior comparison, retaining `the-other` and direct jumps. Check both inequalities with a rotated diagram and test the weaker conclusion before revealing I.32. Source the disk sum claim separately. |
| T-F · Open | Source notes in [I.4](i4.md), [I.5](i5.md) and [I.15](i15.md) | Record modern corroboration alongside Heath for each historical attribution or omit unsupported details. Keep named proof methods distinguishable from claims about priority. Preserve the evidence history and check the language in Consulta. |

## D03 · Follow a correspondence through a proof

**Status.** Proposed for M10.5-E/F. Start in `i5/pappus/twice` and `i5/pappus/base-angles`. Related findings T4.1, T5.1, T5.4 and T16.1. D02 identifies the reason. D03 asks which objects the reason connects.

**Learner goal.** Explain why comparing ABC with ACB yields new information while comparing ABC with ABC yields only identities.

1. Begin with the existing diagram and two ordered names. Ask which vertex in the second name matches B in the first. Keep the answer optional. After a reply or on request, align the pairs A ↔ A, B ↔ C and C ↔ B. Read the pairs explicitly in text.
2. Follow the match from AB to AC and from angle ABC to ACB. Reuse existing focus and figure marks. Keep letter order visible, including in greyscale. A repeated point in the same picture needs two reading positions, not a second draggable point.
3. At the conclusion let the learner compare the identity ordering. Ask which equality tells them something new. Keep the final state readable on a direct jump, after going back and with motion disabled.

**Smallest implementation.** First try aligned text and existing name highlighting. Check whether the reader resolves reversed names to the same geometric object. If ordering is lost, retain the two ordered lists in authored content and validate them against scene point IDs. Do not recover correspondence from colour, pixel position or measured equality. Avoid a new shared control until a second example warrants it.

**Adoption check.** Hide the guide and ask for the correspondence on RST with RS = ST, then try the reflected tile in I.4. Record whether the learner can name the fixed vertex, both swapped vertices and the resulting angle pair without a hint. Check a narrow screen, keyboard access and a direct jump. Extend to the two pairs in Euclid’s I.5 proof or the second construction of I.16 only if the guide helps on a fresh diagram.

## Foundations work packages

| Work and status | Findings | Change and addresses | Verification |
|---|---|---|---|
| A · Implemented | [EU2–EU3](foundations.md#findings) | In `foundations/postulate-5`, R previously crossed PQ. It now slides along a vertical track on the right. The prediction precedes the figure. `foundations/parallels` tests I.28 and explains the converse I.29. | All six inputs from the review were evaluated. The two attempts on or to the left of PQ project onto the track. At y = 1.4999 the sum rounds to 180.00° and X is about 49,998.5 horizontally. At y = 1.5 there is no X. |
| B · Implemented | [SP4, SP6](space.md#findings) | `space/taxicab-circle` now asks for an inside, boundary and outside position while keeping P free. `space/distance` and `space/plane` keep the lengths and omit the undefined angle when a leg vanishes. `space/detour` has two positions that display 4.03. | Tests give taxi sums 1.5, 2 and 2.5. The aligned readings are 4, 0, 4 and 0, 3, 3. Coincidence gives three zeros. Only the exact midpoint attains equality. |
| C · Implemented | [SP1–SP3, SP5, SP7](space.md#findings) | `space/situation`, `statement`, `plane`, `taxicab`, `return` and `euclids-road` build the minimum, name both zero conditions, contrast strict I.20 with the metric rule and distinguish changing units from changing the metric. | V-167 checks the 500 m and 700 m minima, the stop and the fractional positions. The 900 m walk is longer than either minimum. A lookup test checks the zero condition. The left-and-down street scene gives three unit legs. |
| D · Implemented | [EU1, EU7](foundations.md#findings) | `foundations/try-it`, `definitions`, `postulate-3` and `return` distinguish starting rules and conclusions. With W supplied the reader uses the circle definition twice and common notion 1. The next question removes W. I.1 puts the extra assumption in the essential step. | Lookup reaches `foundations/definitions`. The links to I.1 resolve. V-06 records the construction in the Euclidean model. The independent task awaits learner trials. |
| E · Implemented | [EU4–EU6](foundations.md#findings) | `foundations/postulate-1` and `on-the-sphere` distinguish existence and uniqueness. `in-the-disk` starts with the equivalent parallel rule and says why the geometry of the sphere also breaks a retained assumption. | The disk test checks the initial two lines, a crossing at A, a duplicate at D and a diameter. V-15 states what the model must preserve for the independence argument. |
| F · Implemented | [Space sources](space.md#reproducible-checks), [Foundations sources](foundations.md#reproducible-checks) | Historical claims were narrowed or sourced as recorded below. | Source and register IDs resolve in the lesson validation. |

### Source decisions

- **F-44, `space/euclids-road`.** Retain the strict statement of I.20 on Heath pp. 286–287. Omit the Epicurean anecdote from the revised passage and retain Heath's report in the register for audit.
- **F-46, `foundations/try-it`.** Heath, Introduction IX § 3, pp. 117–119, supports the discussion of premises and definitions. The activity now illustrates the need for shared starting rules and omits the named attribution to Aristotle.
- **F-01, `foundations/common-notions`.** Retain the qualified discussion of the fourth and fifth common notions. De Risi reviews the same question in the introduction and § 2 alongside Heath's commentary, pp. 221–225 and 232. [De Risi, Foundations of Science](https://doi.org/10.1007/s10699-020-09694-w)
- **F-58, `foundations/postulate-4`.** The 1899 German § 7 and the 1902 Townsend pp. 13–14 each give theorem 15. Heath, pp. 200–201, records Hilbert's assessment. The reader now sees the change of assumptions without the judgement about Euclid. [Hilbert, 1899, § 7](https://geometor.github.io/hilbert/grundlagen/chapter_01/sec_07/de.html)
- **F-13, `foundations/history`.** Retain Saccheri, Lambert and Beltrami with Heath's note pp. 202–220 and Cannon et al. § 1, pp. 60–62. The lesson drops the priority and dating claims about Gauss and the attribution to Playfair. The register keeps the older account. [Cannon et al., Hyperbolic Geometry](https://library.slmath.org/books/Book31/files/cannon.pdf)

## D01 · Author-selected figure positions

**Status:** Implemented as a pilot at `foundations/postulate-5` and `space/detour`. The fourth button in the postulate goes directly to the rounded case so it can be compared deliberately. The detour uses the same controls for the midpoint and the nearby position. Both scenes keep their original starting positions and free movement. Broad adoption awaits the check below. Related findings [EU2–EU3](foundations.md#findings) and [SP4, SP6](space.md#findings).

**Learner goal.** Reach an exact boundary case deliberately, then explain why a nearby case with the same displayed number behaves differently.

### Interaction

1. Keep the existing starting figure, drag and keyboard movement. Offer a compact group near the figure with the working Italian label “Prova tre casi”. Use “Meno di 180°”, “180°” and “Più di 180°”. Avoid revealing the meeting side in the labels.
2. Each selection applies a complete set of input positions for that example. The reader can move R immediately afterwards. Clear the selected indication on a free move. Keep focus on the initiating control and announce the change once.
3. Before a prediction, respect the section’s existing reveal rules. If the task is to predict the meeting side, show the outcome only after the learner answers or chooses to explore. Never block navigation.
4. Distinguish an off-screen intersection, exact parallelism and invalid input. When the displayed total rounds to 180° but the construction is on one side, give the direction of the difference in words. The diagram and text must still work without animation or colour.
5. Keep reset separate. It restores the authored starting state. Applying an example must leave unrelated sections, progress and the current address intact.

### Pilot fixtures

Use the unchanged P, Q and S from [the scene check](foundations.md#reproducible-checks). The last two rows are regression inputs only.

| R | Expected behaviour |
|---|---|
| (1, 0.3) | Sum below 180°, intersection on the right |
| (1, 1.5) | Exactly parallel by construction, no X |
| (1, 1.6) | Sum above 180°, intersection on the left even if outside the view |
| (1, 1.4999) | A two-decimal display can read 180.00°. The lines still intersect on the right. |
| (−2.5, 0) or (−1.5, 0) | Both project to (1, 0). The text explains the vertical movement restriction. |

### Implementation boundary

- First compare existing scene choices and point steps with the pilot. Point steps alone can remove nearby cases. Avoid duplicating an entire construction for each position.
- If new data are needed, describe named input positions with stable IDs and localised labels in lesson data. Validate referenced movable points, constraints and complete states. Keep construction evaluation and geometric classification in the engine. Derive intersections and angle relations from geometry before formatting. Never infer exact equality from a displayed string.
- Reuse the reader’s scene state and movement validation. Keep interface labels in `src/strings.ts`. If a schema change is justified, update generated schemas and the author guide together. No new progress or analytics fields are needed.

**Adoption check.** Try the near-parallel and parallel cases in either order. Ask why an invisible X does not settle the question. Compare the number of hints and whether the learner can resume free exploration. Extend only if the controls help reach the intended configuration without giving away the reasoning or crowding the drawing. Other candidates include a stop on a segment versus its extension, an outside altitude and a point inside, on or outside a taxi circumference.

## D02 · Make the role of a statement visible

**Status:** Implemented as an editorial pilot in `foundations/definitions`, the existing proof of I.1 and the distinction between observations and I.20 in `space`. The prose uses the existing reference roles, which avoids introducing a second label or schema. Adoption across other proofs awaits the unaided task and the I.32 reading. Related findings [EU1, EU4, EU5, EU7](foundations.md#findings) and [SP3](space.md#findings).

**Learner goal.** Explain what a statement entitles the reader to do and what still requires justification. A correct label alone is insufficient.

### Interaction and content

Use a short typographic label beside the relevant sentence or existing citation. Keep the sentence readable without opening a panel. Reuse an existing citation when it already identifies the role. Avoid a second badge, a permanent legend and extra colours. Test text alone before considering redundant symbols.

| Working Italian label | Example and location | Question for the learner |
|---|---|---|
| Definizione | Equal radii, `i1/proof/radii-a` | Why do these lengths agree? |
| Postulato | Drawing the first circle, `i1/proof/circle-a` | What construction is permitted? |
| Nozione comune | Equal to the same segment, `i1/proof/conclusion` | Which equality follows? |
| Teorema | I.20 in `space/euclids-road` | Under which assumptions is this proved? |
| Osservazione | Comparing displayed lengths in `space/detour` | What remains to prove beyond the examples? |
| Ipotesi aggiuntiva | Existence of a shared point, `i1/proof/intersection` | What did drawing two circles leave open? |

**Implementation boundary.** Start with the existing reference kinds (`def`, `post`, `cn`, `prop`, `thm`, `assume`) and citation rendering. Retain the distinct meanings of givens, choices and earlier steps. A step can cite multiple reasons. In I.1 the conclusion uses both a common notion and a definition. Classify each use in context. A measured observation must never be promoted to a theorem. Test an editorial label for observations before adding a new schema field. Keep the same wording in Consulta, proof steps and citation panels.

**Adoption check.** Hide the labels during the independent two-circle task. Ask which claim needs extra justification and why. Repeat with a new example, such as comparing adjacent right angles versus right angles in different rooms. Keep the treatment only if the learner can explain the distinction. Check a dense I.32 proof step for repetition before extending it.

## Shared verification and handoff

For each prototype compare the existing reader and the trial in all three layouts at 375 × 812 and 1366 × 768. Check both themes, greyscale, keyboard, touch, reduced motion, focus after redraw, reset, direct links and back navigation. Verify that controls remain reachable and predictions stay meaningful. Use the project checks in [AGENTS.md](../../../AGENTS.md). Record skipped checks explicitly.

Return a short before-and-after example, a reproducible test or screenshot, outstanding limitations and the proposed decision. Keep untested hypotheses marked as such. Add later proposals below with new IDs so older links and implementation notes remain usable.

The project checks passed, including type checking, lint, formatting, 49 lessons, 554 tests and the production build. The browser tool returned a connection timeout for the local Vite preview. Live keyboard and touch behaviour, viewport and theme checks, focus and reduced motion remain to be verified in the reader, alongside the learner adoption checks.
