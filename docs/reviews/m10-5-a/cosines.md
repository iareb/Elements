# Trigonometry · Which projection changes sign?

[Review index](README.md) · [Italian lesson](../../../content/lessons/cosines/it.md) · [Scenes and questions](../../../content/lessons/cosines/lesson.yaml) · Baseline `b62a3f0` · Levels 3–4 · 10 sections, 7 proof steps, 5 questions.

**Goal.** Predict whether the third square is larger or smaller than the sum of the other two, identify the two equal areas and derive the signed correction. Keep both proofs and the hinge.

## Meaning and questions

- `cosines/situation` and `cosines/hinge`. Compare the villages with the same two distances at 90°. The right-triangle calculation is a reference value. I.47 only applies at the right angle. In the hinge the arms are 4 and 3, distinct from the opening story. Predict BC² > 25 above 90° and check either orientation. Use the ordinary included angle between 0° and 180°. Passing through alignment ends that increasing interval.
- `cosines/obtuse`. C, A, M occur in that order. Write BC² = BM² + (AC + AM)² and AB² = BM² + AM² by I.47. Expand the first and replace the common terms. The two rectangles add 2 AC × AM. Connect AM = AB cos(180° − α) = −AB cos α to the signed formula. Keep the question about addition before the calculation is disclosed.
- `cosines/statement`. For the acute picture AN = AC cos α by the right triangle ACN. Name the rectangle with sides AB and AN. At 90° the correction is zero. For obtuse α a negative projection makes subtraction increase the result. Introduce the distinction between an acute angle A and a triangle with **all** angles acute.
- `cosines/three-sides`. Assume a valid nondegenerate triangle. Isolate cos α = (AB² + AC² − BC²)/(2 AB × AC). For 3, 5 and 7 the numerator is −15 and denominator 30. The answer is obtuse. The unique angle in (0°, 180°) with cosine −1/2 is 120°. Read cos⁻¹ as inverse cosine on this range. Its input is a ratio. The reciprocal of −1/2 would be −2.
- `cosines/three-spaces`. Reorient the reference angle to C and name AB as the opposite side. Compare AB² with AC² + BC² before introducing the two products. In the sphere example the sides are central angles. On the disk use intrinsic lengths at curvature −1. Treat cosh as a preview. The folded small-triangle statement concerns approximation at a given precision.
- `cosines/without-cosine`. Separate Euclid II.12–13 from the later three-square argument. Check modern corroboration alongside F-153 before retaining the Gregory attribution and date.
- `cosines/two-roads`. Reconnect 5 km, 8 km and the included 60°. Evaluate 89 − 40 = 49 **square kilometres** and take the positive root, 7 km. Compare with the right-angle reference √89 km and the triangle bounds 3 < 7 < 13.

## Proof audit

| Address and step | Reason to retain or supply |
|---|---|
| `cosines/acute` · `squares` | I.46 gives exterior squares. Drop perpendiculars by I.12 and extend them. All three feet are interior because a foot beyond either endpoint gives an obtuse angle there and a foot at an endpoint a right angle. Each cut is parallel to the corresponding square edges since both are perpendicular to the same line. |
| `first-pair` | For ABD use BD and the parallel LP through A. For FBC use BF and the parallel NR through C. I.41 halves BLPD and BNRF. BA = BF, BD = BC and both included angles are ABC plus a right angle. I.4 and doubling give equal areas. |
| `other-pairs` | At C compare ACE and BCK. CA = CK, CE = CB, included angles are ACB plus a right angle. I.41 uses CE with LP and CK with MQ. At A compare CAG and BAH. AC = AH, AG = AB, included angles are BAC plus a right angle. Use AG with NR and AH with MQ. Apply I.4 and double each pair. |
| `what-is-left` | The B and C rectangles fill the square on BC. Add the equal areas in the two other squares and remove the two A rectangles by Common Notions 2 and 3. “Equal” here means equal area. The square on BC need not be the largest. |
| `cosines/with-numbers` · `place` | A is the origin and B = (AB, 0). For the ordinary angle α, x(C) = AC cos α and **the magnitude** of y(C) is AC sin α. Below the axis y(C) is negative. Alternatively reflect the whole configuration above the axis first, stating what reflection preserves. |
| `distance` | The distance formula gives BC² = (x(C) − AB)² + y(C)². Substitute the projection and squared magnitude. If S = B the horizontal difference is zero. Use vertical distance directly without claiming a nondegenerate triangle CSB. |
| `open-squares` | Multiply the horizontal difference by itself to expose both cross terms. Group AC²(cos² α + sin² α) and apply the unit-circle identity. The surviving term −2 AB × AC × cos α works on both sides of the axis. |

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| CO1 · High | `place` gives a positive ordinate even below the axis. The YAML tests its square. | State the sign case explicitly and test the signed value before squaring. Reflect C across AB and recover equal distances. |
| CO2 · High | `distance` invokes a right triangle at S = B. The acute diagram also assumes all feet internal. | Treat the zero horizontal difference separately. Test A acute with B obtuse, and S at A and B. State the two proof domains on direct arrival. |
| CO3 · High | `other-pairs` skips the other congruences and the corresponding halves. | Supply the two matches above. Ask which parallel contains the third vertex of CAG and why that gives half of NAGR. |
| CO4 · Medium | `statement` leaves the acute and obtuse projection lengths disconnected. `acute` describes a limit the track never approaches. | Link AN and AM to the signed correction. Illustrate 90° with the hinge or axes. Label the limiting claim separately from the drag instruction. |
| CO5 · Medium | `three-sides` introduces inverse notation without a worked distinction from reciprocal. | Show the rearrangement, angle range and degree setting. Check 120° by evaluating cosine again. |
| CO6 · Low | `first-pair` ends about 93 px below the initial mobile viewport. | Keep the two bases and parallel names next to the figure. Check access to I.41 and the final quarter-turn at enlarged text size. |

## Reproduce and retrieve

With AB = 5, C = (2, −1) gives BAC ≈ 26.565°, AC = √5 and AC sin α = +1 while y(C) = −1. BC² is still 10. Chrome also allowed a keyboard move to (2, −0.15). At C = (5, 2), S = B, CSB is undefined and BC = 2. At (6, 2) the foot lies beyond B. At (−2, 3) the correction adds 20 and BC² = 58.

The acute scene at rest gives rectangle pairs of 10, 15 and 4.24. Thus 14.24 + 19.24 − 8.48 = 25. Its angle at A is about 73.30° at both track ends and 76.00° in the middle. In the obtuse scene AC = 3 and AM = 1.4 give 4.2 per rectangle. The initial right-triangle examples give AB² = 13.84 in the plane, AB ≈ 71.25° for spherical legs 60° and 50°, and AB ≈ 2.094 on the disk.

II.12 opens the obtuse case first, II.13 the acute proof and “Carnot” the statement. Preserve those distinctions. Check F-81, F-85, F-153–154 and V-112–113 when updating the derivations.

## Independent task

«Due sentieri lunghi 4 e 6 km formano prima un angolo di 60°, poi in un altro disegno uno di 120°. In quale disegno gli estremi sono più lontani? Come lo sai prima di fare le radici?»

Expect the same reference 52 km² and corrections of opposite sign. The squared distances are 28 and 76 km². Neutral prompt — «Da quale parte del punto di partenza cade la proiezione?»
