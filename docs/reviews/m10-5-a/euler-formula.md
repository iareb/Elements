# Solid geometry · Euler’s formula

[Review index](README.md) · [Italian lesson](../../../content/lessons/euler-formula/it.md) · [Scenes and questions](../../../content/lessons/euler-formula/lesson.yaml) · Levels 2–4 · 11 sections, 6 proof steps, 6 questions.

**Goal.** Count by incidence and use V − E + F = 2 for a convex polyhedron (2). Explain what survives projection (3). Justify the invariant under triangulation, the two angle totals and the scope of the result (4).

**Keep.** The stick, ball and paper model gives each symbol a physical meaning. The same three colours follow the pieces into arithmetic. The cut corner provides a local change the reader can check. The frame challenges the hypothesis before showing the counts. The football recovers the original problem of counting inaccessible edges.

## Where meaning is built

| Address | What the learner has to connect |
|---|---|
| `euler-formula/situation`, `euler-formula/three-words` | `figures/parts` supplies point, segment and polygon. The box and cube distinguish vertices, edges and faces, then distinguish a piece from its count V, E or F (F-197). The die question tests recognition. |
| `euler-formula/count`, `euler-formula/try-others` | Two faces share an edge → divide a sum of side counts by two. Compare five solids. Truncation adds a net two vertices, three edges and one face (V-156). |
| `euler-formula/statement`, `euler-formula/air` | The formula is restricted to convex polyhedra (F-194). The segment test for convexity is in the proof given. The slider introduces projection. Great circles and the area formula come from `great-circles` and `spherical-triangles/statement`. |
| `euler-formula/proof/blow-up`, `euler-formula/proof/cut` | Project the boundary from an interior point (V-157), then partition each face by noncrossing diagonals. Each added diagonal raises E and F by one. Only the second operation changes counts. |
| `euler-formula/proof/three-sides`, `euler-formula/proof/corners`, `euler-formula/proof/triangles` | A shared side gives 3F = 2E after subdivision. Around each vertex collect 360°. Over all triangles collect 180° per triangle plus their shares of 720° by Girard. |
| `euler-formula/proof/put-together` | Both sums count every triangle angle once. V = F/2 + 2 and E = 3F/2 give 2 (V-158). The final remark about curvature assumes the distinction between local and total curvature. Compare `curvature/definition`. |
| `euler-formula/hole`, `euler-formula/five-again` | The frame introduces g. The alternative count introduces n sides per face and k edges per vertex. `regular-solids/statement` supplies the regularity conditions. See E2 and E3. |
| `euler-formula/history`, `euler-formula/football` | The historical note names topology. For the ball, 12 × 5 + 20 × 6 = 180 side occurrences give 90 seams. Then 32 faces and 90 seams give 60 meeting points (F-193, V-155). |

## Findings

| ID · Priority · Kind | Address and evidence | Smallest repair and check |
|---|---|---|
| E1 · High · Incorrect domain | `euler-formula/proof/blow-up`. The assumption says each point on the sphere receives one point of the solid. A ray passes through many interior points. V-157 says that the ray **exits** once. The statement says “without indentations” before the segment test is available. | Give the segment test at `euler-formula/statement`. Choose an interior light and explicitly project the **boundary**. Draw a ray through two interior points and one exit. Ask which one maps to the sphere and why vertices, edges and faces correspond. |
| E2 · High · Unstated scope | `euler-formula/hole`. After a single frame, the answer introduces g and “each hole removes two”. A missing face can also look like a hole. V-159 counts even the coplanar joins as edges. | Explain the joins. Compare a frame with a cube missing its lid (8 − 12 + 5 = 1). Keep the general formula in a sourced note for closed, connected, orientable surfaces divided into disk-like faces, with g counting handles. Check whether a reader can explain why a missing lid is outside the rule. |
| E3 · High · Proof gap | `euler-formula/five-again`. The text jumps from 1/k + 1/n > 1/2 to a list. The argument is already in V-160. Five candidate pairs alone give an upper bound. | If n and k are both at least 4 the sum is at most 1/2. One must be 3. The other reciprocal then exceeds 1/6, so the other integer is 3, 4 or 5. Swap the roles and count (3,3) once. Refer back to the five exhibited solids. Ask why (4,4) and (3,6) both fail. |
| E4 · Medium · Notation | `euler-formula/proof/cut` through `euler-formula/proof/put-together`. The meanings of E and F switch to the triangulation. A direct jump to 3F = 2E risks applying it to the original cube. The last line names curvature without distinguishing total from local. | Show the two rows below and label the active count in each step. Explicitly carry the result back to the original solid. End on the sum of the excesses, or source and explain total curvature separately. Ask when the equality 3F = 2E becomes valid. |
| E5 · Medium · Prediction | `euler-formula/try-others` asks for a calculation while the measures already show the result. The cut-corner changes are explained before a reader needs to reason about them. | Keep the computed check. Ask for the change in each count before switching to the cut cube. Ask which old edges became shorter and which were added. Expect +2, +3, +1 and net zero. |
| E6 · Low · Return | `euler-formula/football` says the formula gives both counts. The first calculation uses double counting alone. | Ask which answer can be obtained without Euler. Accept either order if justified. Return to the missing stick and ask whether a successful check guarantees all three counts are correct. |

### A bridge to test in the proof

| Cube | V | E | F | V − E + F | 3F and 2E |
|---|---:|---:|---:|---:|---|
| Before diagonals | 8 | 12 | 6 | 2 | 18 and 24 |
| After six diagonals | 8 | 18 | 12 | 2 | 36 and 36 |

The engine gives 60°, 120° and 60° for ABQ on the unit sphere, with area π/3 to numerical precision. The cube calculation gives 8 × 360° = 12 × 180° + 720° = 2880°. To generalise, use that the area shares sum to one. Equal areas are unnecessary.

**Source follow-up.** V-159 checks the frame. For the scope of the extension, see [MathWorld, Euler Characteristic, equations 1–2](https://mathworld.wolfram.com/EulerCharacteristic.html). Register the source before teaching the extension. F-194–F-196 cite Eppstein and MacTutor. Check the original account of Legendre’s attribution and the historical sourcing rule before closing the checklist. The primary lesson’s proof is distinct from the question of priority.

## Independent task

A closed convex model has two pentagonal faces and five quadrilateral faces. How many sticks and balls should a kit contain? A second kit lists 14 sticks and 9 balls. Is checking Euler’s formula enough to accept it?

**Expected reasoning.** There are 2 × 5 + 5 × 4 = 30 side occurrences, so 15 sticks. With seven faces, 2 + 15 − 7 = 10 balls. The second kit passes 9 − 14 + 7 = 2, yet 14 sticks only account for 28 side occurrences. Two errors can cancel. A neutral prompt is “Where does each stick appear in your count?” At level 4, ask what happens on adding one face diagonal. E and F rise together, V stays fixed, and some faces still have more than three sides.
