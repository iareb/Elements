# Foundations · What is a space?

[Review index](README.md) · [Italian lesson](../../../content/lessons/space/it.md) · [Scenes and questions](../../../content/lessons/space/lesson.yaml) · Baseline `0fa5b22` · Levels 1–3 · 10 sections, 5 questions.

**Goal.** Given the same two endpoints, specify what is allowed, justify a minimum and decide whether a proposed stop preserves it. At level 3, reject a proposed distance by naming a violated rule and construct the boundary at a fixed taxi distance.

**Keep.** Four steps across and three up make the library story testable with the strip from `measuring/try-it`. Moving M beyond an endpoint is a good counterexample. Both taxi questions hide their figures until the prediction. Keep the final comparison of starting rules with Euclid’s theorems.

## Where meaning is built

| Address | What the learner has to connect |
|---|---|
| `space/situation`, `space/try-it` | Choose a route for a specific traveller. One grid edge can stand for 100 m. Walking the edges gives 7 units, transferring the diagonal gives about 5. The exact calculation borrows I.47. |
| `space/distance`, `space/detour` | Compare the fixed corner H with a freely chosen stop M. Straight, between and beyond are distinct tests. Equality on a Euclidean segment prepares the weaker inequality. |
| `space/statement` | A set of points and a number for each pair → four tests. The one-way street tests symmetry. The discrete example separates a distance from the existence of intermediate stops. |
| `space/plane` | Interpret a pair in order, identify H, turn signed changes into lengths and undo squaring. Coordinates are developed later in `coordinates/distance`. |
| `space/taxicab`, `space/taxicab-circle` | Keep the points, change the distance. Compare three shortest paths. Keep the radius, change the boundary. Recall the region and its rim from `figures/circle`. |
| `space/return`, `space/euclids-road` | Contrast surface travel with cutting through the Earth. Ask which properties were required and which were deduced. This leads directly to `foundations/try-it`. |

## Findings

| ID · Priority · Kind | Address and evidence | Smallest repair and check |
|---|---|---|
| SP1 · High · Meaning of distance | `space/situation` gives 700 m walked. No condition rules out a shorter street route. At `space/taxicab` the minimum is justified only for routes going right and up, although the endpoints move freely. | Specify the shortest street route in the opening. Use 100 m blocks and ask whether a walk of 900 m changes either distance. For a route to the left and down, count both changes without sign. A backtrack adds length. Distinguish the continuous model from intersections on a fixed grid. |
| SP2 · High · Definition | `space/statement` and Consulta say zero “solo fra un punto e se stesso”. This can be read in only one direction. The explanation covers distinct points alone. Assigning 1 to every pair, including identical points, would pass that reading and the other three tests. | Require both facts explicitly. Staying at A costs zero. Distinct points have positive distance. Compare the all-ones table with the discrete example after replacing the diagonal by zeros. Ask why a third distinct stop costs 2 rather than 1. |
| SP3 · High · Domain of equality | `space/detour` gives the Euclidean equality test. `space/statement` reuses that scene for any metric. `space/euclids-road` calls I.20 the same statement. I.20 concerns strict inequality in a genuine triangle. H gives equality for the taxi even off the Euclidean segment. | Label the segment criterion as Euclidean. In the 4 by 3 example ask about H twice. In the plane 7 > 5, for the taxi 7 = 7. Separate the collinear cases from I.20 as V-13 does. Explain why the general rule admits equality. |
| SP4 · High · Interaction | `space/taxicab-circle` asks the reader to drag P on the square, but P is free. One arrow press breaks the apparent invariant. The title says “cerchio”, while the question asks about the boundary alone. | Keep P free and explicitly ask for points inside, on and outside the boundary. Compare the sum with 2 and identify the boundary as the taxi circumference. Include fractional steps in the prompt. Whole steps alone give only eight grid points. Test (1, 0.5), (1.5, 0.5) and (1.5, 1). |
| SP5 · Medium · Prerequisite | `space/plane` introduces x, y, subscripts, bars, squares and a square root together. The worked example reverses the two lengths shown at rest. The same final 5 conceals a swap. | Mark an origin and unit, read horizontal then vertical, and build H from one coordinate of each endpoint. Use the displayed 4 across and 3 up first. Ask what positive length squares to 25 before naming the root. Reverse the trip and check that signs change while lengths do not. Link to the later coordinate lesson. |
| SP6 · Medium · Exactness and limits | `space/distance` explicitly invites alignment. H then coincides with an endpoint and the right angle is undefined. In `space/detour` rounded readings can match for an off-line M. | Preserve valid zero lengths and suppress the undefined corner, explaining why the turn disappears. Test both alignments and A = B. Ask for the position of M as justification. Give a deliberate way to place M exactly on AB and distinguish a rounded match from exact equality. |
| SP7 · Medium · Generalisation | `space/return` implies that changing a distance changes shortest paths, circles and angles. The discrete example already shows the limits of reasoning about paths. Measuring the same Euclidean trip in centimetres instead of metres changes every positive number while preserving shortest routes and angles. | Say what *can* change and identify the particular examples. Ask which route changes when units alone change. End by specifying what motion on the sphere permits. Save claims about angle sums for spaces in which angles have been defined. |

## Reproducible checks

- Chrome at 375 × 812, after answering `what-shape`, showed OH = 1.20, HP = 0.80 and sum 2.00. With P focused, ArrowRight gave 1.37, 0.80 and 2.17. The exact increment depends on scale. The evaluator at P = (1, 0.5) gives 1 + 0.5.
- In `right-triangle` leave A at (−2, −1) and set B = (2, −1). AH = AB = 4, HB = 0. The evaluator returns NaN for AHB without a degeneracy flag. This concerns the underlying angle. The lesson displays lengths.
- In `detour`, M = (0, −0.24) lies 0.01 above the midpoint. AM + MB ≈ 4.031178 and AB ≈ 4.031129 both round to 4.03.
- In `streets`, B = (−4, −2) gives horizontal and vertical lengths 2 and 1. AP + PQ + QB = 1 + 1 + 1. Chrome at rest showed three sums of 7 and direct length 5.

**Lookup and sources.** “Spazio metrico”, “piano euclideo” and “distanza del taxi” lead to the expected sections. Carry the unsigned changes from the taxi entry into the lesson. Recheck F-35 against both directions of the zero condition. F-36 and V-05 distinguish the metrics and routes. V-12–V-14 cover the examples. The source panel data for `distance` are empty. Connect its calculation to I.47 and its equality case to the two legs. F-37 covers the sphere. F-44 cites Heath alone for the Epicurean anecdote. Seek modern corroboration under P5 before keeping it.

## Independent task

On squared paper a clinic lies three blocks left and four down from home. A friend waits one block left and three down from home. Can a taxi stop there on a shortest trip? Would the same be true of a drone flying straight? Move the friend one more block left and ask again.

**Expected reasoning.** Both stops are inside the rectangle between the endpoints. Each permits a route with no backtracking, totalling seven blocks. Neither lies on the straight segment, so each lengthens the drone trip. Ask “Which movements would have to be undone?” if the learner counts turns alone.
