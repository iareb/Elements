# M10.5 · Design and implementation proposals

[Review index](README.md) · [Roadmap](../../roadmap.md) · [Design](../../design.md) · [Principles](../../principles.md)

**Scope.** This is the handoff from review to development. The [space](space.md) and [foundations](foundations.md) sheets preserve observations at `0fa5b22` and give the smallest repair for each finding. This document groups work that crosses sections and describes two optional prototypes for M10.5-E and F. Neither prototype has been adopted or tested with learners.

## Reading and updating this document

Start from the finding ID, reproduce it on the current revision and check for work already completed. Preserve the baseline sheet. When handing back a change, record its status here, the affected addresses, the before and after behaviour and the verification evidence. Update the review index and lesson checklist for completed repairs. Keep learner observations separate from automated checks. The maintainer handles commits.

For each new review, put local corrections, examples and acceptance cases in the lesson sheet. Add a proposal here when a decision affects multiple lessons or needs a prototype. Give it a stable ID, linked findings, learner goal, interaction, smallest implementation, failure cases and a criterion for adoption. Record the decision and rationale if a prototype is adopted, deferred or rejected.

## Foundations work packages

Each row can be developed and checked independently except where the text relies on an earlier change. The two prototypes below are optional. The lesson repairs can proceed with existing controls and text.

| Work and status | Findings | First implementation | Evidence to return |
|---|---|---|---|
| A · Open | [EU2–EU3](foundations.md#findings) | Keep R on the intended side of PQ, handle the coincident transversal and explain the threshold. Distinguish an intersection outside the view from parallel lines. | Replay the six R positions in the sheet. Include the rounded case and a move back to a valid position. |
| B · Open | [SP4, SP6](space.md#findings) | Preserve free movement. Ask for taxi distances below, at and above 2. At alignment retain valid lengths and omit the undefined angle. | Supply keyboard and touch examples, a zero leg and a detour whose rounded lengths match. |
| C · Open | [SP1–SP3, SP5, SP7](space.md#findings) | Build the minimum from the library trip. State both zero conditions in the lesson and Consulta. Introduce coordinates from the displayed example. Compare equality under two metrics and a change of units. | Show the 500 m, 700 m and 900 m cases, the all-ones counterexample and the same stop evaluated twice. Check the source register. |
| D · Open | [EU1, EU7](foundations.md#findings) | Introduce the need for assumptions before the list of postulates. Use the existing two-circle construction to distinguish drawing, defining, assuming and inferring. | Present the independent task with and without W supplied. Check direct access through Consulta and the I.1 links. |
| E · Open | [EU4–EU6](foundations.md#findings) | Separate existence from uniqueness on the sphere. Explain the equivalent parallel rule before using the disk. Include a diameter, a crossing and two coincident candidates. | Show which hypothesis fails in each space and why the sphere alone cannot establish independence. |
| F · Open | [Space sources](space.md#reproducible-checks), [Foundations sources](foundations.md#reproducible-checks) | Check the flagged historical passages against P5 and the source register before retaining them. Keep source records for audit. | Record the passage, exact source location and decision. Check that the source panel reaches the relevant evidence. |

## D01 · Author-selected figure positions

**Status:** Proposed for M10.5-F. Pilot at `foundations/postulate-5` after package A. Related findings [EU2–EU3](foundations.md#findings) and [SP4, SP6](space.md#findings).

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
| (−2.5, 0) or (−1.5, 0) | Prevent an invalid same-side comparison and explain the restriction. |

### Implementation boundary

- First compare existing scene choices and point steps with the pilot. Point steps alone can remove nearby cases. Avoid duplicating an entire construction for each position.
- If new data are needed, describe named input positions with stable IDs and localised labels in lesson data. Validate referenced movable points, constraints and complete states. Keep construction evaluation and geometric classification in the engine. Derive intersections and angle relations from geometry before formatting. Never infer exact equality from a displayed string.
- Reuse the reader’s scene state and movement validation. Keep interface labels in `src/strings.ts`. If a schema change is justified, update generated schemas and the author guide together. No new progress or analytics fields are needed.

**Adoption check.** Try the near-parallel and parallel cases in either order. Ask why an invisible X does not settle the question. Compare the number of hints and whether the learner can resume free exploration. Extend only if the controls help reach the intended configuration without giving away the reasoning or crowding the drawing. Other candidates include a stop on a segment versus its extension, an outside altitude and a point inside, on or outside a taxi circumference.

## D02 · Make the role of a statement visible

**Status:** Proposed for M10.5-E and F. Pilot in `foundations/definitions` and the existing proof of I.1 after package D. Related findings [EU1, EU4, EU5, EU7](foundations.md#findings) and [SP3](space.md#findings).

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
