# Spherical geometry · Euclid on the sphere

[Review index](README.md) · [Italian lesson](../../../content/lessons/euclid-on-the-sphere/it.md) · [Scenes and questions](../../../content/lessons/euclid-on-the-sphere/lesson.yaml) · Baseline `3c9e115` · Levels 1–3 · 9 sections, 3 questions.

**Goal.** Identify the precise hypothesis lost when a familiar argument fails. Keep the ant, the two poles and the attempted construction from I.1.

## Meaning and questions

- `euclid-on-the-sphere/situation` uses the ant walking without steering. The tape is a local approximation. In the return fold distinguish extending a path from continuing to minimise distance.
- `euclid-on-the-sphere/try-it` asks for the number of meetings. Trace the northbound arcs first, then both full great circles. At M and Q use [local directions](entering-curved-spaces.md). For M at −25° and Q at 40° longitude, the pole angle is 65°. Label interior NQM separately from exterior MQS.
- `euclid-on-the-sphere/postulates` asks which statements survive. Split each folded verdict into its literal wording and any additional assumption. See the five checks below.
- `euclid-on-the-sphere/equilateral` tests I.1 with two circles. Ask for the last possible contact and whether that contact makes a triangle. At 120° the three points lie on one great circle. Preserve the contact point separately from any triangle measurements.
- `euclid-on-the-sphere/what-stays` uses reflection in the bisecting great circle to exchange equal legs in I.5. For I.4 identify the rigid motion matching the incident directions and the given short lengths. I.15 follows from the opposite tangent rays at a crossing. Scope each argument to defined directions.
- `euclid-on-the-sphere/what-falls` compares the exterior angle MQS with the remote interior angle NMQ. Each is 90°. The strict inequality used in I.16 fails, removing the contradiction in I.27. The folded three-right-angle example requires a 90° longitude gap. The default has sum 245°.
- `euclid-on-the-sphere/changed` contrasts I.32 and I.47. An octant gives sum 270° and three equal nonzero sides, so the two equal leg squares sum to twice the hypotenuse square. Retain the cosine comparison. Match the III.31 fold to `iii31/other-spaces` with radius strictly between 0° and 90° and a short diameter through the centre.
- `euclid-on-the-sphere/history` should point back to the Menelaus note and concentrate on the change of domain. Check F92 and the history label before repeating a priority claim.
- `euclid-on-the-sphere/ships` separates intersection from collision. Equal departure times, equal speeds and uninterrupted travel matter. The factor one half at latitude 60° compares parallel arcs with the same longitude span on the sphere.

## Five folded checks

| Postulate | Warrant and limit |
| --- | --- |
| I | A centre plane through the endpoints exists even for antipodes. Infinitely many such planes then work. Separate existence from uniqueness as in `foundations/on-the-sphere`. |
| II | Continue the great circle indefinitely. After 360° the traveller returns. Extension supplies no global linear order. |
| III | In the distance interpretation, a radius between zero and π on a unit sphere gives an ordinary circle. At π only the antipode remains. Larger distances are impossible. Explain how a radius supplied by a shortest segment constrains the question. |
| IV | Rotations can align a point and a chosen direction with another such pair. The two perpendicular directions bound equal quarter turns. |
| V | The strict inequality in `foundations/postulate-5` excludes the two-right-angle case. The meeting at equality does not refute that conditional. Through an external point there are zero disjoint great circles, contradicting the exactly-one rule in `foundations/parallels`. The usual equivalence needs background hypotheses. Keep the disk comparison in `foundations/in-the-disk`. |

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| ES1 · High | The first postulate verdict conflicts with Foundations. | Ask separately whether a route exists and whether it is determined. Test antipodal endpoints in both lessons. |
| ES2 · High | A meeting at equality risks being read as a counterexample to V and a proof of independence. | Ask whether the premise holds before counting parallels. Use the [two-stage route](entering-curved-spaces.md). Require a reason why the sphere changes more than parallelism. |
| ES3 · High | The default marks an exterior angle at Q. At antipodal M and Q the scene still returns right angles. Exact 36° can throw. | Identify the rays in text and marks. Separate the chosen equator from the undefined short segment. Suppress dependent readings and explain coincident meridian lines. Test recovery. |
| ES4 · High | The construction boundary conflates tangency, failure and a valid triangle. | Distinguish two intersections for 0° < d < 120°, one degenerate contact at 120° and none above. At zero explain coincident centres. Test both the intersection routine and the choice of a side. |
| ES5 · Medium | Results cross between ordinary and spherical figures without all domain restrictions in view. | Include short arcs, the III.31 radius and the actual pole angle at direct entry. In the ship answer name the timing assumptions. |

## Reproduce and retrieve

For d = AB with 0 < d < 180° the locus equidistant from A and B is the great circle in the plane perpendicular to chord AB through the centre (equal spherical distances give equal chords). The near and far arc midpoints lie on it. The common distance ranges from d/2 to 180° − d/2. Indeed the triangle inequality gives the lower bound and applying it to the antipode of the candidate gives the upper bound. Reflection exchanges the two halves of the locus. For an explicit count, equal distances d require the two unit-vector dot products with A and B to equal cos d. These planes cut out a line through the bisector plane, meeting the sphere twice before tangency, once at it. Provide a sourced elementary illustration before using this reasoning in a lesson.

On the unit sphere set the centres to (0°, 0°) and (0°, d) and both radii to d. The engine returns 2, 0, 0 intersections at 119.999°, 120°, 120.001°. A missing triangle is appropriate at the last two positions. A missing contact at the middle one needs a separate check. Trace V47, V75, F92 and the relevant Euclid references. Test “geometria sferica” at `postulates`.

## Independent task

«Due navi partono dall’equatore lungo meridiani separati di 50°, verso nord, alla stessa velocità. Una parte un’ora dopo. Le rotte si incontrano? Le navi arrivano insieme al polo? Puoi applicare il quinto postulato ai due angoli sull’equatore?»

Expect intersecting routes, equal quarter-circle distances and a one-hour arrival gap. The angles sum to 180°, outside the strict premise. Prompt «Quali due grandezze hai confrontato?»
