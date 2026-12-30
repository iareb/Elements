# Trigonometry · Why the ordinate is a ratio

[Review index](README.md) · [Italian lesson](../../../content/lessons/right-triangle/it.md) · [Scenes and questions](../../../content/lessons/right-triangle/lesson.yaml) · Baseline `b62a3f0` · Levels 2–4 · 9 sections, 3 proof steps, 6 questions.

**Goal.** Given a reference angle, identify the two relevant sides and explain why dividing by the hypotenuse recovers a unit-circle coordinate. Keep the two separate actions of resizing the triangle and changing the angle.

## Meaning and questions

- `right-triangle/situation`. Mark the horizontal through the observer’s eyes, a vertical tower and level ground. The known horizontal distance fixes scale. An angle alone leaves infinitely many sizes. Keep the comparison with the two shadows in VI.4.
- `right-triangle/enlarge`. Predict before revealing the ratios. Vary k with B fixed. The same positive factor multiplies BC and AB, so DE/AD = kBC/(kAB) = BC/AB. Test k = 0.5 and 1 as well as enlargement. Now move B with AC fixed, changing the angle. Identify the common angle and two right angles before invoking I.32 and VI.4.
- `right-triangle/statement`. Choose A first. The hypotenuse AB also touches A, so name AC the **adjacent leg**. In the 3, 4, 5 example opposite 3, sine is 3/5, cosine 4/5 and tangent 3/4. Move the reference to B. The legs swap roles and the hypotenuse stays fixed. The live example has different lengths.
- `right-triangle/why-ratios`. Read 0.5 as a rise per unit of sloping length. The 6 m ramp rises 3 m. Contrast 6 m of horizontal run. Use the ratio omitting the unwanted side. From BC alone **and** α, recover AB = BC/sin α and AC = BC/tan α. Give a concrete inverse example such as a ratio of 1 between the legs implying 45°. Restrict uniqueness to acute angles.
- `right-triangle/tangent`. For X on the vertical through E with X ≠ E, OX² = OE² + EX² > 1 by I.47. Thus the line touches the circle only at E. In OET, ET/OE = tan α and OE = 1. At ET = 1, I.5 and I.32 give 45°. For any proposed positive bound take T even higher on the line. The slider itself stops at ET = 3. At 90° the lines are parallel and the denominator vanishes. Keep the broader tangent criterion for M13.4.
- `right-triangle/other-spaces`. Predict the spherical trend at fixed 45°. Compare the same two endpoints in each scene. The plane ratio is √2/2 ≈ 0.71. The raw ratio falls on the spherical track and rises on the disk track. State the absence of arbitrary rescaling, allowing congruent copies. In the fold identify sphere lengths as central angles and the disk as curvature −1. Treat sinh as an optional preview, with the small-triangle comparison labelled approximate.
- `right-triangle/shadows`. Draw a unit vertical stick and mark the Sun’s elevation above the horizon. For that angle tangent is stick height divided by horizontal shadow length. A table of shadow lengths for a unit stick would give the reciprocal. For the complementary angle it gives the tangent directly. The Fincke fold and historical account share the single-source reservation F-152. Resolve P5 or retain only the geometric activity.
- `right-triangle/bell-tower`. Identify the horizontal 20 m and the vertical rise before choosing tangent. With the supplied approximation 20 × 0.84 + 1.6 = 18.4 m. Using the full value gives about 18.382 m. Ask for the nearest tenth and state degree mode.

## Proof audit · `right-triangle/same-numbers`

| Step | Reason to retain or supply |
|---|---|
| `small-one` | Translate the reference vertex A to O and put the adjacent ray along the positive x-axis. In the first quadrant both coordinates are positive. P is on ray OB with OP = 1. Thus y(P) = HP = HP/OP and x(P) = OH = OH/OP. |
| `same-angles` | Match O ↔ O, C ↔ H and B ↔ P. The common angle and the two perpendiculars give the third pair by I.32. For OB < 1 extend the ray to P. At OB = 1 the two triangles coincide. |
| `same-ratios` | VI.4 supplies a common factor OB/OP. Cancel it in BC/OB and OC/OB. Dividing those ratios gives BC/OC = sin α/cos α because cos α > 0 here. Return to the original lettering AB ↔ OB. In the fold distinguish signed coordinates for general turns from positive lengths in this proof. |

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| RT1 · High | The tangent lookup describes how many heights fit in the distance. That reads as the reciprocal. The shadow account reinforces it. | Say “Quanto sali per ogni metro in orizzontale”. For rise 2 and run 5, expect 0.4, not 2.5. Exclude cos α = 0 in the quotient entry. |
| RT2 · Medium | `statement` uses “lato vicino”. Both AB and AC touch A. The live tangent reads 0.6 while the separate exercise expects sine 0.6. | Name the adjacent leg, distinguish the example from current measurements and ask which segment is the denominator. Try the other acute angle. |
| RT3 · Medium | `same-numbers` changes the hypotenuse label and only shows OB > 1. | Give the correspondence and an example of reduction. Keep signed coordinates separate from unsigned lengths before polar conversion. |
| RT4 · Medium | `tangent` offers a finite track for an unbounded quantity. The tower uses equality for a rounded value. | Explain the arbitrary T argument. Mark tan 40° ≈ 0.84 and specify final precision. Test exact and approximate routes. |
| RT5 · High | `other-spaces` rules out similar figures altogether and presents 0.71 as exact. | Refer to the absence of noncongruent scaled copies in the intended triangle models. Compare exact and displayed values. Update V-110 as well. |
| RT6 · High | `shadows` labels a reserved single-source account documented. | Check F-152 and the tangent fold together. Keep only supported attributions and preserve the source audit. |

## Reproduce and retrieve

With B = (3, 2.25) the grow scene gives BC/AB = 2.25/3.75 = 0.6. In the proof set B = (2, 1.5). OB = 2.5, HP = 0.6 and OH = 0.8. The angle agrees in both scenes. At the two ends of the 45° tracks the evaluator gave 0.7071 at both ends in the plane, approximately 0.7052 → 0.5269 on the sphere and 0.7169 → 0.8996 in the disk. These figures check examples only.

“Seno” and “coseno” reach the circle before the triangle. “Tangente” reaches the triangle before the tangent line and “pendenza” opens the latter. Keep these connected through F-130, F-148 and F-151. Check F-155, V-110–111 and V-116 for the comparison and applications. See [D08](implementation.md#d08-first-katex-comparison) for the notation trial.

## Independent task

«Il punto B ha coordinate (12, 5). Sul raggio OB segna P a distanza 1 da O. Quali coordinate ha P? Se raddoppi le coordinate di B, cosa cambia?»

Expect OB = 13, P = (12/13, 5/13) and unchanged P after doubling. The tangent is 5/12. Neutral prompt — «Quale lunghezza hai scelto come unità?»
