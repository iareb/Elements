# D12 · One direction, two senses of travel

[Perspective](perspective.md) · [Points at infinity](points-at-infinity.md) · [Disk angles](disk-angles.md) · [Development handoff](implementation.md)

**Proposal for PE1, PI1–5.** Extend the existing `points-at-infinity/two-infinities` comparison. Prepare it with one exception on the tiled floor and the rotating line. Keep direct access to either definition. The learner should be able to predict what reversing travel changes and justify the count without relying on the shape of the diagram.

## 1. Which mark can the painter draw?

At `perspective/horizon` use the existing floor, upright glass and O = (0, −3, 2). Offer three labelled choices with the same eye. Mark the matching family of ground lines, then the parallel through O. Ask before showing its trace.

| Ground direction | Italian question | What appears on the glass |
| --- | --- | --- |
| Forward (0, 1, 0) | «Segui una fila che si allontana. Dove incontra il vetro la parallela tracciata da O?» | V = (0, 0, 2) |
| Diagonal (1, 1, 0) | «Cambia direzione. Cambia anche l’altezza del punto di fuga?» | U = (3, 0, 2) |
| Transverse (1, 0, 0) | «Se allarghi il vetro, prima o poi lo sguardo lo attraversa?» | No finite meeting. The line through O stays at y = −3, parallel to the glass at y = 0. |

Proposed feedback “Le righe di traverso restano parallele nel disegno. La retta che parte dall’occhio nella loro direzione corre parallela al vetro. Anche un vetro largo quanto vuoi non la incontra.”

Use the extended straight line through the eye for the construction. When describing actual sight choose the forward ray. For a direction (a, b, 0) with b ≠ 0, intersection with y = 0 gives (3a/b, 0, 2). Reversing both components leaves the quotient unchanged. At (2, 1, 0) the point exists at x = 6, outside the displayed pane of half-width 3.5. This is a different case from b = 0. Keep the formula in the development checks. For the learner turn the scene sideways and compare the lines.

Return at `points-at-infinity/line` with “Anche le righe trasversali hanno una direzione. Il suo punto ideale sul terreno corrisponde al punto all’infinito dell’orizzonte sul vetro.” The **completed** horizon contains that point. A finite vanishing point on the glass and an ideal point on the ground are two representations in different planes.

## 2. Follow the moving crossing

In `points-at-infinity/turning` give keyboard and touch access to three exact positions as well as free movement.

| Input before normalising C to its circle | Geometry | Italian status |
| --- | --- | --- |
| (1, 0.59) | X = (160, −1) | «Le rette si incontrano a destra.» |
| (1, 0.60) | No finite meeting | «Le rette sono parallele sul foglio.» |
| (1, 0.61) | X = (−160, −1) | «Le rette si incontrano a sinistra.» |

For a finite X outside the frame, attach a continuation arrow to the clipped line with the additional label “X è fuori dall’inquadratura”. At exact parallelism remove the finite arrow, then offer “Mostra la direzione comune”. Never put X at an arbitrary large coordinate. C = (−1, 0.60) is the same parallel with the other handle position. A full turn of C repeats the same set of lines twice.

The crossing moving out of view motivates the construction. Its reappearance alone does not establish how many points to add. The next view supplies the reason.

## 3. Reverse the direction of travel

At `points-at-infinity/two-infinities` reuse the ball and Klein scenes in two views. Do not morph the sphere into a disk. Each view has its own marked objects and interpretation. Use the same Italian action “Inverti il verso” and ask «Stai andando verso lo stesso punto di prima?» before revealing either answer.

**Projective view.** Show O at the centre, E and its opposite E′ on the equator and the full diameter through them. A direction arrow follows one ray, then the other. The full line stays highlighted. A bracket or repeated label groups the two sphere marks as one projective point. Explain “Hai cambiato verso. La retta che passa per O è la stessa. Nel piano proiettivo è questa retta a rappresentare un punto.” Rotate the globe to reveal the hidden mark or provide a face-on diameter detail. E′ must be the actual antipode. The existing E2 is just a helper for the equator.

**Hyperbolic view.** Start with a diameter of the Klein disk and the ordered line from A towards B. Mark both boundary ends with open circles labelled I and J. Reverse the arrow, keeping I and J fixed. Explain “Ora ti avvicini all’altro estremo. I e J sono due punti ideali distinti. Nessuno dei due appartiene al piano iperbolico.” Then choose an off-centre chord. Its two limits remain distinct even though the marks are no longer opposite on the rim. Offer the existing PI and PJ construction through an external P as a second check.

| What is being counted? | Projective completion of an affine line | Hyperbolic geodesic in Klein |
| --- | --- | --- |
| What defines the object? | One unoriented line through O represents the ideal point of this direction. | The chord approaches two different boundary points. |
| After reversing travel | Same ideal point | Other limiting endpoint |
| Status of the new marks | The ideal point belongs to the completed plane. | Neither endpoint belongs to the hyperbolic plane. |

Do not suggest that identifying every opposite pair on the Klein boundary constructs the first view. On the auxiliary sphere it is the entire diameter that represents a point. In Klein even the endpoints of a diameter remain different. Also distinguish the chosen affine line from the projective line at infinity, which contains many points.

## Implementation and verification

- Prototype the three floor directions, exact parallel and direction reversal with authored states. Reuse an existing scene switch or two adjacent sections if a shared control cannot restore the complete state on direct entry. Keep current addresses stable. Avoid automatic movement and new persisted progress.
- Use the engine for incidence, antipodes, the distinction between coincident and distinct planes and the identity of the two ends. Keep clipping and edge arrows in the renderer. Preserve the names I and J on reversal by changing the selected sense only. A change of underlying endpoints must recompute the construction. Keep interface labels in the language catalogue.
- Reject or explicitly explain E = A, A opposite E, coincident great circles and an equatorial trace. Restore a valid state after a move. Do not suppress a valid off-screen crossing. Use the same incidence tolerance as the existing intersection routine and exercise values on both sides.
- Test the original Klein inputs, a diameter A = (−0.5, 0), B = (0.5, 0), and A = (0, 0.25), B = (0.5, 0) in the existing Poincaré scene coordinates. The last two projected ends in Klein are approximately (0.99350, −0.11382) and (−0.58219, 0.81305). Reversing twice must restore both the drawing and explanation. Keep the collinear P guard.
- Verify direct entry, reverse navigation, focus, reduced motion, high zoom, no colour and narrow widths. Supply spoken statuses for the active end and whether it is part of the space. Announce case changes without narrating every pixel. Avoid relying on red and green or dotted lines alone, since the renderer also uses dots for occlusion.
- Source the distinction through F-161, F-165–166, V-121–122, F-53 and F-100. Check the [projection and completion argument](https://arxiv.org/pdf/1302.1630v25#page=123) before publishing the new wording. Recheck the local register for the horizontal exception.

## Trial and adoption

With the lesson closed, supply a new pair of parallel lines on a sheet and a sloping chord in Klein. Ask «Se percorri ciascuna retta nei due versi, quanti punti ideali devi indicare? Quali appartengono allo spazio che stai studiando?» Then ask whether extending the glass resolves a missing transverse vanishing point. Record endpoint count, reason, membership and clipping separately. Compare against the existing text and Klein-only view. A correct count without an explanation leaves the trial open.
