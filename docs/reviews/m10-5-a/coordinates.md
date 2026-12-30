# Goniometry · How does a pair locate a point?

[Review index](README.md) · [Italian lesson](../../../content/lessons/coordinates/it.md) · [Scenes and questions](../../../content/lessons/coordinates/lesson.yaml) · Baseline `e52e15e` · Levels 1–4 · 10 sections, 6 questions.

**Goal.** Place a point in a stated frame, reverse a displacement and explain why distance survives the reversal. Keep the contrast between a cell and a point. It gives the first fractional example a purpose.

## Meaning and questions

- `coordinates/situation`. Mark two different dots inside C5. Ask what information is missing. In the new frame the axes intersect at zero, perpendicular to each other, with the same unit of length. Choose right and up as positive.
- `coordinates/two-numbers`. Trace P down to H and across to K. Name x (ascissa) and y (ordinata) here. Read the initial pair, move halfway towards the next vertical line, then return to the axis and origin. Label “right then up” as the initial example. H or K can coincide with O.
- `coordinates/which-first`. Keep B (5, 2) against A (2, 5). C and D each have equal coordinates. Ask which points stay fixed when the numbers trade places.
- `coordinates/signs`. Keep the lower-left prediction and the folded mirror test. Change x only, then y only. Try x = 0, where reflection in the vertical axis fixes the point. Neither axis belongs to a quadrant.
- `coordinates/difference`. Write the horizontal move as arrival minus departure. Walk from −2 to 0 to 3, then reverse the walk. The answer 5 counts steps in either direction. Only the signed change reverses. Explain the subscripts as point labels.
- `coordinates/distance`. For H = (x₂, y₁), AH and HB are absolute differences. On perpendicular axes with a common scale I.47 gives the squared distance. Take its nonnegative root. For the question, changes 4 and 3 give 25 square units and 5 units. Swapping the points negates both changes and preserves the squares. On an axis-parallel line use the one remaining length directly. If A = B both terms vanish. Keep the folded comparison with the definition in `space/plane`. Introduce the cosine rule link as a generalisation to other angles.
- `coordinates/a-rule`. Trace the boundary and compare (3, 4), (4, 4) and (5, 1) by 25, 32 and 26. Add an interior case (0, 0). Both implications matter. Distance 5 gives squared distance 25. Conversely nonnegative distance with square 25 must be 5. This introduces a locus before M13.
- `coordinates/rectangles`. Draw both paths between O and (−3, 2). Through the point draw parallels to the axes. Opposite sides of the rectangle have equal lengths. When one change vanishes the paths coincide. Restrict the fifth-postulate claim to this Euclidean rectangular grid and metric. Other spaces can still use pairs.
- `coordinates/descartes`. Keep the distinction between variable segments and modern axes. F-129 cites the SEP alone. Check P5 coverage for Pappus and Descartes before retaining the historical label.
- `coordinates/ticket`. State that both tickets refer to one auditorium. Distinguish the convention “row first” from horizontal first on this grid. Return to the dot inside C5 to test precision as well as order.

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| XY1 · High | `two-numbers` and `distance` rely on a frame whose unit and perpendicularity are implicit. | Set both before reading. With one horizontal step worth 2 m and one vertical step 1 m, three and four steps give √52 m. Explain why 5 m fails. |
| XY2 · Medium | `place` snaps (4.5, 2) to (5, 2). The written example cannot be placed. | Allow half steps here or add a D01 midpoint position that survives snapping. Verify pointer and keyboard reach (4.5, 2) and (0, 0). Preserve the whole grid elsewhere. |
| XY3 · Medium | `difference` asks only about a positive move. `distance` always shows the nondegenerate introduction. | Contrast signed and unsigned answers on reversal. Include aligned and coincident reasoning even if dragging stops at coincidence. |
| XY4 · Medium | `a-rule` calls the boundary “cerchio” and supplies twelve without a completeness argument. | Name the circumference separately from its interior. For integer x from 0 to 5 the remaining squares are 25, 24, 21, 16, 9, 0. Reflect the valid pairs to obtain four axis and eight off-axis points. |
| XY5 · Low | `two-numbers` shows (4, 2) in text and (4; 2) in the live reading. Consulta finds “ascissa” without teaching the word there. | Use the same Italian separator throughout the example and reading. Check both axis names and the decimal example on direct arrival. |

## Reproduce and retrieve

With A = (−2, −1), B = (−2, 2) or (2, −1), the evaluator gives 3 or 4 and no AHB reading. With B = A it keeps the last valid figure. Avoid presenting that previous distance as the distance between coincident points. Integer enumeration confirmed V-93. F-128 supplies the Cartesian frame. Retain the F-110 and V-78 links for the rectangle discussion.

“Ascissa” opens the first activity, “quadranti” the sign exploration and “distanza fra due punti” leads to `space/plane`. Keep that definition and offer a direct route to the derivation. Include the axis exclusion in the quadrant entry.

## Independent task

«Il faro è in (2, −1) e la barca in (−4, 7). Ogni unità vale 100 m. Come cambiano i due numeri del tragitto al ritorno? Quanto distano barca e faro?»

Expect (−6, 8), then (6, −8). The distance is √(36 + 64) = 10 units or 1 km either way. Neutral prompt — «Dove hai messo lo zero per misurare il tragitto?»
