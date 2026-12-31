# Entering curved spaces · The fifth postulate and local angles

[Review index](README.md) · [Development handoff](implementation.md) · [The fifth in Italian](../../../content/lessons/fifth-postulate/it.md)

**Pilot route.** The fifth-postulate opening is linked from `foundations/postulate-5` and `great-circles/situation`. It offers a return link to the globe. M10.5-C still needs the transfer trial and the second comparison after the disk. The full fifth-postulate lesson has its own pending review.

## Suggested route

1. Reopen `foundations/postulate-5`. Put two right angles on the same side of the transversal. Ask «La somma è minore di due retti? Che cosa ci permette di concludere il quinto in questo caso?» At equality the premise fails. If the reader expects parallel lines, link to I.27–28 and recall the other assumptions in that proof. In `foundations/parallels` distinguish Playfair's question about exactly one parallel through an external point.
2. Offer `fifth-postulate/situation` as a short detour with a visible return to `great-circles/situation`. Keep the square tool and ask «Hai costruito tre angoli retti. Che cosa garantisce che anche il quarto sia retto?» Let a prediction stand. Keep the existing next action available for readers who want the whole lesson.
3. At `great-circles/statement` introduce local directions. Before the first lune in `spherical-triangles/try-it`, try D09 below. At `euclid-on-the-sphere/what-falls` use the equal exterior and remote interior angles to locate the failed inference. Revisit the question about parallels. A meeting of two meridians at a pole when the base angles sum to 180° leaves Euclid's strict conditional untested. The sphere changes other assumptions too, including uniqueness through antipodes.
4. After the disk and its parallels, revisit `fifth-postulate/rectangle`. Ask for a prediction in each model before comparing the fourth angles. Keep the vertices and the three given marks identifiable. Require a check that a simple quadrilateral actually closes. A triangle with three right angles is a separate example.
5. Keep `equivalent`, `three-points`, `inside-an-angle` and `legendre` with the full lesson. The supporting examples draw on trigonometry and ideal points. The five steps in `proof` use the angle-sum assumption, neutral results and the stated assumptions about repeated halving and crossing. The disk illustrates the contrast in the fold. End at `courtyard` by separating finite measurement from proof.

Moving the entire lesson earlier would require previews of ideal points and later results at the first encounter. Leaving every question until the end would lose a reason to compare the models. Test the short detour first. Use existing addresses, keep direct links and Consulta immediate, and give the reader a way back without stored completion or a new prerequisite gate.

## D09 Local angles

**Implemented as a pilot.** `great-circles/local-directions` presents the globe and a separate face-on paper view. `euclid-on-the-sphere/try-it` shares the same movable meridians between its globe and pole views and compares 65° and 90° positions. The equatorial marks and explanations identify the local directions. Adoption and the disk extension await their respective trials.

**Question.** Can a learner explain a right angle after the globe has turned and predict a second angle that need not be right?

### Proposed Italian sequence

1. «Sei sull’equatore e guardi verso est. Per partire verso il polo nord devi girarti. In quale punto misuri la svolta?» Mark M. Show one footprint and two short arrows starting at M.
2. «Immagina di appoggiare una piccola carta piatta sulla sfera proprio in M. Segna sulla carta le direzioni in cui partono le due strade. Queste direzioni si chiamano tangenti. L’angolo tra le strade si misura fra le due direzioni in quel punto.» Show the tangent plane touching at M and an inset viewed straight on. Distinguish the directions from chords joining distant points.
3. «Immagina uno specchio nel piano del meridiano, passante per il centro della sfera. La direzione nord resta ferma. Est e ovest si scambiano. I due angoli ai lati della direzione nord sono quindi uguali. Insieme formano un angolo piatto, 180°. Quanto misura ciascuno?» Reveal two equal arcs, then 90° and a square. The east and west rays are opposite tangents to the equator. Reflection preserves angles.
4. «Ruota il globo. È cambiata la svolta che devi fare?» Keep the inset aligned with local east and north. Offer the same explanation with motion disabled. Turning the camera changes projected rays. The local angle remains 90°.
5. «Segui due meridiani fino al polo. Anche lì si incontrano ad angolo retto?» Start with a 65° longitude gap. At the pole the two directions lie in a plane parallel to the equatorial plane. Viewed along the axis, each points along the corresponding equatorial radius, so the opening is 65°. Move to 90° and back. Only the two equatorial angles stay right throughout this drag.

### Implementation proposal

- Compare two existing surface rays with the same origin. Use the intrinsic angle from the sphere and tangent directions in its local frame (`src/engine/space/curved.ts`). For a direction towards B from a unit vector M, remove the component of B along M and normalise the remainder. Show no direction for coincident or antipodal endpoints without an independently specified path.
- Keep the globe as context. Inspect `src/render/chart.ts` and `src/render/draw.ts` before reusing a corner aligned with projected rays. Put the square in the face-on inset. Link both views with M, arrowheads, text and matching marks. Use colour only as reinforcement. Keep the angle at Earth's centre for distance in a separate view.
- Start with one authored state at M, one at the pole and a camera change. Provide keyboard choices and a text equivalent for each. Keep state addressable, including direct entry, reverse navigation and reset. Add no automatic camera motion. Suspend invalid comparisons with an explicit reason and restore them on recovery.
- In the disk review distinguish a geodesic meeting the model boundary orthogonally from two geodesics crossing inside. Compare tangents at the drawn contact. The boundary lies outside the hyperbolic plane. Include a diameter and a curved arc. Check the relevant model sources before publishing this extension.

### Acceptance and learner trial

At longitudes −25° and 40° expect 90°, 90°, 65°, sum 245°, excess 65° and fraction 65/720. At a 90° gap expect an octant. Rotate off centre and back, compare both layouts, hide colour and check text alone. Try an unrelated 40° gap with the lesson closed. Ask «Quali direzioni hai confrontato? Come sai che gli angoli sono uguali?» Record separately identification of the vertex, the symmetry argument and transfer to the pole. A correct number alone leaves the explanation open.

Before publication trace the angle definition, reflection argument and model assumptions against the references in the three sheets. Record any new source in the register. Compare the detour and current route with learners, asking at the end whether the sphere alone settles the independence question and why. Keep this proposal open until observed.
