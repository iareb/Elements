# M10.5-A · Lesson reviews

**42 of 49 reviewed, 38 revised, 7 awaiting review.** The three sample sheets preserve the December 28, 2026 baseline at `0deb782` (30 sections, 12 proof steps and 18 questions). The maintainer approved this depth for the full review. The next two sheets cover 19 sections and 17 questions at `b64300a`. The findings in the sheets describe the baseline. Foundations adds 25 sections and 8 questions at `0fa5b22`. Triangles adds 43 sections, 33 proof steps and 19 questions at `9976d79`. Parallels adds one lesson covering I.27–I.29 at `2d8b515` (11 sections, 9 proof steps and 4 questions). I.32 is counted once. Pythagoras adds 29 sections, 18 proof steps and 15 questions at `7eb6345`. Goniometry adds 37 sections, 6 proof steps and 24 questions at `e52e15e`. Similarity adds 44 sections, 37 proof steps and 21 questions at `c970b7b`. Trigonometry adds 30 sections, 16 proof steps and 16 questions at `b62a3f0`. Spherical geometry adds 28 sections, 4 proof steps and 14 questions at `3c9e115`. Hyperbolic geometry adds 36 sections, 9 proof steps and 24 questions at `a927ac2`. The first three lessons on the fifth postulate and curvature add 25 sections, 14 proof steps and 12 questions at `636d888`. Curvature and Hilbert add 19 sections, 4 proof steps and 10 questions at `d0f64ec`. The first projective pair adds 19 sections, 11 proof steps and 6 questions at `4a61c39`.

| Catalogue stage | Sheet | What to listen for with the lesson closed |
|---|---|---|
| First steps | [Figures, sides and angles](figures.md) | Can the learner distinguish a measurement from a mark on the page? |
| First steps | [Symmetries](symmetries.md) | Can the learner rule out every fold while keeping a half-turn? |
| First steps | [Measuring and comparing](measuring.md) | Can the learner find an outside height and separate paint from edging? |
| Foundations | [What is a space?](space.md) | Can the learner justify a minimum and test a stop under two distances? |
| Foundations | [Euclid’s starting rules](foundations.md) | Can the learner say which rule permits a construction and what remains to prove? |
| Triangles | [I.1](i1.md) | Can the learner separate existence from equal radii? |
| Triangles | [I.4](i4.md) | Which side of the ray fixes the match? |
| Triangles | [I.5](i5.md) | Can the learner change the base and reverse the correspondence? |
| Triangles | [I.15](i15.md) | Which opening belongs to both half-turns? |
| Triangles | [I.16](i16.md) | Can the learner justify both strict comparisons without I.32? |
| Parallels | [I.27–I.29](i27.md) | Which given survives the contradiction, and which direction requires Postulate 5? |
| Parallels | [I.32](i32.md) | Can the learner justify copying an angle and say where that argument fails? |
| Pythagoras | [I.47](i47.md) | What stays fixed when the pieces move, and which number measures an area? |
| Pythagoras | [I.48](i48.md) | Which theorem rules out a right angle when the squares disagree? |
| Pythagoras | [III.31](iii31.md) | Why do the two exits determine a diameter? |
| Goniometry | [Cartesian coordinates](coordinates.md) | What changes on the return trip, and what stays the same? |
| Goniometry | [Unit circle](unit-circle.md) | Can two positions share a height? When is there only one? |
| Goniometry | [Waves](waves.md) | How does the horizontal scale distinguish angle from time? |
| Goniometry | [Angle addition](angle-sum.md) | What is the sign of the turn, and which distance stays fixed? |
| Similarity | [Scale and shape](similarity.md) | Which length is the reference when the picture shrinks? |
| Similarity | [The square diagonal](diagonal.md) | Why does rejecting one ruler leave the general question open? |
| Similarity | [VI.2](vi2.md) | What happens when just one ratio is reversed? |
| Similarity | [VI.4–5 and VI.8](vi4.md) | How can we justify the fit without assuming the scale? |
| Similarity | [The pentagon](pentagon.md) | Why is the central side less than half the outer one? |
| Trigonometry | [Right triangles](right-triangle.md) | Why does division by the hypotenuse recover a coordinate? |
| Trigonometry | [Cosine rule](cosines.md) | Which projection changes sign, and why does the squared distance survive reflection? |
| Trigonometry | [Sine rule](sines.md) | Which arc is intercepted, and when is the auxiliary triangle unnecessary? |
| Spherical geometry | [Great circles](great-circles.md) | When do the endpoints determine a shortest route? |
| Spherical geometry | [Spherical triangles](spherical-triangles.md) | Why does half a lune check the excess formula here? |
| Spherical geometry | [Euclid on the sphere](euclid-on-the-sphere.md) | Which premise fails before we can invoke the fifth? |
| Hyperbolic geometry | [The hyperbolic plane](hyperbolic-plane.md) | Where is the vertex of each right angle? |
| Hyperbolic geometry | [Hyperbolic triangles](hyperbolic-triangles.md) | What does cutting prove about the defect? |
| Hyperbolic geometry | [Two kinds of parallels](hyperbolic-parallels.md) | Which pair has a minimum distance? |
| Hyperbolic geometry | [Euclid in the hyperbolic plane](euclid-in-the-hyperbolic-plane.md) | Which ray changes when testing V after I.29? |
| Fifth postulate and curvature | [The fifth in disguise](fifth-postulate.md) | What was assumed and which implication was proved? |
| Fifth postulate and curvature | [Never more than 180°](at-most-180.md) | Which length stops being the distance between the endpoints? |
| Fifth postulate and curvature | [Relative consistency](consistency.md) | Which way does a contradiction travel? |
| Fifth postulate and curvature | [Curvature](curvature.md) | Which quantity stays fixed when the sphere grows? |
| Fifth postulate and curvature | [Hilbert’s axioms](hilbert.md) | Which hypothesis changes when the line goes through a vertex? |
| Projective geometry | [The painter’s window](perspective.md) | Which floor direction has no finite vanishing point? |
| Projective geometry | [Points at infinity](points-at-infinity.md) | What changes when the traveller reverses direction? |
| Solid geometry | [Euler’s formula](euler-formula.md) | Can the learner explain what is counted twice and what survives a change of surface? |

## Development handoff

The [implementation handoff](implementation.md) records the work packages from Foundations through the first projective pair, their checks and the scope of pilots D01–D12. Use the sheets for baseline evidence and acceptance cases.

## Open findings on perspective and points at infinity

[Five packages](implementation.md#perspective-and-points-at-infinity-work-packages) cover 14 findings (9 high, 5 medium). [D12](directions-at-infinity.md) proposes a comparison of the floor, projective direction and Klein endpoints. The preceding 14 findings on curvature and Hilbert remain open.

Headless Chrome with reduced motion opened all 30 addresses at 375 × 812 and 1366 × 768 without horizontal page overflow or uncaught page exceptions. React reported duplicate `edge` keys at `points-at-infinity/ball`. Both layouts reproduced the lookup apostrophe issue and accepted the middle pole by keyboard after the question came into view. The sheets separate model tests from browser observations and record selected source checks. Physical devices, screen readers, full source review and learner trials remain open.

## Open findings on curvature and Hilbert

[Five packages](implementation.md#curvature-and-hilbert-work-packages) cover 14 findings (11 high, 3 medium). [D11](curvature-comparison.md) proposes two sphere experiments. The [return to earlier proofs](implementation.md#hilbert-as-a-return-to-earlier-proofs) reuses the order, repetition and model examples.

Headless Chrome with reduced motion opened all 23 addresses at 375 × 812 and 1366 × 768 without horizontal page overflow or page exceptions on arrival. Keyboard checks covered radius 1 → 2 → 10 and the Pasch entry reaching and leaving A. The sheets separate model tests from these UI observations and record selected source checks. Full source review, physical devices, screen readers and learner trials remain open.

## Revisions on the fifth postulate and consistency

[Five packages](implementation.md#fifth-postulate-and-consistency-work-packages) record repairs for 19 findings (14 high, 5 medium). The [route trial](entering-curved-spaces.md#trial-after-the-disk) retains the existing preview before the globe and return after the disk.

The revised reader was checked at 375 × 812 and 1366 × 768 across the available layouts. The repair log records the interactive checks and separates them from the engine cases and from the pending learner trial.

## Revisions in Hyperbolic geometry

[Five packages](implementation.md#hyperbolic-geometry-work-packages) record repairs for 24 findings (15 high, 9 medium). [D10](disk-angles.md) compares a right angle at the rim with an oblique crossing in the disk and gives I.29 and V separate angle selections. Adoption awaits learner evidence.

A reduced-motion headless Chrome pass opened all 45 addresses at 375 × 812 and 1366 × 768. No horizontal page overflow or page exceptions were observed on arrival. The engine cases in the sheets were evaluated separately. Full interactive, physical device, screen reader, learner and fresh source checks remain open.

## Revisions in Spherical geometry

[Five packages](implementation.md#spherical-geometry-work-packages) record repairs for 18 findings (12 high, 6 medium). They cover spherical projection, circle contact, route lengths, the area proof and the distinction between local angles and the fifth postulate. The [entry route and D09](entering-curved-spaces.md) await learner evidence.

Reduced-motion Chrome opened all 32 addresses at 375 × 812 and 1366 × 768 without horizontal page overflow or essential text below the initial viewport. Both layouts accepted 12,4 for the exact 12,5% octant question. The separate engine sweep found six failing longitudes. Physical devices, screen readers, learner trials and fresh source verification remain open.

## Revisions in Trigonometry

[Work packages](implementation.md#trigonometry-work-packages) record repairs for 20 findings (11 high, 8 medium, 1 low). The revised lessons use signed ordinates, trace intercepted arcs and retain the valid diameter and chord readings when auxiliary angles disappear. [D08](implementation.md#d08-first-katex-comparison) remains proposed for M10.5-G.

A reduced-motion Chrome pass opened all 46 addresses at 375 × 812 and 1366 × 768. No horizontal page overflow appeared. Seven proof steps extended below the initial narrow viewport. In both layouts the river question rejected 141 and requested 142. Physical devices, screen readers, learner trials and fresh source verification remain open.

## Revisions in Similarity

[Work packages](implementation.md#similarity-work-packages) record repairs for 31 findings (16 high, 13 medium, 2 low). The revised lessons specify ratio order, prove the placements in VI.4 from one matched side and connect the two descents through a fixed common unit. The [D07 editorial pilot](implementation.md#d07-which-quantity-is-the-reference) awaits learner evidence.

A reduced-motion Chrome pass opened all 81 addresses at 375 × 812 and 1366 × 768. No horizontal page overflow appeared. Essential text extended below the initial mobile viewport at 13 proof steps. Check scrolling and figure access on a phone before deciding how much to shorten. Chrome accepted 4,87 for the 4,85 task in both layouts. The engine accepted the pentagon construction in both orders of the last two circles. Physical device checks, learner trials and fresh historical source readings remain open.

## Revisions in Goniometry

[Work packages](implementation.md#goniometry-work-packages) record repairs for 23 findings. The [D06 pilot](implementation.md#d06-position-and-turn) links position, directed turn, ordinary opening and graph input. Learner evidence is pending.

The baseline opened all 43 section and proof addresses at both reference sizes. In the revised reader four representative sections fit horizontally at both sizes in the three layout settings. Keyboard and pointer reach the halfway coordinates and the rounding question rejects 0,98. Physical touch, assistive technology and learner trials remain open.

## Revisions in Pythagoras

[Work packages](implementation.md#pythagoras-work-packages) record repairs for all 17 findings. I.48 uses exact answers and draws the exterior square in both orientations. III.31 guards both ends of each diameter and proves the converse for the paper corner. I.47 explains both area comparisons and tries the editorial D05 pilot. Learner evidence is pending.

At the baseline, Chrome opened all 47 section and proof addresses at 375 × 812 and 1366 × 768 with reduced motion. The mobile issue at `i47/proof/two-halves` prompted a shorter first reading. The revised layout awaits a live check because the local preview timed out.

## Revisions in Parallels

I.27 and I.29 now distinguish the givens from what each conditional figure illustrates, and each covers both sides of the transversal. I.28 states the last inference from equal alternates to parallelism. The disk keeps the designated angle pair and distinguishes a live crossing from the counterexample. Numbered results lead in Consulta. [Implementation and D04 pilot](implementation.md#parallels-work-packages)

For M10.5-C keep the path I.16 → I.27 → I.31 distinct from the I.29 angle transfer in I.32. Start with a reminder of I.31 at the point of use. Decide on a separate methods lesson after testing unaided transfer.

## Revisions in Triangles

- **I.1.** Distinguish two intersections, one contact and separation. Name both candidates and follow the two radius comparisons to the conclusion.
- **I.4 and I.5.** Choose the side of the ray when aligning a triangle, choose the base even in an equilateral triangle and follow the two angle subtractions. Test the taxi examples using ordinary angles and taxi lengths.
- **I.15 and I.16.** Follow the arms through the spherical crossing, carry out both cancellations and both exterior-angle constructions, and separate a strict lower bound from an exact angle sum.

For M10.5-C, add local reminders of I.3, I.10 and I.13 where used. Test these before moving full lessons forward from M12. The next review should trace I.16 into I.27 and compare the prior I.32 sheet.

**Checks.** At this baseline the first lookup result for each proposition number opened its statement. A Chrome pass at 375 × 812 with reduced motion opened all 76 section and proof addresses. No horizontal page overflow or essential text below the viewport was detected at rest. This limited check leaves label collisions, other layouts, assistive technology and learner trials open.

## Revisions in Foundations

- **SP1–SP7.** Compare a minimum with a longer walk, a zero distance with a positive one, and one stop under both metrics. At alignment the valid lengths stay visible. The detour examples distinguish exact equality from the two readings of 4.03. The taxi figure leaves the point free and compares fractional moves with the boundary.
- **EU1–EU7.** Separate the roles of the starting rules and an intersection assumption in I.1. The transversal keeps the marked angles on one side and the threshold uses the unrounded total. Test existence and uniqueness at the poles, then examine two lines through P in the disk against the equivalent parallel rule.

For M10.5-C, follow the equality case from `space/detour` into `space/statement`, and the difference between assumption and consequence from `space/euclids-road` through `foundations` into `i1/proof/intersection`. The historical source decisions and the pending pilot checks are recorded in the handoff.

## Revisions in First steps

- **S1–S7.** The folds and the half-turn now distinguish the general parallelogram from its special cases. The right-angle marker survives H = Q, and collapsed sides and triangles keep the last valid figure. The marked perpendicular, the triangle made by reflection and the two positions of P on one axis each have a check. The return compares a cut on a crease with a hole through four layers.
- **M1–M8.** The sliding triangles allow congruent cases and reveal the area after the prediction. The height is drawn to the base line, with H beyond B in the initial `half` scene. The square maximises the fenced area because every other rectangle leaves an unused square. The lesson labels the copy AE, builds partial and square units, compares the rugs' borders and returns to a shelf board scaled in one or two directions.

The source register checks the cut on a crease, the copied length, the units and the slider examples. The Proclus anecdote was omitted from `measuring`. The historical passage in `euler-formula/history` had no Heath citation, so the address now introduces a topological invariant with the frame. The old source notes remain in the register for audit. The figure rigidity claim cites Heath's I.8, and I.32 already cites Heath and MacTutor for the surviving report.

For M10.5-C, trace the half-turn from `symmetries/turning` to `measuring/half` and the distinction between congruence and area from `figures/same-figure` through `measuring/sliding` to I.47. Check the vocabulary route for “altezza” in Consulta alongside that work.

## How to read the sheets

Each address is the part after `#/`. Findings refer to the Italian text, including answers and folded notes, the YAML states, the source register and the cited prerequisites. Checks include direct queries to the lookup engine and selected scene evaluations. Numerical examples test the wording on specific figures. They cannot establish a theorem. The independent tasks are proposed interview prompts, with expected reasoning for the reviewer. No learner results, external mathematical sign-off or new device checks are claimed.

**Priority** reflects the consequence of leaving a passage as it is. High means a learner can acquire a false rule, encounter an unsupported generalisation or miss a necessary proof step. Medium means the path relies on an implicit distinction or action. Low means wording or presentation can be tightened. Each finding also names the kind of issue. Historical sources are checked here for coverage in the register. A fresh reading of the editions is still due where flagged.

## Revised sample for the maintainer

- **F1–F6.** Trace the outline and distinguish the disk from its rim. Compare equal openings with different arms. Test a missing tick on an equilateral triangle and a description over the phone. Check inclusive families in both the lesson and Consulta. The degree example now uses two right angles. The register keeps the earlier historical entry for audit.
- **I1–I5.** Move A inside and beyond the base span. Track the sum of the other angles. Choose the ray before applying I.29, follow each transversal and try the inverted pennant. Compare the neutral plane assumptions with great circles.
- **E1–E6.** Predict the cut before revealing counts. Drag the boundary point in a section through the cube. Compare original and triangulated counts, an open box and a handle. Derive all five candidate pairs. Separate double counting from Euler and check the deliberately incomplete kit.

The new questions expose some of the original interview examples. For an unaided trial, change the figures or numbers before reusing a prompt. Maintainer reading, learner observations and external review remain open.

## Original repair order

1. **Correct misleading rules.** F1 (marks), I1 (dragging), E1 (projection), I2 (neutral geometry) and E2 (holes). Keep the counterexamples as acceptance cases.
2. **Restore the proof and its prerequisites.** E3 (five possibilities), E4 (the change in counts), F2 (first geometry vocabulary), F3 (classification) and I3 (the two transversals).
3. **Make the tasks diagnostic.** F4–F6, I4–I5 and E5–E6. Verify source coverage in the three sheets alongside the corresponding edits. Resolve any unsupported claim before publishing revised text.

For Trial 0, ask for a prediction first, wait for a reason, then offer one neutral prompt if needed. Record separately what was said unaided, after a hint and after reopening the lesson. A correct number without a reason leaves the explanatory goal open. Discuss one high-priority finding and one independent task per sheet with the maintainer before extending this review to the other stages.
