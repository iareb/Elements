# D11 · What stays fixed when the sphere grows?

[Curvature review](curvature.md) · [Development handoff](implementation.md) · [The earlier octant](../../../content/lessons/spherical-triangles/it.md)

**Proposal for CU1–4 and CU7.** Build on D07's reference question and D09's local angle. A learner should be able to explain why an octant keeps its angles while an equilateral triangle of fixed side length changes its angles. Pilot this as an optional worked comparison in `curvature/growing`, also reachable from `curvature/definition`. Retain the current slider, defaults and direct addresses.

## Two experiments

**1. Keep the angles.** Recall the north pole and two equatorial points 90° apart in longitude. Ask «Raddoppia il raggio della sfera. I tre angoli cambiano? E quanta superficie ricopre l’ottante?» Keep the three square marks and one highlighted region. Let the reader distinguish a fraction from a physical area before revealing the table.

| Radius | Fraction of surface | Area of octant | Excess | Excess in radians / area |
| --- | --- | --- | --- | --- |
| 1 m | 1/8 | π/2 m² | 90° = π/2 rad | 1 m⁻² |
| 2 m | 1/8 | 2π m² | 90° = π/2 rad | 1/4 m⁻² |

Use the sphere area 4πr² as an explicitly sourced input and divide it into eight congruent regions by symmetry. This gives the area independently of the triangle angle formula. The equator and meridians still meet at right angles and the pole angle is a quarter turn. The excess is 270° − 180°. Each side is now twice as long. This checks one family of examples. Use the existing Girard link for the general relation.

**2. Keep the lengths.** Switch back to the existing triangle. Ask «Ora ciascun lato deve restare lungo un metro. Puoi usare gli stessi tre punti sulla sfera più grande?» Reveal the three equal length marks. The angles change. Label the following numbers as rounded model calculations.

| Radius | Each side | Area | Signed difference | Degrees per m² | K in m⁻² |
| --- | --- | --- | --- | --- | --- |
| 1 m | 1 m | 0.495595 m² | +28.3955° | +57.2958 | 1 |
| 2 m | 1 m | 0.447012 m² | +6.4030° | +14.3239 | 1/4 |
| 10 m | 1 m | 0.433555 m² | +0.2484° | +0.5730 | 1/100 |

At each common radius the quotient agrees in the two experiments. The fixed-side area itself does not quadruple. In both views say which measurement is held fixed and which is the learner's prediction. On a narrow screen present one radius at a time with the earlier value in a short comparison sentence.

## Meaning before symbols

- **Sign.** «Parti dalla somma degli angoli e togli 180°. Se ne restano 12°, scrivi +12°. Se ne mancano 12°, scrivi −12°.» Recall the positive defect used in the disk and explicitly reverse its sign.
- **Area.** «Un metro misura una lunghezza. Quanti quadrati di lato un metro servono per misurare la superficie?» Use a unit square on the unrolled sheet as a unit illustration. Avoid implying that spherical regions tile with flat squares.
- **Radians.** «Su una circonferenza segna un arco lungo quanto il raggio. L’angolo al centro misura un radiante. Mezzo giro misura π radianti.» Link the circle demonstration before using the conversion. Write K = (α + β + γ − π) / A with angles in radians. When starting from a signed difference in degrees, multiply by π/180 before dividing by area.
- **Scale.** «Se descrivo la stessa sfera in centimetri, ho cambiato la sfera?» A radius of 2 m is 200 cm. Curvature 1/4 m⁻² is 1/40000 cm⁻². A different unit changes the number used to describe the same quantity.

## Implementation and checks

1. Start with an authored comparison at radii 1 and 2, using the existing octant and the existing fixed-side scene. Keep a single control for the current radius. No extra permanent panel or automatic motion. Add the general slider to the octant only if the comparison is understood and readers want further positions.
2. Keep mathematical quantities in the engine. Inspect `src/engine/space/curved.ts` (area from angular excess or defect), `src/engine/lesson/scene.ts` (radius scaling and `bending`) and `src/reader/LessonReader.tsx` (division and rounding). Keep the existing area method for the moving example. Use the explicitly given sphere area and symmetry for the independent example. Verify the source for 4πr² before publication.
3. Display precision appropriate to the values. Example «Area ≈ 0,495595 m² · Eccesso ≈ 28,3955° · Rapporto ≈ 57,30°/m²». Let a learner reveal extra digits and explain that the calculation uses unrounded values. Distinguish an exact plane zero from a nonzero value smaller than the display threshold. If an operand cannot be resolved, omit the division and explain why. Suspend the comparison for zero area, an undefined direction or non-finite data. Recover after a valid move.
4. Keep metre labels confined to this explicitly scaled example. The other model scenes use generic length units unless a scale is supplied. Provide the complete spoken units and signs, with labels in the language catalogue. Test keyboard, high zoom, no colour, reduced motion, small widths and direct entry. In the sky comparison repeat all three fixed side lengths in every view.
5. Apply CU3's tiny-triangle regression, the four radii 1, 2, 3 and 10, and the plane and negative sign cases. Verify the area and excess separately against the octant table. A check of their ratio alone could miss a common factor error.

## Trial and decision

With the lesson closed, ask for a prediction first on a sphere three times as large with the same octant, then on one with a triangle of unchanged side lengths. Expect the same excess and nine times the octant area, a smaller excess for the fixed sides and one ninth the curvature in both experiments. Ask which area was known by symmetry. Use the [independent task](curvature.md#independent-task) on a fresh pair of radii. Record the sign, the squared unit, the held quantity and any prompts separately. Compare against the current single experiment. Keep the proposal open until observed.
