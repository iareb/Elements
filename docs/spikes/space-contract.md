# Spike: space-contract

December 14, 2026. Branch `spike/space-contract` (never merged, deleted on December 27, 2026).

**Question.** Can one `Space` contract serve the plane, the Poincaré disk and the sphere (distance, geodesics, angles, circles, intersections, isometries, projection)? Does the disk stay precise near the boundary with points kept on the hyperboloid? Tests: hyperbolic area = π − angle sum, Girard's formula on the sphere.

**Answer: yes to the contract; no to the reason given for precision.** One contract serves the three spaces, and the sphere and the hyperbolic plane share one implementation. Within the drawn disk every error stays under 1e-10. But keeping points on the hyperboloid does not by itself make the disk precise: computed from hyperboloid coordinates, distances and angles lose precision about twice as fast (in orders of magnitude) as the disk's own formulas, and fail completely at distance 20 from the centre. The engine keeps the points on the hyperboloid and computes distances and angles with the disk's formulas, which is as precise as the disk alone.

## What was built

| File | Content |
| --- | --- |
| `src/engine/space/space.ts` | The contract: scene coordinates in and out, drawing coordinates, distance, `along` (the geodesic through two points, extended past the second: Postulate 2), angle, side, area, `meet` (line–line, line–circle, circle–circle), isometries (translation, rotation, half-turn, reflection) as 3×3 matrices, random points |
| `src/engine/space/euclidean.ts` | The plane, on top of `plane.ts` from M0 |
| `src/engine/space/curved.ts` | The sphere and the hyperbolic plane with one set of formulas: a point is a vector p with ⟨p, p⟩ = +1 (unit sphere, dot product) or −1 (hyperboloid, Lorentz product x₁x₂ + y₁y₂ − t₁t₂). Lines and circles are both sections of the surface by a plane of ℝ³, so one intersection routine serves every pair of curves in both spaces |
| `src/engine/space/vec3.ts` | Vectors and matrices of ℝ³ |
| `src/engine/space/space.test.ts` | 27 tests, most of them run on each of the three spaces |
| `scripts/space-precision.ts` | The precision table, drift and timings below (`node scripts/space-precision.ts`) |

Each space reads the coordinates the lesson format already uses: plane `[x, y]`, disk `[x, y]` with x² + y² < 1, sphere `[latitude, longitude]` in degrees. A point of the plane is `{ x, y }`, of the sphere a unit vector, of the hyperbolic plane a vector of the hyperboloid; the contract is generic in the type of point, so code written against it does not see the difference.

## Tests

36 tests pass (9 from M0, 27 new). Unless stated, each runs on 1,000 random cases in each space.

| Test | What it checks |
| --- | --- |
| Distance | Zero on a point, symmetric, triangle inequality |
| Geodesics | `along(a, b, t)` is at distance t·ab from a, on the ray from a through b, and reaches b at t = 1 |
| Isometries | Translations, rotations, reflections and half-turns keep distances and angles; a translation takes its first point to its second |
| Orientation | A positive rotation turns to the left; a reflection sends a point to the other side of its line |
| Intersections | Every point found lies on both curves; two circles give first the point to the left of the line of centres |
| I.1 | The construction gives an equilateral triangle, with C on the left of AB, in all three spaces |
| Angle sum | π in the plane, more on the sphere, less in the hyperbolic plane (1,000 triangles each) |
| **Girard and the defect** | The area computed from the angles (angle sum − π on the sphere, π − angle sum in the hyperbolic plane) matches the area integrated **without angles**: the triangle split into 4⁶ and 4⁷ small triangles by the midpoints of the sides, each measured by Heron's formula on its geodesic sides, with Richardson extrapolation. Agreement within 1e-6 on 20 triangles per space |
| Precision | Up to distance 7 from the centre (see below), a triangle moved there keeps its sides and area within 1e-9; 10,000 small drags keep it within 1e-9 |

**Found by computation, not yet from a source.** On the sphere the two circles of I.1 meet only while AB is at most 120° (tested at 119.999° and 120.001°): beyond that the construction fails, although no postulate is broken. A lesson can use this only after the fact is checked against a source and entered in the register.

## Precision far from the centre of the disk

An equilateral triangle of side 1 at the centre, turned and then moved to hyperbolic distance R from the centre, measured again. Errors are absolute; `1 − |z|` is how far the triangle is from the edge of the disk. "Hyperboloid" is the engine as built; "disk" keeps Poincaré coordinates, moves them by a Möbius map and measures them with the disk's formulas.

| R | 1 − \|z\| | hyperboloid: side | hyperboloid: angle sum | hyperboloid: I.1 built there | disk: side | disk: angle sum |
| --- | --- | --- | --- | --- | --- |  --- |
| 1 | 2.6e-1 | 4.4e-16 | 0 | 4.4e-16 | 4.4e-16 | 0 |
| 3 | 4.0e-2 | 2.8e-15 | 8.9e-16 | 3.5e-14 | 2.8e-15 | 8.9e-16 |
| 5 | 5.5e-3 | 9.5e-15 | 4.4e-16 | 6.1e-13 | 1.3e-14 | 1.3e-15 |
| **7** | **7.5e-4** | **6.1e-14** | **2.8e-14** | **7.1e-11** | **9.5e-14** | **4.4e-15** |
| 10 | 3.7e-5 | 9.9e-13 | 4.0e-13 | 3.6e-8 | 2.7e-12 | 1.6e-12 |
| 15 | 2.5e-7 | 2.0e-10 | 1.9e-11 | wrong | 7.3e-10 | 3.2e-10 |
| 20 | 1.7e-9 | 1.8e-8 | 7.8e-9 | wrong | 4.6e-8 | 1.5e-8 |
| 25 | 1.1e-11 | 2.1e-6 | 6.3e-7 | wrong | 1.1e-5 | 2.3e-6 |
| 30 | 7.7e-14 | 5.8e-4 | 2.0e-4 | wrong | 1.2e-3 | 1.7e-6 |
| 35 | 3.3e-16 | 9.3e-2 | 4.0e-2 | wrong | 4.5e-1 | 1.2e-1 |

**R = 7 is the edge of what can be drawn**: on a disk 800 px wide, one pixel from the edge is at R ≈ 6.7 (on a disk 400 px wide, R ≈ 6.0). Up to there every error is under 1e-10.

What the numbers showed along the way:

1. **The first version computed everything from the hyperboloid's coordinates**, as the design assumed. Distance came from ⟨a − b, a − b⟩, angles from a determinant. At R = 10 the side was wrong by 1.9e-8 and the angle sum by 9.1e-9; at R = 20 the error on the side was 1.0, as large as the side itself. The coordinates grow like e^R and these formulas subtract their products, so the error grows like e^(2R) or faster. The disk's formulas lose only like e^R.
2. **Distances and angles now go through the disk**: b seen from a with a moved to the centre, (w − z)/(1 − z̄w). Its length gives the distance, its direction the angle, because the disk keeps angles. The table above is this version: as precise as the disk alone, slightly better far out.
3. **Intersections** still use the hyperboloid's coordinates, through the planes that cut the surface, and lose like e^(2R): 7e-11 at R = 7, 4e-8 at R = 10, wrong from R = 15. Moving the figure to the centre first was tried and made it no better, because the move itself costs as much. Good enough for lessons; to redo if hyperbolic tilings ever need constructions far out.
4. **Translations** were first built from two half-turns. Far from the centre their matrices have entries like e^(2R). They are now the closed form of the Lorentz boost, with entries like e^R.

**Where the hyperboloid still helps.** Disk coordinates reach |z| = 1 in floating point at R ≈ 37: points beyond cannot be told apart from the edge, while on the hyperboloid they stay distinct up to R ≈ 700. Isometries are plain 3×3 matrices, composed by multiplication, and the code is shared with the sphere. Nothing in the lessons goes past R = 7.

**Drift.** A triangle dragged 10,000 times by small steps keeps its sides within 1.3e-14 in the hyperbolic plane and 2.0e-13 on the sphere. After every isometry a point is put back on its surface: on the sphere by dividing by its length, on the hyperboloid by recomputing t from x and y.

## Speed

On the development computer (Node 22), average of 100,000 calls:

| Space | I.1: two circles and where they meet | One angle |
| --- | --- | --- |
| Plane | 0.14 µs | 0.02 µs |
| Sphere | 0.59 µs | 0.26 µs |
| Hyperbolic plane | 0.55 µs | 0.20 µs |

A step of a lesson computes a few dozen objects: microseconds per frame, also on a phone many times slower.

## Decisions for M1 and M2

1. **The contract is the one in `space.ts`.** The lesson evaluator (`scene.ts` on the `lesson-format` branch) becomes generic in the space when it lands in M1. Then the claims of I.32 on the disk and the sphere, marked "not computable yet" by `pnpm lessons`, are checked like the others.
2. **The hyperbolic plane keeps points on the hyperboloid and computes distances and angles in the disk.** `design.md` is corrected: the representation alone does not give the precision.
3. **Equal within 1e-9** stays the tolerance of the checks. It holds in every space up to the edge of the drawn disk.

## Limits and what was not tried

- **No drawing.** `project` gives the drawing coordinates and `along` samples a geodesic, but no renderer was written. Drawing is the `sphere-r3f` spike, and the reader in M1 and M2.
- **No Klein model or half-plane.** They are other projections of the same hyperboloid: a function each, when a lesson needs them.
- **Degenerate cases** return nothing or NaN: antipodal points on the sphere (no single geodesic), a point that is its own vertex. The evaluator in M1 must turn them into the lesson's "degenerate" rules.
- **"Tangent" means two points closer than 1e-9.** Exact tangency cannot be reached by dragging, so the choice matters only for figures written on purpose to touch.
- **Random hyperbolic points** stay within radius 0.9 of the disk (R ≤ 2.9). The precision beyond that is covered by the table, not by the random tests.
