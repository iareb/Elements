# Spherical geometry · Great circles

[Review index](README.md) · [Italian lesson](../../../content/lessons/great-circles/it.md) · [Scenes and questions](../../../content/lessons/great-circles/lesson.yaml) · Baseline `3c9e115` · Levels 1–4 · 10 sections, 6 questions.

**Goal.** Choose a route on the surface and justify when its endpoints determine it. Keep the two views of the same journey and the string prediction.

## Meaning and questions

- `great-circles/situation` identifies the surface and asks the reader to choose east or north from Rome. Say which way the plane starts relative to due east. A northern detour on paper needs a distance test.
- `great-circles/try-it` lets the string slide. Keep it against the surface, free of extra wraps. Check the predicted northern reach (about 61° N). Tension suggests a candidate. The shortest-path theorem needs its own warrant.
- `great-circles/two-maps` compares the same endpoints. Split the question into tracing the shorter ink line and predicting the shorter trip. Reveal lengths only after the prediction.
- `great-circles/statement` identifies the centre plane. In the fold separate the complete line, the minor arc and continuing past the destination. Introduce [local direction](entering-curved-spaces.md) here. A small piece minimises distance even when the full trip does not.
- `great-circles/parallels` lets the reader move the latitude. Ask for the equality case before moving away from zero. Keep the equator in both families.
- `great-circles/degrees` converts central angle to distance. Label the vertex at Earth's centre. The estimate 88.6 × 111 = 9834.6 km fits 9850 ± 60. Explain the two roundings before feedback.
- `great-circles/opposite` lets B choose a route between antipodes A and P. Predict the total before dragging. The central angles AB and BP supplement each other because OA and OP are opposite rays. At either endpoint the length sum survives while B stops selecting a plane.
- `great-circles/lines` asks how many meetings there are. Turn the globe to reveal the second. Two distinct centre planes share a diameter. Its ends account for both intersections. Repeat with coincident lines.
- `great-circles/not-a-ball` returns to the model. The two rounded radii differ by 21 km. On a 15 cm radius globe the difference is about 0.49 mm (15 × 21/6371 cm). Keep radius explicit.
- `great-circles/navigation` follows a ray from the centre to a tangent plane. Retain the perspective link. A centre plane cuts the chart plane in a line whenever a visible arc exists. Test the horizon before generalising.

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| GC1 · High | The map question has two defensible answers. | Name the surface in both prompt and feedback. On the rectangular chart d is straight. On the globe s wins. Carry the route marks across both maps. |
| GC2 · High | The exclusion of parallels and strict length comparison fail on the equator. | Compare the shorter parallel route and minor arc for distinct endpoints away from the poles. Include equality at zero latitude and exclude a monotone claim about the gap. Suspend direction at coincident endpoints. |
| GC3 · High | Equal totals alone do not check a semicircle or uniqueness. | Check AB + BP against π. Distinguish zero distance, unique minor arc and infinitely many minimising semicircles. At B = P keep π + 0 and hide the selected line. For equatorial A, B, C at 0°, 60°, 120° explain coincident lines and suppress undefined readings. |
| GC4 · Medium | A straight track on the central chart can suggest a global distance map. | State the open hemisphere limit. Horizon rays run parallel to the chart plane. Ask whether a ruler on this chart measures travelled kilometres. |
| GC5 · Medium | A taut string and the central angle can be carried into the next lesson as a proof and a surface angle. | Cite the route result, label the demonstration and distinguish the centre from the traveller's feet. Require a direction prediction after rotating the globe. |

## Reproduce and retrieve

At mean radius 6371 km, s ≈ 1.54662244 rad (9854 km), d ≈ 1.73267714 rad (11039 km). For longitude difference 100°, the evaluated parallel and great-circle lengths in radians are 1.74533 each at latitude 0°, 1.00108 and 0.90983 at 55°, 0.30307 and 0.26684 at 80°, 0.03046 and 0.02674 at 89°. At opposite equatorial endpoints both routes have length π on the unit sphere.

Trace F37, F88–91 and V05, V08, V40–42, V74 before publication. Keep direct access to `statement` for “cerchio massimo”, “geodetica” and “retta sulla sfera”. Test “antipodi” and “meridiano” as additional entries. Cross-link the projection entry at `perspective/glass`.

## Independent task

«Parti dall’equatore a 0°. Per raggiungere un punto a 100° est puoi percorrere 100° oppure 260°. Quale tratto scegli? Che cosa cambia se la meta è a 180°? E se coincide con la partenza?»

Expect the minor arc, then any semicircle through the two antipodes, then zero travel. Ask «Che cosa determinano i due punti?» if the reader names only an eastward route.
