# Foundations · Euclid’s starting rules

[Review index](README.md) · [Italian lesson](../../../content/lessons/foundations/it.md) · [Scenes and questions](../../../content/lessons/foundations/lesson.yaml) · Baseline `0fa5b22` · Levels 1–4 · 15 sections, 3 questions.

**Goal.** Explain why a chain of reasons needs starting points. Distinguish naming an object, permitting a construction, using a common rule and deriving a result. At level 4, identify exactly which assumption a different space challenges.

**Keep.** The card game motivates shared rules. The dictionary activity exposes a regress. Comparing neighbouring right angles before comparing distant ones separates definition 10 from postulate 4. Keep the question about the opposite side of the transversal and the handoff to I.1.

## Where meaning is built

| Address | What the learner has to connect |
|---|---|
| `foundations/situation`, `foundations/try-it`, `foundations/definitions` | Game rules → words taken as starting points → assumptions accepted before reasoning. The pencil mark stands for an ideal point. Defining an equilateral triangle leaves its construction open. |
| `foundations/right-angle`, `foundations/postulate-4` | Compare adjacent angles on a straight line. The same unit works at different locations. Return to the set square at the end. |
| `foundations/postulate-1`, `foundations/postulate-2` | Join endpoints, then extend. A segment and its supporting line share a direction. Existence and uniqueness are separate questions. |
| `foundations/postulate-3` | Fix O and a given radius OP. The circumference supplies equal lengths in different directions. Transferring a remote length is a different task. |
| `foundations/postulate-5`, `foundations/parallels` | Identify a transversal, its interior angles on one side and the predicted meeting side. Equality requires a separate argument. The definition of parallels requires coplanarity. |
| `foundations/common-notions` | A shared piece BC connects equal starting lengths to equal sums. Removing it reverses the operation. Common notion 1 will be needed in I.1. |
| `foundations/on-the-sphere`, `foundations/in-the-disk` | The poles test uniqueness. The disk tests the number of parallels. The two examples challenge different assumptions. |
| `foundations/history`, `foundations/return` | Failed attempts versus a countermodel. The square transfers a right angle. Postulate 3 begins the next construction. |

## Findings

| ID · Priority · Kind | Address and evidence | Smallest repair and check |
|---|---|---|
| EU1 · High · Missing logical bridge | `foundations/try-it` puts the regress of reasons and the three groups in further reading. The next sections define a definition but never explicitly introduce what “postulato” means before listing five. A reader can answer all three questions without distinguishing an assumption from a theorem. | After the dictionary exercise ask “Why may I draw it?” and then “Why must the lengths agree?” Put the need for starting assumptions in the main path. Sort one example each of a definition, a geometric postulate, a common rule and a conclusion. Let the reader explain why the definition alone cannot build a triangle. |
| EU2 · High · Broken configuration | `foundations/postulate-5` asks R to stay right of P. It can cross PQ. The marked angles then lie on opposite sides, yet their sum remains visible. At R on PQ the transversal coincides with one line. | Keep the construction on the stated side or consistently select rays on one side when R crosses. Guard coincidence with the transversal. Test the crossing and return using the cases below. Require the predicted side to match X whenever the hypothesis holds. |
| EU3 · High · Threshold and deduction | `foundations/postulate-5` can display 180.00° for an intersecting pair. X may also be off screen. `foundations/parallels` postpones the distinction between I.28 and I.29. The fifth postulate alone gives no conclusion at equality. | Offer three exact example positions and a free drag. Distinguish less, equal and greater using construction data, with an explicit indication for rounded values. Show the two adjacent half-turns behind 360°. Ask why equality needs another result and identify the two directions of implication beside the figure. |
| EU4 · High · Independence | `foundations/in-the-disk` moves from two non-intersecting lines through P to failure of postulate 5. Postulate 5 was stated in terms of angles. The equivalent parallel rule comes later under history. The claim that the first four hold is doing essential work. | First derive the conflict with the parallel rule. The two distinct lines meet at P yet both miss AB. State the connection to postulate 5 under the remaining plane assumptions, with a link to `fifth-postulate`. Identify the model properties being borrowed from `consistency/the-others`. Ask why a sphere or a long list of unsuccessful proofs cannot substitute for that argument. |
| EU5 · Medium · Scope of uniqueness | `foundations/postulate-1` states existence. Uniqueness appears in the historical note. `foundations/on-the-sphere` asks the reader to reconsider the first postulate when many routes connect the poles. A reader can infer that no segment exists. | Ask separately whether a route exists and whether it is unique. Compare an ordinary pair with opposite poles. Name the additional uniqueness assumption explicitly and distinguish a shortest semicircle from the entire great circle. Test with two different meridians. |
| EU6 · Medium · Model and movement | `foundations/in-the-disk` describes all lines as arcs. Diameters occur too, as `consistency/dictionary` explains. Dragging C onto A yields an intersection. Setting C = D gives only one candidate line. A short drawn length near the rim alone does not determine a large intrinsic length. | Say “in the starting figure”. Ask for two distinct lines missing AB, then deliberately break each condition. Try a diameter through P. Explain distortion by comparing equal small map lengths at different distances from the centre. Keep the boundary outside the space. |
| EU7 · Medium · Construction versus inference | `foundations/postulate-3` combines permission to draw with the definition explaining equal radii. `foundations/common-notions` tests addition. `foundations/return` tests drawing alone. A direct jump to I.1 still needs the equality chain and an intersection assumption. | Contrast drawing a circle with inferring OP = OQ from its definition. Join two such comparisons using common notion 1. Ask which rule ensures a shared point. Refer to `i1/proof/intersection` for the extra assumption. Keep the set-square return and let the learner classify a reason before reading the proof. |

## Reproducible checks

In the Euclidean `fifth-postulate` scene keep P = (−1.5, 1), Q = (−1.5, −1) and S = (1, −0.5). These are direct evaluator inputs. The threshold examples do not assume pixel-perfect dragging.

| R | Sum in degrees, approximately | What the construction gives |
|---|---|---|
| (1, 0.3) | 153.05 | Right. Chrome at 375 × 812 also showed 74.36° and 78.69°. |
| (1, 1.4999) | 179.997796 | X ≈ (49998.5, 9999). Two decimal places give 180.00°. |
| (1, 1.5) | 180 | Distinct parallel lines, no X. |
| (1, 1.6) | 182.19 | X ≈ (−51.5, −11), on the left. |
| (−2.5, 0) | 123.69 | X = (−4, −1.5), on the left. The angles no longer form a same-side pair. |
| (−1.5, 0) | 78.69 | The first angle is 0°. X = Q. The evaluator reports no degeneracy. |

In `disk`, copy A’s position to C and check X = A. Copy D’s position to C and compare the two defining pairs. In `poles`, Chrome showed three sums of 180°. Copying B’s position to A preserves the sums while duplicating a path. Equal totals do not certify distinct examples.

**Lookup and sources.** “Assioma” reaches common notions. “Postulato” lists individual postulates. The first results for “teorema” are examples, beginning with I.5. Offer a short route to the distinction in EU1. F-45 covers the implicit uniqueness reading, F-09 the parallel results and F-48 and V-15 the disk argument. Recheck the historical evidence separately. F-13 cites Heath alone for the named attempts, dates and Playfair. F-46 cites Heath for Aristotle. F-58 documents Hilbert’s own argument in the 1902 edition. Verify the 1899 attribution and distinguish Hilbert’s assessment from a mathematical error in choosing a different axiom system. Check the common-notion authorship note under F-01 against P5. Do not silently drop these topics from the evidence register.

## Independent task

Give a learner a fixed segment UV. Suppose a point W lies on the circle centred at U through V and on the circle centred at V through U. Ask why UW and VW have equal length. Then cover the drawing and ask whether drawing the two circles by itself guarantees that W can be chosen.

**Expected reasoning.** Postulate 3 supplies the circles. The definition gives UW = UV and VW = VU. UV and VU name the same segment. Common notion 1 gives UW = VW. The conditional argument assumed W. Existence of an intersection needs its own justification. A neutral prompt is “Which sentence first gave you W?”
