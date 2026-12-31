# D10 · Where is the angle in the disk?

[The hyperbolic plane](hyperbolic-plane.md) · [Parallels](hyperbolic-parallels.md) · [Euclid](euclid-in-the-hyperbolic-plane.md) · [D09 and the entry route](entering-curved-spaces.md)

**Pilot implemented for HP2–3, PA2 and EH2–3.** `hyperbolic-plane/rim-angle` follows the route prediction with a fixed construction and an interior crossing. The chart comparison uses the same scene in Poincaré and Klein. `euclid-in-the-hyperbolic-plane/i29` and `fifth-test` link explicitly to each other. The fixed detail names its boundary points in the text, and the live disk views use the existing hollow ideal-end marks. The independent tasks below still govern adoption.

## First encounter

After the route prediction at `hyperbolic-plane/shortest`, extend the line on request. Leave the actual route thick, the extension thin and the rim distinguishable in monochrome.

| View | Proposed Italian prompt | Action and explanation |
| --- | --- | --- |
| Diameter | «Prolunga la strada fino al bordo del disegno. Dove appoggeresti la squadra?» | Mark O and an open endpoint I. Show the tangent to the rim and radius OI. A radius is perpendicular to the tangent there. The diameter follows that radius. |
| Curved line | «Ora la strada è curva. Quali due direzioni devi confrontare in I?» | Enlarge I. Draw the tangent of the supporting circle and the tangent of the rim, each with a matching line sample. Predict the angle before revealing the square. |
| Interior | «Puoi arrivare in I? E nel punto Q dove si incrociano queste due strade?» | Keep I open, Q filled. Follow each tangent from Q. Switch from a perpendicular crossing to a 35° crossing. Ask which angle changed. |
| Same construction in Klein | «Quale carta conserva gli angoli in ogni posizione?» | Start with two diameters. Both drawings agree. Move to the off-centre example below. Keep the intrinsic reading and name the chart. |

### Why the rim angle is right

> Nel disco di Poincaré c’è una regola per disegnare una retta. Se passa per il centro, segui un diametro. Negli altri casi scegli un arco di circonferenza che incontri il bordo ad angolo retto. Come controlli di aver scelto l’arco giusto?
>
> Guarda il punto I sulla carta. Traccia il raggio del disco e il raggio della circonferenza che contiene l’arco. Qui i due raggi sono perpendicolari. Per ottenere le due tangenti, gira entrambi di un quarto di giro nello stesso verso. L’angolo tra loro resta retto.
>
> Questo angolo è sul disegno. Camminando lungo la strada ti avvicini al bordo quanto vuoi, senza arrivare in I.

Use the disk rule from F-100 as a stated property of the model. Establish perpendicular radii independently for this example. Offer an optional construction with enough room for C.

1. Choose I on the unit rim centred at O. Draw the tangent at I and place C on that tangent one radius away from I. By construction OI and CI are perpendicular.
2. Draw the circle with centre C through I and keep its arc inside the disk. Its tangent at I is perpendicular to CI, hence parallel to OI. Reflection in OC fixes the two centres, so the second meeting also has perpendicular tangents.
3. Test O = (0, 0), I = (1, 0), C = (1, 1). The second meeting is (0, 1). The inner arc goes through (1 − 1/√2, 1 − 1/√2). Compare a different circle crossing the rim obliquely to show why an arbitrary arc cannot represent a line.

This checks the drawing rule for an example. A general derivation of shortest paths from the metric is outside the pilot. Verify the elementary tangent and reflection warrants in the register before publication. Keep the fixed construction separate from the moving route.

### Why the interior angle is right

At `hyperbolic-plane/true-angles` reveal P′ and the foot Q.

> Ribalta P rispetto alla retta AB. Il suo riflesso è P′. La retta dello specchio passa per il punto medio Q di PP′. Il ribaltamento lascia ferma la direzione lungo lo specchio e scambia le direzioni verso P e verso P′. I due angoli adiacenti sono uguali e insieme fanno 180°. Quanto misura ciascuno?

In the Poincaré disk the tangents show the intrinsic angle (F-51). A chord between distant points need not follow either tangent. In Klein the drawn directions can give a different value. For the default `corner` scene, project each engine point (x, y, t) to (x/t, y/t). The calculated Euclidean angle between QP and QB in Klein is about 61.925°. The intrinsic angle is 90°. This is a calculation from the model, independent of screen pixels.

## Return to the fifth postulate

At `hyperbolic-parallels/angle` identify both limiting directions and ask which ray gives θ. Reuse the same reference directions in `euclid-in-the-hyperbolic-plane/i29`. Let I denote the ideal end towards B from A and J the opposite end.

| Selection | Rays | Expected reasoning at the default |
| --- | --- | --- |
| «Confronta gli alterni» | PQ and PI at P, QP and QJ at Q | θ ≈ 32.16° differs from 90°. The two lines are disjoint, so the alternate-angle conclusion of I.29 fails. I.27 starts from equality. |
| «Controlla il quinto» | Keep the rays at P. At Q change only QJ to QI. | θ + 90° ≈ 122.16° < 180°. These are the interior angles on the same side. There is no finite meeting. |
| «Confronta con la sfera» | Recall the two meridians at the equator. | 90° + 90° = 180°. The premise used in the previous view is absent. |

Keep both lower right angles available as labelled alternatives. A silent swap is hard to notice because both values read 90°. On back, jump and reset restore the origin, the selected rays, their labels and the explanation together.

## Smallest implementation and acceptance

- Prototype the diameter and fixed circle detail, one intrinsic perpendicular and the two selections in I.29. Reuse existing scene alternatives where possible. Keep mathematical objects in the engine, mapped tangents and the inset in the renderer, author choices in content and shared interface strings in the catalogue. Never use an ideal endpoint in a finite-distance measurement.
- Select directions along AB independently of where Q falls. Using QA can reverse the selected side and using QB can leave a zero ray. Use directions towards the ideal ends or equivalent finite probes, with the same rule for both feet in `upright`. A = B or P on AB invalidates this construction. Q = A or Q = B alone is valid.
- Reproduce the coordinates in the three sheets, then reflect and swap A and B. Recompute the named ends after a swap. Check actual marked rays as well as numbers. Compare Poincaré with Klein at the centre and off centre.
- Provide keyboard selection, distinct stroke patterns, explicit angle names and a text equivalent without colour or animation. Check narrow layout, enlarged text, focus order and direct entry. Label the rim angle as a property of the map even without tooltips.
- With the lesson closed, use the 35° and 40° tasks in the sheets. Record separately whether the learner locates the vertex, chooses the tangents, distinguishes an ideal point and switches the lower ray for V. Compare with the current explanation. Extend the pilot only if learners can explain both distinctions unaided without losing the route comparison.
