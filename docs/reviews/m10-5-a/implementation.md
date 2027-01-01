# M10.5 · Design and implementation proposals

[Review index](README.md) · [Roadmap](../../roadmap.md) · [Design](../../design.md) · [Principles](../../principles.md)

**Scope.** The [space](space.md) and [foundations](foundations.md) sheets preserve observations at `0fa5b22`. The Triangles sheets preserve the baseline at `9976d79`, Parallels records `2d8b515`, Pythagoras records `7eb6345`, Goniometry records `e52e15e`, Similarity records `c970b7b`, Trigonometry records `b62a3f0` and Spherical geometry records `3c9e115`. The tables record the repairs. D01–D07, D09 and D10 are limited pilots pending learner evidence. D08 is proposed for M10.5-G. The Hyperbolic geometry sheets use baseline `a927ac2`. The fifth postulate, angle bound and relative consistency sheets use `636d888`. Curvature and Hilbert use `d0f64ec`. D11 is proposed for the curvature comparison. The first projective pair uses `4a61c39`. D12 is proposed for directions at infinity.

## Reading and updating this document

Start from the finding ID, reproduce it on the current revision and check for work already completed. Preserve the baseline sheet. When handing back a change, record its status here, the affected addresses, the before and after behaviour and the verification evidence. Update the review index and lesson checklist for completed repairs. Keep learner observations separate from automated checks. The maintainer handles commits.

For each new review, put local corrections, examples and acceptance cases in the lesson sheet. Add a proposal here when a decision affects multiple lessons or needs a prototype. Give it a stable ID, linked findings, learner goal, interaction, smallest implementation, failure cases and a criterion for adoption. Record the decision and rationale if a prototype is adopted, deferred or rejected.

## Perspective and points at infinity work packages

[The painter's window](perspective.md) · [Points at infinity](points-at-infinity.md) · [D12 directions and trial](directions-at-infinity.md)

All five packages are proposals. Preserve the existing proof addresses and the separate disk and projective definitions. Repair the domains of the statements and the live examples before testing the comparison.

| Order | Findings | Deliverable and check |
| --- | --- | --- |
| 1 | PE1–2, PI3 | Correct V-118's zero-denominator case, distinguish the finite pane from its plane and test all four tile families. Introduce the projection domain in lookup. Compare equal, increasing and decreasing depths. |
| 2 | PE3–5, PI2 | Complete the two plane-intersection arguments, the limit of the rail images and the two-ideal-point join. Keep both primed endpoints visible during the concurrence check. Ask what the ideal line itself contains. |
| 3 | PI1, PI4–5, PI8 | Protect the sphere example, resolve the duplicate renderer key and distinguish off-screen from absent X. Pilot D12 with an exact parallel, a reversed diameter and an off-centre Klein chord. Test both mathematical identity and stable labels. |
| 4 | PE6, PI6 | Give the poles meaningful spoken names and offer the horizon relation in text. Mark the transverse construction through M before checking the known midpoint. Repeat in the far half of the road. |
| 5 | PI7 | Inspect `normalize` in `src/engine/lesson/state.ts`. Match ASCII and typographic apostrophes consistently in indexed terms and queries without changing displayed Italian. Add the plural alias to the projective entry. Verify both point entries, the ideal line, the horizon and numbered Euclid lookup priority. |

For D12 count a successful explanation only when the learner distinguishes line direction from travel sense, finite marks outside the frame from missing finite intersections, and membership in the respective space. Check all three with fresh examples. Retain the source work in the lesson sheets until the corresponding content and register are revised.

## Curvature and Hilbert work packages

[Curvature](curvature.md) · [Hilbert](hilbert.md) · [D11 comparison](curvature-comparison.md)

These packages remain open. Preserve the baseline findings. Check current content and any shared precision or degeneracy work before adding a new mechanism.

| Order | Findings | Deliverable and check |
| --- | --- | --- |
| 1 | CU2–3, CU7 | Separate length, area, signed difference, degree ratio and K. Test the tiny disk triangle, display precision at radii 1 and 10, exact plane zero and a suspended state. Keep the sky lengths visible across maps. |
| 2 | HI1–3, HI6 | Distinguish the saved answer from the current figure. Show the vertex, overlap and coincidence exceptions. Identify the exit side only in the valid case. Test D reaching A by keyboard, moving back and crossing the line through C. Add the interior-ray return below. |
| 3 | CU1, CU4–5 | Pilot D11 with the independent octant and the fixed-side triangle. Explain local flattening, preserve the printed route on a cylinder and limit the classification to the stated models. Verify the total curvature bridge to Euler. |
| 4 | HI4–5, HI7 | Audit the construction inputs, the independent use of Pythagoras and the distinction between transfer, Archimedes and completeness. Match the edition and the lookup targets. Return to the model argument and identify the omitted hypothesis. |
| 5 | CU6 | Separate the three ideal predictions from the Planck inference. Name the parameter, sign convention, data combination and uncertainty. Check that the first sentence conveys compatibility with zero. |

### Hilbert as a return to earlier proofs

Use the existing D02 roles and the telephone prompt. Offer three short worked links inside the relevant sections. Keep them optional and directly addressable through the existing sections. Do not require past progress or change the reader's history on arrival.

| Where | Italian cue | Expected distinction |
| --- | --- | --- |
| `hilbert/entering` ↔ `fifth-postulate/proof/meets` | «La retta passa per P, un vertice. Possiamo applicare direttamente Pasch?» | No. Show the original vertex-free line first. Then label the interior-ray result as derived via separation. Keep the two diagrams separate and state why the intersection is on the forward ray. |
| `hilbert/continuity` ↔ `at-most-180/proof/long-row` | «Posso aggiungere una copia. Chi mi garantisce che a un certo punto ne avrò abbastanza?» | Recall the fixed positive gain per copy, then the Archimedean threshold. Contrast this with the different question of filling every gap. |
| `hilbert/held-together` ↔ `consistency/how-far` | «Quale regola manca nel modello? Quali altre regole hai controllato?» | Name the unique parallel and the common assumptions. A countermodel tests derivability. The separate arithmetic interpretation gives a conditional consistency result. |

**Smallest interaction.** In the Pasch scene, classify the displayed construction in the engine before describing an exit. Handle an invalid triangle or direction first, then an overlapping side, a vertex crossing, and finally the valid side crossing. Preserve the original prediction and give the current figure a separate text status. Announce changes of case once, not every movement. Use the same geometry tolerances as the existing incidence checks. Retain focus and allow a single reverse movement to recover. Mark the exit with a point and side name, independent of colour. Check both crossing directions after reflection and zoom. Try the telephone task in the sheet before extending this treatment to other scenes.

## Fifth postulate and consistency work packages

[Equivalence](fifth-postulate.md) · [Upper bound](at-most-180.md) · [Relative consistency](consistency.md) · [Route and learner trial](entering-curved-spaces.md#trial-after-the-disk)

**Implemented.** The five packages cover the 19 findings and retain the early detour and the link from the disk. The three lessons distinguish the role of each claim in their own text and keep the original direct addresses.

| Order | Findings | Changes and evidence |
| --- | --- | --- |
| 1 | FP1, FP3–4, FP6 | The baseline returned γ ≈ 55.61° past the spherical collapse. Now `rectangle` suspends γ at the collapse and omits the crossing past it. At 120° the angle remains 124.39°. The disjoint disk case keeps the two supporting lines and omits γ. `diagonal` shows the two parts only when the figure closes. Both noncollinear circle fixtures and the collinear case are distinct. The first target for Legendre is fixed, with reachable and limiting targets in Klein on the next page. The courtyard question uses finite measurement precision. |
| 2 | CO1–4 | `proof` rejects P and Q at or outside the rim in the Euclidean drawing and links to the diameter branch. When K = M the auxiliary square at M disappears, but the orthogonal crossing at V and KP = KV = 8 remain. The reverse calculation uses the projection of a candidate centre before deriving its equality to K. In `centres` the displayed Euclidean centre is approximately (0.39238, 0.17439) for the initial C and coincides with O in the concentric example. |
| 3 | FP2, FP5, AM1–2, AM5 | Lookup states the common assumptions. The lesson distinguishes an existential triangle claim from the universal premise in the proof and marks the one-to-all result as imported. The last halving step handles the perpendicular, strict comparison and the opposite side using the separation theorem. In `angle-left`, I.16 locates CD inside BCE and I.13 justifies the positive gap. `long-row` names the Archimedean assumption separately from extension. |
| 4 | AM3–4, AM6 | `proof/impossible` shows both routes and direct AZ at the same time. Three initial spherical copies give 165°, 178.61° and 165°. Four give 220°, 216.72° and 140°. At latitude 10° four still cost 220.57° above and the reversal takes five copies. `closing-link` marks the sixth link of the closed ring after `round-the-ball` changes the base to 60°. |
| 5 | CO5–7 | `argument` translates a statement and its negation and takes the contrapositive explicitly. `how-far` distinguishes the cited full model theorem, the separate converse and the requirements for independence. It links the strict same-side test for V. The slip game gives legal moves, a draw, one available win and one blocked win. The tests compare the eight board lines with all winning triples. |

**Reader checks.** Keyboard selection kept the valid spherical reading, suspended it at collapse and showed the expected message beyond it. The disk disjoint position removed the reading. Adding the fourth spherical copy displayed all three path lengths. A keyboard move towards the rim in the construction kept the last valid figure and gave the rim message. The reset restored KP ≈ 11.61. The blocked game accepted the legal answer. Eight addresses opened without horizontal overflow in the three desktop layouts at 1366 × 768 and both available phone layouts at 375 × 812. Physical touch, screen readers and the unaided trial remain open.

**Automated checks.** All 49 lessons validated and all 615 tests passed. Type checking, lint, formatting and the production build passed.

The source checks use Petrunin 7.2, 7.13, 11.10 and 11.16 for the neutral-plane scope, Hilbert § 4 and § 8 for separation and finite repetition, and Petrunin chapter 12 for the disk model. The two edition numbers in the Legendre fold were removed. Heath's historical account remains cited beside the geometrical argument.

## Hyperbolic geometry work packages

[Plane](hyperbolic-plane.md) · [Triangles](hyperbolic-triangles.md) · [Parallels](hyperbolic-parallels.md) · [Euclid](euclid-in-the-hyperbolic-plane.md) · [D10 design and checks](disk-angles.md)

**Implemented.** The five packages cover the 24 findings. The named scene positions and original interview tasks remain available.

| Order | Findings | Changes and evidence |
| --- | --- | --- |
| 1 | HP3, PA2, EH2–3 | The reference rays now aim at named ideal ends. The right angle survives Q at A or B, beyond either end, reflection and swapping A and B. `upright` uses opposite transverse rays at distinct feet, with both orders tested. `i29` marks PQJ and `fifth-test` marks PQI. |
| 2 | HP1–2, HP4–6, PA1, PA4 | `shortest` compares the original chord, a diameter and travel beyond B. D10 contrasts 35° in the interior with 90° at the rim. Klein keeps the 90° intrinsic reading, with a projected arc. The rotating-line scene distinguishes a reverse ray hit, a common ideal end and no common ideal end. Reference and minimum distances are named separately. |
| 3 | HT1–4 | `grow` compares nested triangles. The free drag still permits the longer-sides counterexample. At the nonsymmetric cut the readings are 48.752° and 131.248°. The pieces have areas about 1.418393 and 0.477322. The proof establishes additivity, states the area theorem separately and guards coincident ideal directions. |
| 4 | HT5–7 | The paper corners retain 60°. The hyperbolic tiles have opening 360°/7. `circles` compares three successive ratios and uses the final disk as the denominator. The ring patch shows one and two predecessors and one shared child. The reader accepted 147 and the worked count is 21 × 3 + 35 × 4 − 56. |
| 5 | PA3, PA5, EH1, EH4–6 | The three-post proof identifies the order, triangle correspondences and separation across NG. Unequal spacing preserves heights and gives different summit angles. `same-distance` checks a midpoint as well as two endpoints. The Euclid lesson supplies both continuity witnesses, shows OC and uses the strict hinge comparison for the rope. Its statement distinguishes existence, uniqueness and the strict premise in V. |

**D10 pilot.** The fixed Euclidean detail follows `shortest`. The two chart choices share the same construction at Q. The two comparisons in Euclid have explicit, linked addresses so the selected angles are visible in the figure and named in the prose.

**Reader checks.** The browser accepted 35° and reported 90° at the rim. It exposed X in the reverse-ray case and hid it in the two disjoint examples. Keyboard activation retained focus for the selected example. The strict fifth-postulate view showed 122.16°. Seven revised sections had no horizontal overflow at 375 × 812 and 1366 × 768 in the default layout. Physical touch, screen readers and learner transfer remain open.

**Automated checks.** All 49 lessons validated and all 609 tests passed. Type checking, lint, formatting and the production build passed.

## Spherical geometry work packages

[Routes](great-circles.md) · [Triangles](spherical-triangles.md) · [Euclid](euclid-on-the-sphere.md) · [Entry route and D09](entering-curved-spaces.md)

**Implemented.** The three spherical lessons address 18 findings. The five packages preserve the baseline sheets, stable addresses and independent prompts.

| Order | Findings | Changes and evidence |
| --- | --- | --- |
| 1 | ST1, ES3, GC3 | Project onto the spherical constraint directly. All integer longitudes in both scenes are finite, and 36° gives one tenth of the sphere. The constraint rejects a pole without a unique foot. On `opposite`, an endpoint leaves the 180° and 0° lengths intact while the selected line disappears. At antipodes `try-it` retains the meridians and suspends the dependent angles and area. |
| 2 | ES4 | `equilateral` distinguishes two crossings, the sole contact J and disjoint circles. At 119.999°, 120° and 120.001°, tests now get 2, 1 and 0. J is on the base great circle and the side selector cannot use it to form a triangle. |
| 3 | GC1–2, GC4–5, ST7, ES3 | `two-maps` distinguishes the ruler length on paper and the travelled distance. The estimates are 9,854 km and 11,039 km in the spherical model. The 100° parallel route agrees with the minor arc at the equator and is longer at 55° and 89°. `local-directions` and the pole view pilot D09. At 65° and 90° longitude gaps, both base angles stay right. The renderer test excludes the horizon from the central chart. |
| 4 | ST2–6 | `statement` names the triangle domain and the excess. `octant` holds the pole and one equatorial point fixed. At 65° the share is 65/720. `proof/cover` offers separate views of T, a mixed region and T′. Tests verify the total of six lunes and reject 12.4 and 12.6 for the exact question. The longer-sides counterexample remains in the tests. |
| 5 | ES1–2, ES5 | `postulates` separates existence, uniqueness and the strict premise. `what-falls` compares the exterior angle MQS and the remote interior angle NMQ. The default sum of interior angles is 245°. `changed` scopes III.31 and `ships` distinguishes intersecting routes and arrival times. The fifth-postulate opening has a return link to the globe. |

### Reproduce the constrained point failure

Load the current content and start with default positions in the spherical space. In `spherical-triangles` scene `opening` override B with `fromScene([0, longitude])`. In `euclid-on-the-sphere` scene `meridians` override Q the same way. Evaluate each integer longitude from 0 through 180 independently. At 23°, 36°, 49°, 54°, 81° and 139° the first scene gives non-finite B and area with missing ANB and no degeneracy warning. The second throws a TypeError during angle evaluation. This is an engine reproduction. Browser drag frequency is unknown.

The old foot construction took a midpoint between a point and its reflection. The spherical implementation now projects into the plane of the great circle and normalises the result. A point on the guide stays in place. A pole of the plane has no unique nearest point. Tests repeat the sweep, off-guide displacements from both sides, the pole refusal and the authored examples.

**D09 pilot and route.** The equator section offers the globe and a separate face-on paper view through the existing scene choices. The paper has named directions, arrowheads and right-angle marks. The pole view uses the same movable meridians as the globe. Direct links connect the fifth-postulate question, the initial globe route and the local-angle comparisons. The full fifth-postulate review and the second route trial remain under M10.5-C.

**Verification.** Types, lint, formatting, all 49 lessons, 604 tests and the production build passed. Automated cases cover the mathematical limits, proof states and SVG rendering. The local server could not bind to loopback in this environment. Browser checks of reset, keyboard focus, tilted views, greyscale and the layout matrix await a reachable preview.

## Trigonometry work packages

**Implemented.** The repairs cover 20 findings in the three lessons. Direct entry, optional proofs, question addresses and independent interview prompts are preserved. D08 remains a separate trial.

| Order and findings | Changes and addresses | Acceptance evidence |
|---|---|---|
| 1 · [Sines](sines.md) SN1–5 | `three-corners` gives both perpendicular bisector implications. `running` keeps the chord fixed and withholds readings until the prediction. `centre/double` selects the arc by excluding A and draws its central sweep. `proof` retains the diameter case, and `back-to-chords` explains the zero chord. | The baseline passed a cosine equality even when the figure drew 120° for the 240° intercepted arc. Four fixed positions now give sweeps of 120°, 120°, 120° and 240°. Tests also check the semicircle, C = D, A = D and both zero-chord positions. |
| 2 · [Cosines](cosines.md) CO1–4 | `with-numbers` uses a signed ordinate and treats S = B as vertical distance. `acute` names each rectangle and the triangle that halves it. `obtuse` and `statement` connect the projection to the signed correction. | At C = (2, −1), the ordinate now matches −1 before squaring and reflection preserves BC² = 10. C = (5, 2) gives BC = 2 with no auxiliary angle at S. The three rectangle pairs have areas 10, 15 and 4.24. |
| 3 · [Right triangles](right-triangle.md) RT1–4 | Consulta defines the tangent as rise per horizontal unit. `statement` names the adjacent leg, `same-numbers` relates AB to OB and `tangent` distinguishes the finite guide from the line. `bell-tower` starts at eye level and asks for the nearest tenth. | The two reference scenes agree at 0.6. Scale factors 0.5, 1 and 2 preserve it, and B can move inside the unit circle. Rise 2 and run 5 give 0.4. The full and approximate routes both give 18.4 m to the nearest tenth. |
| 4 · SN6–8, CO5–6, RT5–6 | `sines/statement` removes the I.16 link for ordering, `plate` compares both arcs and `across-the-river` rounds only the final distance. `cosines/three-sides` distinguishes inverse cosine and reciprocal. Curved-space examples distinguish exact ratios and rounded displays. Historical attributions in F-152, F-153 and F-159 remain in the source audit. | The reader rejected 142 and accepted 141 m. Both curved scenes of `sines/other-spaces` offer scalene and equilateral cases. The former shows where the raw rule fails; the latter gives equal raw ratios. The layout results follow below. |

**M10.5-B layout follow-up.** Checked `right-triangle/same-numbers` steps `small-one` and `same-angles`, `cosines/acute` steps `squares`, `first-pair` and `other-pairs`, `sines/centre/two-isosceles` and `sines/proof/draw-diameter` in the three layouts at 375 × 812 and 1366 × 768. None overflowed horizontally. On mobile the stacked layouts required vertical scrolling for the essential reason, with the three cosine steps extending furthest, by up to 85 px. The desktop figure-above layout also required a short scroll on those three steps. Keep the bases and parallels together while testing figure height, focus, enlarged text, reduced motion and physical touch in M10.5-B.

**M10.5-C reading path.** Return from `unit-circle/definition` through VI.4 to `right-triangle/same-numbers`. In M11 recover the radius by distance and the direction by dividing both signed coordinates by that nonzero radius. Check both sides of the axis and handle the pole separately. Reuse M12.1 for opposite-side ordering, M12.3–4 for the bisectors and circumcentre and M13.3–5 for arc vocabulary, tangency and cyclic quadrilaterals. Keep the short local reasons until those routes exist. Use the named links as return paths so prerequisites do not depend on later applications.

**Verification.** Types, lint, formatting, all 49 lessons, 597 tests and the production build passed. Dragging A between arcs changed the central sweep from 120° to 240°. The river exercise accepted 141 m and rejected 142 m. The two curved equilaterals displayed three equal readings in each model. I.41 opened from the first-pair proof by keyboard and retained focus. Learner transfer and assistive technology remain untested.

## D08 First KaTeX comparison

**Proposed for M10.5-G · RT2–3.** Can a learner identify the denominator and select the corresponding side in a stacked fraction as readily as in the current text? Keep one expression, the same triangle and the same wording. No package or syntax change is part of the review.

### What to compare

- **Control.** At `right-triangle/statement` keep the existing first list item “il seno: sin α = BC : AB”. On Chrome at 375 × 812, α, BC and AB were buttons. α had already appeared and was skipped in the tab sequence here. BC and AB were tab stops. Enter on each focused name selected it and retained focus.
- **Trial.** Typeset only the ratio as a stacked fraction, with source `\sin \alpha = \frac{\mathrm{BC}}{\mathrm{AB}}`. BC names the opposite leg, AB the hypotenuse. Treat each pair of letters as a single segment. Preserve α ↔ BAC, BC ↔ BC and AB ↔ AB. Keep the cosine and tangent lines in their current notation for this first comparison.
- **Interaction.** Hover, touch or focus the numerator to identify BC. Activate it to select the segment. Repeat for AB and α. Retain the current selection behaviour, palette and geometric marks. Use a visible focus outline and the existing names. A shared tint must never imply that the two lengths are equal.
- **Spoken reading.** Aim for one mathematical reading equivalent to “seno di alfa uguale a BC diviso AB”. Give individually operable controls short Italian names for their geometric role. Avoid announcing both visual and accessible copies. Preserve the existing one-tab-stop-per-object rule and verify reading order with a screen reader.

### Smallest implementation to test

1. Inspect [Markdown](../../../src/reader/Markdown.tsx) and [figure name resolution](../../../src/reader/figureNames.ts) together. The current reader separates Markdown and figure buttons. Propose explicit math tokens with a source string, inline or display mode and declared figure bindings. Keep the binding data separate from translated prose. Let a shared structured representation supply both accessible output and interaction targets. Do not recover object names by scraping rendered glyphs.
2. First test one inline ratio and a displayed rendering of the same expression in an isolated fixture. Try a complete accessible expression with separate native focus targets aligned to the named parts. If alignment or reading order fails at zoom, try an adjacent labelled control row and record the loss of direct symbol selection. Keep the current reader until a usable version passes.
3. Validate expressions and bindings at build time with lesson, language, section, step if present and source location. Reject malformed fractions, unknown or invisible objects and unsupported commands. Keep author HTML disabled, use local fonts and assets and confine typesetting to the content build or reader. The geometry engine and measured identities remain unchanged. Preserve ordinary text for search, citations and fallback.
4. Compare cold and repeat visits against M10.5-B for home, Consulta, the ratio and an unrelated lesson. Record transferred JS, CSS, font bytes and first usable figure time separately. Compare build-time output with loading the renderer on demand before choosing. Test offline asset resolution under the Pages base path.

### Acceptance and decision

- Test both themes, all three layouts, 375 × 812 and 1366 × 768, 200% text enlargement, reduced motion and a real phone. Check fraction bar, line spacing, label collision, tap targets, keyboard selection, back and jump. Recheck after a font load and a drag. A malformed fraction must fail with its address.
- Keep fixed example numbers separate from live readings. At B = (3, 2.25) the figure gives 2.25/3.75 = 0.6. Ask which length would still be the denominator if the observer moved to the other acute angle.
- In an unaided trial use legs 8 and 15 and hypotenuse 17. Ask for the sine opposite 8, then opposite 15. Expect 8/17 and 15/17. Alternate which notation appears first across sessions. Record wrong-side selections, explanation, hints and accessibility problems separately. Avoid reusing this task as worked feedback before the interview.
- Advance to D05 powers, roots and units only after symbol-to-figure access and reading order survive. Keep the existing notation if the trial loses a supported interaction. Report cost and learner observations separately. A rendering pass cannot establish a learning benefit.

## Similarity work packages

**Implemented.** The five lessons address 31 findings. The proposition addresses, baseline sheets and independent interview prompts are available for the learner trials.

| Order and findings | Change and addresses | Acceptance evidence |
|---|---|---|
| 1 · [Scale](similarity.md) SIM1–6 | `sides` names the image and original in order and keeps k fixed while lengths change. `again` distinguishes the area factor from the area. `only-shape` names the reflected and congruent copies. The map scope is explicit and Consulta has entries for ratio and map scale. | The original half-scale task asked only for 1/2. The reverse asks for 2 with the same two segments. Drag checks keep k fixed. The examples distinguish ×4 from 8 square units. |
| 2 · [VI.2](vi2.md) V2.1–6 | `statement` names both ordered cuts. `proof` justifies VI.1 with arbitrary multiples and the converse uses both V.7 and V.9. `extend` supplies the auxiliary triangle and the perpendicular case. `again` uses exact bounds to distinguish rounded readings. | The baseline horizontal track projected B onto the first slice at x = 2. The revised track lets the slices overlap. Tests also cover an isosceles cut and three readings of 3.00 with different underlying ratios. |
| 3 · [VI.4](vi4.md) V4.1–8 | `proof/on-top` and `third-side` construct from one matched side at a time. The parallel gives the angles and I.26 gives the fit. The proof covers all three orders of the first sides. `converse` names the angle copies, `altitude` names the ordered matches and `pythagoras-again` builds all squares outward. `return` distinguishes the two shadow directions. | The baseline supplied both lengths for the fit and put a square vertex at y = −5 on the same side of BC as the apex at y = −2.4 in the reflected scene. Tests now check the 3/2 ratio, equal and reversed cases, both orientations and exterior squares with areas 9, 16 and 25. The diagonal shadow gives 5√2 m. |
| 4 · [Diagonal](diagonal.md) DG1–5 | `statement` gives both directions of the ruler equivalence. `proof` follows the same pair of counts in one fixed positive unit and justifies termination. `again` distinguishes rejecting 141/100 from the general descent. | A short rod for one side alone cannot settle the question. Tests rotate the fold, verify both subtractions and check the degenerate position. The exact bounds still give 1.41 to two decimals. |
| 5 · [Pentagon](pentagon.md) PG1–6 | `why-it-works` proves the inner pentagon regular before repeating the descent and specifies the normalised radius. `construction` gives six learner moves and justifies the bisector. `flowerbed` distinguishes the exact length and its practical approximation. | The baseline accepted five adjacent hundredths. The reader now accepts 4.85 and rejects 4.87. Tests check all five nearby hundredths, both orders of the last circles, the rotated radius and the inner angles. |

**Sources.** The register records the narrowed historical claims and distinguishes the modern fold and star constructions from the ancient texts (F-137, F-140–141, F-144, F-146, F-148, F-150 and F-188). F-122 supplies the interior crossing used in VI.4. F-202 records I.26 and F-203 gives the conditions for the spherical comparison.

**Layout.** The essential text of all thirteen steps below fit on direct arrival at 375 × 812 and 1366 × 768 with standard text size. The mobile check found no horizontal overflow. For M10.5-B repeat with enlarged text and reduced motion, then check alternate layouts, themes, navigation and physical touch. Record whether the last reason can be read while its objects remain identifiable.

- `diagonal/proof` — `small-square`, `same-unit`.
- `vi2/proof` — `equal-areas`, `left-side`, `right-side`.
- `vi4/proof` — `on-top`, `third-side`. Also `converse/copy-angles`, `converse/so-equal`, `altitude/one-angle-each` and both `pythagoras-again` steps.
- `pentagon/why-it-works/all-five`.

**Project checks.** Types, lint, formatting, all 49 lessons, 591 tests and the production build passed. The layout and answer checks used the local reader. Learner transfer, enlarged text, reduced motion and physical touch await separate trials.

## D07 Which quantity is the reference?

**Implemented as an editorial pilot · SIM1–2, V2.3, V4.2, PG2.** The existing lesson text, labels and questions track the reference term through four comparisons. Adoption awaits the unaided tasks below.

1. In `similarity/sides` take a 6 cm original and a 3 cm image. Ask “Quale lunghezza prendi come riferimento?” Read image : original = 3 : 6 = 1/2. Reverse both names and values. The physical segments stay put and the multiplier becomes 2.
2. In `vi2/statement` give two cuts 2 : 1 and 6 : 3. Read both starting at A. Reversing both preserves equality. Reversing one breaks it. Use a separate example for unequal ratios because the current figure enforces parallelism.
3. In `vi4/proof/two-sides` keep the near part as the reference when changing from far : near to whole : near. Trace 1 : 2 → 3 : 2 and 3 : 6 → 9 : 6. Let the reader supply the common factor before showing it.
4. In `pentagon/why-it-works/golden-cut` set OA to one unit. Resizing changes the raw lengths while ON/OA stays fixed. Use the same question in M11 before measuring an arc in radii.

**Smallest implementation.** Start with named pairs in the explanation, a missing-reason prompt and existing focusable parts. Keep the two lengths visually distinct unless equal. A matching ratio never warrants matching length ticks. If readers still lose the reference, prototype a local “Inverti entrambi” control on one example. Swap complete expressions together. Retain the original on direct entry, label the quantities in reading order and test keyboard, monochrome and screen reader access. Exclude zero denominators.

**Decision.** Give an unseen 8 cm → 6 cm change followed by 6 cm → 8 cm. Expect 3/4 and 4/3, then ask for the new whole : near ratio for a 4 : 3 split (7/4). Record reasoning before prompting. Keep the text alone if transfer succeeds. Test a control only against an observed ordering error. Do not infer learning from a correct slider position.

## Goniometry work packages

**Implemented.** The four review sheets preserve the original observations and independent tasks. The edits preserve the addresses and add direct entries for the sine difference, the distance formula and frequency. The former history sections now illustrate an equation, a half chord and a chord. F-129, F-131, F-132 and F-136 retain the source notes with reserve.

| Order and findings | Change and addresses | Acceptance evidence |
|---|---|---|
| 1 · [Angle addition](angle-sum.md) AS1–6 | `two-turns` compares starts of equal ordinate. `proof/again` reads the signed turn and the ordinate. `turn-back` permits coincident endpoints and explains both collapsed cases. `others` expands the substitutions and `two-clicks` rounds the exact expression. | Before the repair EOR read 45° at 30° − 75°, coincident endpoints were blocked and three adjacent hundredths passed. Tests keep both chord lengths equal at those fixtures and at opposite points. The reader displayed −45° and −0.71, rejected 0.98 and accepted 0.97. |
| 2 · [Unit circle](unit-circle.md) UC1–7 | `turning` compares position and travel and introduces a clockwise action. `sixty` and `forty-five` derive the special values. `mirrors` counts fixed extrema, `wheel` specifies the start and tests reversal, and `words` shows a half chord. | On direct arrival the 60° question withheld measurements until the answer. The tests cover the midpoint lengths and both fixed mirror points, the 320° position and the negative ordinate in the diagonal reflection. The wheel examples give 17 m and 7 m. |
| 3 · [Coordinates](coordinates.md) XY1–5 | `two-numbers` sets perpendicular axes and a common unit, reads the names and uses 0.5 steps. `difference` asks for the return move. `distance` describes aligned and coincident cases and compares scales. `a-rule` counts the boundary points. | The baseline snapped (4.5, 2) to (5, 2). Keyboard and pointer reached (4.5, 2) at 375 × 812. Tests preserve integer snapping in the circle search, count all twelve points and confirm equal forward and reverse distances. The mixed-scale illustration gives √52 m. |
| 4 · [Waves](waves.md) W1–5 | `situation` compares the two speeds in time and angle. `drawing` retains both graph endpoints and `reading` names the counting interval. `parts` keeps the constant trace and `rule` relates shift to phase. `steps` gives the exact rise. | The reader reached 360° and zero ordinate. With h = 0, the controls still changed T and s and restored h to 1. Tests check flat samples, the two phase values at x = 0 and both signed extrema for h = 2. |
| 5 · D06 | `unit-circle/turning`, `waves/drawing` and `angle-sum/proof/again` connect endpoint, accumulated turn, unsigned opening and signed ordinate. | The separate coordinates and readings hold at the review fixtures. The unaided transfer prompt awaits learner evidence. |

## D06 Position and turn

**Implemented as an editorial pilot · UC1, UC3–4, W1, W4, AS2.** The comparison uses the existing figures and controls. The direct definitions remain available in Consulta. Adoption awaits the unaided endpoint and clockwise eighth-turn tasks.

1. In `unit-circle/turning`, mark E. Ask what a still picture at E reveals about the number of completed revolutions. The current scene gives the position angle in [0°, 360°). It cannot reconstruct the journey.
2. In `waves/drawing`, use the existing slider at 0°, 90°, 270° and 360°. At the last stop the point returns to B while the graph keeps two separate samples at its ends. Name t as the turn from the start. Read the sign of the ordinate separately from the vertical segment length.
3. In `angle-sum/proof/again`, compare −45° and 315° with +45°. The first two share the endpoint. All three share an ordinary opening and cosine. The sine separates the third. Give the direction in words and with an arrow, independent of colour.

**Implementation boundary.** Try linked text and existing controls first. If a joint view is needed, use a single explicit signed turn as the input. Derive the endpoint and any smaller opening from it. Keep the full input for the graph. Avoid inferring completed turns from drag history. Back, jump, reset and keyboard input must reproduce each state. Keep degree-based evaluator expressions until the M11 unit boundary has a test.

**M11 trials.** Use the same endpoint at 90° and π/2, then 450° and 5π/2. Test positions with radius 2 and repeat at radius 0. At the pole the direction of the position is undefined even when a turn was explicitly supplied. Use the existing lighthouse task in 11.4. Shift the lighthouse away from the chart origin so learners must subtract its coordinates first. Offer a case with no special angle and accept a direction constructed by a ray before introducing any inverse function.

**Decision.** Ask “Se guardi solo il punto, sai quanti giri ho fatto?” Then ask for the sign of the height after a clockwise eighth-turn. Record answers before and after the graph. Keep the short comparison if both distinctions transfer to a fresh example. Prototype a joint view only if the transition between lessons is the observed obstacle.

## Pythagoras work packages

**Implemented.** [I.47](i47.md), [I.48](i48.md) and [III.31](iii31.md) preserve the baseline and the independent interview prompts. The proof and section addresses remain stable.

| Order and findings | Change and addresses | Acceptance evidence |
|---|---|---|
| 1 · P48.1–3, C31.1, C31.3 | `i48/cord` and Consulta require positive integers. `open-and-close` puts the square outside BC and asks for an exact angle before displaying the readings. The III.31 entry excludes the diameter endpoints and `centre` guards all four collisions. | At baseline 88 and 92 both passed and the reflected hinge put the square inside. Tests accept only 90 among those three answers and check both orientations and the rounded 25 case. Before the plate fix the two missed collisions read 93.65° and 81.38°. All four now keep the previous state. A valid position again reads 90°. |
| 2 · C31.2, C31.4–6 | `try-it` and `running-point` introduce chord, arc and semicircle before the prediction. `inside-outside` gives both I.16 comparisons. `centre` proves the converse using III.16, III.31 and the line and circle intersection bound (F-201). One diameter suffices if its midpoint can be constructed. | The opening stays visible before the prediction, with readings held back. The two valid corner angles stay right when exit pairs coincide or are reversed. M is absent there and appears at the centre for two distinct lines. Consulta returns the condition on A at the statement. |
| 3 · P47.1–2, P47.4–6 | `situation` fixes the horizontal offset at 3 m. `one-hole` labels the side before naming the area. `two-holes` compares the same pieces at fixed P. `parallel` justifies M's position. `right-side` gives the congruence, both bases and parallels and both area halves. `two-halves` leads with the two bases. | At the three review positions the equal uncovered areas are 25, 24.5 and 25. Tests check the right step's drawing on direct arrival, both area pairs, the rotated fixture and equal legs. The mobile layout and reverse navigation await a live check. |
| 4 · P48.4–5 | The proof names BAC and DAC through the fold. `statement` uses I.47 by contradiction for the unequal squares. `again` first predicts 100 cm, then uses I.48 at exactly 100 cm and I.47 at 101 cm. | After a half turn, DAC is the constructed angle, and BC and DC are both 2.5. Intermediate states mark only DAC as right. |
| 5 · P47.3 | `statement` links the named sides to the squares. `again` asks what the 64 m² measures before asking for the length. | The text gives the positive root and multiplication check. The separate 13 m and 5 m task remains available for learner trials. |

**Sources and dependencies.** I.47 links equal heights and I.41 at `two-halves` and I.32 at the corner count. I.48 keeps I.8 for the comparison triangle. III.31 links `figures/circle` and introduces vocabulary through paper exits. F-79 describes the sacrifice as a tradition. F-80 records evidence of numerical examples. F-84 records Vitruvius and Cantor with reserve, and I.48 uses a reproducible string activity. F-17 pairs Heath with Molinsky. F-86 pairs Heath with Iwata for Aristotle's two passages.

## D05 From side to area and back

**Implemented as an editorial pilot · P47.3, P47.5, P48.5.** `i47/statement` identifies sides and squares by name. `i47/again` uses a fixed worked example with a link back to the figure, then asks what the area measures and which length produces it. Adoption awaits the unaided task. The notation comparison stays in M10.5-G.

1. Focus a side by name or touch. Outline it and name its length. Focus its square and show the patterned region with the area in square units. Keep both names readable without interaction.
2. With a hypotenuse of 10 m and one leg of 6 m, ask what remains after subtracting the smaller square from the large one. Associate 100 m² − 36 m² = 64 m² with the unknown leg’s square.
3. Before revealing the length ask “Quale lato ha un quadrato di 64 m²?” Return focus to the side. Show √(64 m²) = 8 m and check by multiplication. Keep the positive-length reason visible. Use a fixed worked example with its own labels so dragging an unrelated triangle cannot contradict the numbers.

Use existing part highlighting and text first. Keep the example readable on a direct jump and with motion disabled. If the return has no figure, use the named square and a link back to the statement. Avoid adding a new engine operation or parsing rendered mathematics to find targets.

**M10.5-G.** Start with the sine ratio in `right-triangle/statement`. Then compare the same I.47 example in ordinary notation and KaTeX with local fonts. Keep units under the radical and test that the spoken expression includes them exactly once. Check narrow screens, enlarged text, keyboard focus, both themes, build errors with addresses and download cost against M10.5-B.

**Decision.** Ask the 13 m and 5 m task without the lesson, then offer the neutral prompt. Record which region the learner identifies, units, positive root and multiplication check unaided and after help. Keep the interaction only if it helps explain the change of quantity without requiring colour or touch. Evaluate notation separately. Defer wider conversion if reading or navigation worsens.

## Parallels work packages

[Baseline and proof audit](i27.md) · 8 findings with repairs. The proof addresses remain stable.

| Package · Status | Related findings | Delivery and verification |
|---|---|---|
| PA-A · Implemented | P27.3, P27.5 | `names` gives ray names and shows P. `in-the-disk` previously allowed one pair to become same-side at the very same angle readings. The evaluator now keeps the last valid position if A crosses EF or lands on it, with a specific message. Tests repeat all four positions. At (−0.5, 0.2) X is absent and α ≈ 69.62°, φ ≈ 98.79°. At (−0.5, −0.35) X exists. The other two moves are rejected. The two valid positions are available after the prediction, and A can still move freely on its side. |
| PA-B · Implemented | P27.1, P27.2, P27.6 | `proof` keeps α = φ as the given and explains both meeting sides. `other-signs` cites the common notions and applies I.27 after each reduction. `fifth-postulate` covers both strict orders and derives the corresponding and same-side results. KL is labelled in the text as an illustration of the conclusion. Tests check direct step states, the second comparison with ray labels swapped, both supplementary sums and the position where measurements are suspended. |
| PA-C · Implemented | P27.4, P27.7 | The statements and lookup give the Euclidean scope. The rectangle tests the inverse implication, and the spherical example tests the criterion with two perpendicular meridians. `again` keeps 70° and 110° and asks separately for the implication that certifies parallelism. It links to the rounded 180° case. An exact diagram rotated by 90° preserves the named pairs. I.31 specifies the exterior point. I.32 still cites I.31 for existence and I.29 for the two angle transfers, including on the reflected fixture. |
| PA-D · Implemented | P27.8 and [lookup checks](i27.md#prerequisites-and-lookup) | `before-euclid` now shows the risk of a circular argument. Heath pp. 308–309 supports recording the historical interpretation in F-73 with reserve. The lesson omits claims about older books and priority. F-09 and the I.28 references now include the corresponding-angle branch. Tests place I.27–I.29 before topical matches, distinguish I.31 from III.31 and keep the consistency result for its search terms. |

## D04 Proof by contradiction

**Status.** Implemented as an editorial pilot. `i27/proof` introduces the method and asks which claim must be dropped while the meeting is still shown. `i27/fifth-postulate` asks the learner to apply the method in reverse and offers the scaffold in further reading. Consulta opens the proof introduction for “per assurdo”. The definition cites Levin and the worked arguments cite Heath. Adoption awaits the unaided task. [Levin, Proof by Contradiction](https://discrete.openmathbooks.org/dmoi4/sec_logic-proofs.html)

**Learner goal.** Keep the given while rejecting a temporary supposition. Identify exactly which earlier result forces the conflict. Distinguish the role of a temporary supposition from a standing extra assumption such as the circle intersection in I.1.

| Working Italian cue | I.27 | I.29 |
|---|---|---|
| Che cosa sappiamo? | Gli angoli alterni sono uguali. | Le rette sono parallele. |
| Che cosa supponiamo per un momento? | Le rette si incontrano. | Gli angoli alterni sono diversi. |
| Che cosa ne seguirebbe? | La I.16 renderebbe un angolo maggiore dell’altro. | Da una parte la somma sarebbe minore di 180°. Per il quinto postulato le rette si incontrerebbero. |
| Quale fatto lo esclude? | L’uguaglianza data. | Le parallele non hanno punti in comune. |
| Che cosa possiamo concludere? | Le rette non si incontrano. | Gli angoli alterni sono uguali. |

**Sequence.** Use the cues one at a time in the existing steps. Keep the given and the temporary claim available together. In the first proof, explicitly say the picture shows what meeting would entail. Ask which claim to withdraw before changing the drawing. In I.29 withhold the scaffold on the first attempt and offer it on request. Do not present the entire comparison table before the task. Supply the precise opposite-side reasoning from the [proof audit](i27.md#proof-audit).

**Smallest implementation.** Start with authored prose, existing references and optional explanation. Keep the schematic angles distinguishable by position and name even without colour. A direct jump to a contradiction must restate the given and identify the temporary claim. Do not encode the latter as a permanent mathematical assumption. Reuse D02’s distinction between why a claim is available and what the picture shows. Try “dimostrazione per assurdo” and “contraddizione” as lookup terms pointing to the method, with a sourced definition if added. Preserve the existing meaning of a consistency search.

**Adoption check.** With the lesson closed, use the 64° task on the sheet. Record whether the reader preserves the given, names the incompatible consequences, rejects the correct claim and locates Postulate 5 only in I.29. Test later with `diagonal` before proposing a reusable component or dedicated lesson. An answer inferred from a missing intersection on screen is insufficient. Report learner evidence separately from layout checks.

## Triangles work packages

**Proposed order.** Protect the mathematical cases first. Reproduce the fixtures in each sheet before changing the reader. Complete the local repairs independently of pilot adoption. Each row is a separate handoff.

| Package · Status | Scope | Behaviour and acceptance check |
|---|---|---|
| T-A · Implemented | [I.1, T1.1–4](i1.md#findings) | `to-the-drawing` names both candidates on a vertical base too. `circle-a` explains the required radius, and `conclusion` cites the two radius results separately. `critical-note` previously lost the contact at distance 2, and now shows T alone there. Tests cover two crossings at 1.9999, no crossing at 2.0001, coincident centres and first radii 3 and 5 with second radius 2. The two learner construction goals retain their original branches. |
| T-B · Implemented | [T4.1, T4.4](i4.md#findings), [T5.1, T5.3–5](i5.md#findings) | `i4/proof/lay` and `second-side` distinguish alignment from choice of side. The reflected fixture gives equal 2.9 bases. `given-ray` fixes the angle before the prediction at `not-between`, whose two solutions give bases about 2.924 and 0.676. In I.5, `statement` and `again` allow two choices of base in an equilateral triangle. `euclid/produce` supplies AJ for I.3, `narrow-pair` names both results and `subtract` follows both remainders. |
| T-C · Implemented | [T4.3](i4.md#findings), [T5.2](i5.md#findings) | Both `taxicab` sections state how lengths and angles are measured before the prediction. The tests recompute every labelled side from coordinate changes. I.4 has bases 4 and 2. I.5 compares 45° at B with 90° at C for the chosen base BC, while the other choice gives two 45° angles. |
| T-D · Implemented | [T4.2](i4.md#findings), [T15.1](i15.md#reproducible-sphere-check), [T16.2](i16.md#reproducible-checks) | I.4 and I.5 state and enforce the non-antipodal shortest-arc conditions. In `i15/other-spaces`, each stroke is drawn in two parts with E as a shared endpoint. Tests cover arms of 45°, 90° and 120°. In `i16/on-the-sphere`, C moves along the equator. Three exact positions give α = 60°, 90° and 120° while β and δ stay 90°. |
| T-E · Implemented | [T15.2–5](i15.md#findings), [T16.1, T16.3–5](i16.md#findings) | I.15 uses centre lines, unequal arms, opposite rays and a second cancellation before marking both equalities. The perpendicular case gives four 90° angles. I.16 draws the second construction in `middle-of-bc` and `copy-beta`; `the-other` remains a complete direct-jump state. The comparisons pass on a right, obtuse and rotated fixture. `again` separates the I.16 bound from the I.32 answer, and `in-the-disk` derives the sum using the sourced defect. |
| T-F · Implemented | Source notes in [I.4](i4.md), [I.5](i5.md) and [I.15](i15.md) | I.4 keeps the mathematical assumption about moving figures and omits the Peletier anecdote and textual priority claims. I.5 keeps Pappus' method with Heath p. 254 and Joyce's guide to I.5. The first-discovery and earlier-proof claims stay in the evidence register. I.15 labels the transmitted report as tradition, citing Heath p. 278 and Molinsky's discussion of I.15. The theorem statements and conditions remain directly available in Consulta. |

[Joyce, guide to Proposition I.5](https://mathcs.clarku.edu/~djoyce/elements/bookI/propI5.html) · [Molinsky, Some Original Sources for Modern Tales of Thales](https://scholarworks.umf.maine.edu/facscholarship/12/)

## D03 · Follow a correspondence through a proof

**Status.** Implemented as a text pilot in `i5/pappus/twice` and `i5/pappus/base-angles`. The optional explanation reads the pairs explicitly after a prediction. The scene keeps separate authored polygon orders `[A, B, C]` and `[A, C, B]` on the same vertices, with no new reader control. The direct jump to the last step states the correspondence in place. Extend only after the learner check below.

**Learner goal.** Explain why comparing ABC with ACB yields new information while comparing ABC with ABC yields only identities.

1. Begin with the existing diagram and two ordered names. Ask which vertex in the second name matches B in the first. Keep the answer optional. After a reply or on request, align the pairs A ↔ A, B ↔ C and C ↔ B. Read the pairs explicitly in text.
2. Follow the match from AB to AC and from angle ABC to ACB. Reuse existing focus and figure marks. Keep letter order visible, including in greyscale. A repeated point in the same picture needs two reading positions, not a second draggable point.
3. At the conclusion let the learner compare the identity ordering. Ask which equality tells them something new. Keep the final state readable on a direct jump, after going back and with motion disabled.

**Smallest implementation.** First try aligned text and existing name highlighting. Check whether the reader resolves reversed names to the same geometric object. If ordering is lost, retain the two ordered lists in authored content and validate them against scene point IDs. Do not recover correspondence from colour, pixel position or measured equality. Avoid a new shared control until a second example warrants it.

**Adoption check.** Hide the guide and ask for the correspondence on RST with RS = ST, then try the reflected tile in I.4. Record whether the learner can name the fixed vertex, both swapped vertices and the resulting angle pair without a hint. Check a narrow screen, keyboard access and a direct jump. Extend to the two pairs in Euclid’s I.5 proof or the second construction of I.16 only if the guide helps on a fresh diagram.

## Foundations work packages

| Work and status | Findings | Change and addresses | Verification |
|---|---|---|---|
| A · Implemented | [EU2–EU3](foundations.md#findings) | In `foundations/postulate-5`, R previously crossed PQ. It now slides along a vertical track on the right. The prediction precedes the figure. `foundations/parallels` tests I.28 and explains the converse I.29. | All six inputs from the review were evaluated. The two attempts on or to the left of PQ project onto the track. At y = 1.4999 the sum rounds to 180.00° and X is about 49,998.5 horizontally. At y = 1.5 there is no X. |
| B · Implemented | [SP4, SP6](space.md#findings) | `space/taxicab-circle` now asks for an inside, boundary and outside position while keeping P free. `space/distance` and `space/plane` keep the lengths and omit the undefined angle when a leg vanishes. `space/detour` has two positions that display 4.03. | Tests give taxi sums 1.5, 2 and 2.5. The aligned readings are 4, 0, 4 and 0, 3, 3. Coincidence gives three zeros. Only the exact midpoint attains equality. |
| C · Implemented | [SP1–SP3, SP5, SP7](space.md#findings) | `space/situation`, `statement`, `plane`, `taxicab`, `return` and `euclids-road` build the minimum, name both zero conditions, contrast strict I.20 with the metric rule and distinguish changing units from changing the metric. | V-167 checks the 500 m and 700 m minima, the stop and the fractional positions. The 900 m walk is longer than either minimum. A lookup test checks the zero condition. The left-and-down street scene gives three unit legs. |
| D · Implemented | [EU1, EU7](foundations.md#findings) | `foundations/try-it`, `definitions`, `postulate-3` and `return` distinguish starting rules and conclusions. With W supplied the reader uses the circle definition twice and common notion 1. The next question removes W. I.1 puts the extra assumption in the essential step. | Lookup reaches `foundations/definitions`. The links to I.1 resolve. V-06 records the construction in the Euclidean model. The independent task awaits learner trials. |
| E · Implemented | [EU4–EU6](foundations.md#findings) | `foundations/postulate-1` and `on-the-sphere` distinguish existence and uniqueness. `in-the-disk` starts with the equivalent parallel rule and says why the geometry of the sphere also breaks a retained assumption. | The disk test checks the initial two lines, a crossing at A, a duplicate at D and a diameter. V-15 states what the model must preserve for the independence argument. |
| F · Implemented | [Space sources](space.md#reproducible-checks), [Foundations sources](foundations.md#reproducible-checks) | Historical claims were narrowed or sourced as recorded below. | Source and register IDs resolve in the lesson validation. |

### Source decisions

- **F-44, `space/euclids-road`.** Retain the strict statement of I.20 on Heath pp. 286–287. Omit the Epicurean anecdote from the revised passage and retain Heath's report in the register for audit.
- **F-46, `foundations/try-it`.** Heath, Introduction IX § 3, pp. 117–119, supports the discussion of premises and definitions. The activity now illustrates the need for shared starting rules and omits the named attribution to Aristotle.
- **F-01, `foundations/common-notions`.** Retain the qualified discussion of the fourth and fifth common notions. De Risi reviews the same question in the introduction and § 2 alongside Heath's commentary, pp. 221–225 and 232. [De Risi, Foundations of Science](https://doi.org/10.1007/s10699-020-09694-w)
- **F-58, `foundations/postulate-4`.** The 1899 German § 7 and the 1902 Townsend pp. 13–14 each give theorem 15. Heath, pp. 200–201, records Hilbert's assessment. The reader now sees the change of assumptions without the judgement about Euclid. [Hilbert, 1899, § 7](https://geometor.github.io/hilbert/grundlagen/chapter_01/sec_07/de.html)
- **F-13, `foundations/history`.** Retain Saccheri, Lambert and Beltrami with Heath's note pp. 202–220 and Cannon et al. § 1, pp. 60–62. The lesson drops the priority and dating claims about Gauss and the attribution to Playfair. The register keeps the older account. [Cannon et al., Hyperbolic Geometry](https://library.slmath.org/books/Book31/files/cannon.pdf)

## D01 · Author-selected figure positions

**Status:** Implemented as a pilot at `foundations/postulate-5` and `space/detour`. The fourth button in the postulate goes directly to the rounded case so it can be compared deliberately. The detour uses the same controls for the midpoint and the nearby position. Both scenes keep their original starting positions and free movement. Broad adoption awaits the check below. Related findings [EU2–EU3](foundations.md#findings) and [SP4, SP6](space.md#findings).

The Triangles repairs reuse the controls for three precise positions at `i1/critical-note` and `i16/on-the-sphere`. They compare the same construction at a boundary and on either side while keeping the point movable for exploration.

**Learner goal.** Reach an exact boundary case deliberately, then explain why a nearby case with the same displayed number behaves differently.

### Interaction

1. Keep the existing starting figure, drag and keyboard movement. Offer a compact group near the figure with the working Italian label “Prova tre casi”. Use “Meno di 180°”, “180°” and “Più di 180°”. Avoid revealing the meeting side in the labels.
2. Each selection applies a complete set of input positions for that example. The reader can move R immediately afterwards. Clear the selected indication on a free move. Keep focus on the initiating control and announce the change once.
3. Before a prediction, respect the section’s existing reveal rules. If the task is to predict the meeting side, show the outcome only after the learner answers or chooses to explore. Never block navigation.
4. Distinguish an off-screen intersection, exact parallelism and invalid input. When the displayed total rounds to 180° but the construction is on one side, give the direction of the difference in words. The diagram and text must still work without animation or colour.
5. Keep reset separate. It restores the authored starting state. Applying an example must leave unrelated sections, progress and the current address intact.

### Pilot fixtures

Use the unchanged P, Q and S from [the scene check](foundations.md#reproducible-checks). The last two rows are regression inputs only.

| R | Expected behaviour |
|---|---|
| (1, 0.3) | Sum below 180°, intersection on the right |
| (1, 1.5) | Exactly parallel by construction, no X |
| (1, 1.6) | Sum above 180°, intersection on the left even if outside the view |
| (1, 1.4999) | A two-decimal display can read 180.00°. The lines still intersect on the right. |
| (−2.5, 0) or (−1.5, 0) | Both project to (1, 0). The text explains the vertical movement restriction. |

### Implementation boundary

- First compare existing scene choices and point steps with the pilot. Point steps alone can remove nearby cases. Avoid duplicating an entire construction for each position.
- If new data are needed, describe named input positions with stable IDs and localised labels in lesson data. Validate referenced movable points, constraints and complete states. Keep construction evaluation and geometric classification in the engine. Derive intersections and angle relations from geometry before formatting. Never infer exact equality from a displayed string.
- Reuse the reader’s scene state and movement validation. Keep interface labels in `src/strings.ts`. If a schema change is justified, update generated schemas and the author guide together. No new progress or analytics fields are needed.

**Adoption check.** Try the near-parallel and parallel cases in either order. Ask why an invisible X does not settle the question. Compare the number of hints and whether the learner can resume free exploration. Extend only if the controls help reach the intended configuration without giving away the reasoning or crowding the drawing. Other candidates include a stop on a segment versus its extension, an outside altitude and a point inside, on or outside a taxi circumference.

## D02 · Make the role of a statement visible

**Status:** Implemented as an editorial pilot in `foundations/definitions`, the existing proof of I.1 and the distinction between observations and I.20 in `space`. The prose uses the existing reference roles, which avoids introducing a second label or schema. Adoption across other proofs awaits the unaided task and the I.32 reading. Related findings [EU1, EU4, EU5, EU7](foundations.md#findings) and [SP3](space.md#findings).

**Learner goal.** Explain what a statement entitles the reader to do and what still requires justification. A correct label alone is insufficient.

### Interaction and content

Use a short typographic label beside the relevant sentence or existing citation. Keep the sentence readable without opening a panel. Reuse an existing citation when it already identifies the role. Avoid a second badge, a permanent legend and extra colours. Test text alone before considering redundant symbols.

| Working Italian label | Example and location | Question for the learner |
|---|---|---|
| Definizione | Equal radii, `i1/proof/radii-a` | Why do these lengths agree? |
| Postulato | Drawing the first circle, `i1/proof/circle-a` | What construction is permitted? |
| Nozione comune | Equal to the same segment, `i1/proof/conclusion` | Which equality follows? |
| Teorema | I.20 in `space/euclids-road` | Under which assumptions is this proved? |
| Osservazione | Comparing displayed lengths in `space/detour` | What remains to prove beyond the examples? |
| Ipotesi aggiuntiva | Existence of a shared point, `i1/proof/intersection` | What did drawing two circles leave open? |

**Implementation boundary.** Start with the existing reference kinds (`def`, `post`, `cn`, `prop`, `thm`, `assume`) and citation rendering. Retain the distinct meanings of givens, choices and earlier steps. A step can cite multiple reasons. In I.1 the conclusion uses both a common notion and a definition. Classify each use in context. A measured observation must never be promoted to a theorem. Test an editorial label for observations before adding a new schema field. Keep the same wording in Consulta, proof steps and citation panels.

**Adoption check.** Hide the labels during the independent two-circle task. Ask which claim needs extra justification and why. Repeat with a new example, such as comparing adjacent right angles versus right angles in different rooms. Keep the treatment only if the learner can explain the distinction. Check a dense I.32 proof step for repetition before extending it.

## Shared verification and handoff

For each prototype compare the existing reader and the trial in all three layouts at 375 × 812 and 1366 × 768. Check both themes, greyscale, keyboard, touch, reduced motion, focus after redraw, reset, direct links and back navigation. Verify that controls remain reachable and predictions stay meaningful. Use the project checks in [AGENTS.md](../../../AGENTS.md). Record skipped checks explicitly.

Return a short before-and-after example, a reproducible test or screenshot, outstanding limitations and the proposed decision. Keep untested hypotheses marked as such. Add later proposals below with new IDs so older links and implementation notes remain usable.

The Foundations implementation passed the project checks with 554 tests. The Triangles pass checked all 49 lessons, 559 tests and the production build. The Parallels pass checked types, lint, formatting, all 49 lessons, 564 tests and the production build. Pythagoras passed the project checks, all 49 lessons, 573 tests and the production build. Its dependency map now includes I.32 as the nearest prerequisite for I.47 together with measuring. The direct links to the parallel criteria remain available through the citations.

The local preview timed out during those four passes. Goniometry passed the project checks, all 49 lessons, 582 tests and the production build. Its local preview was reachable. Four revised sections fit horizontally at both reference sizes in the three layout settings. Live checks also covered the coordinate half step by keyboard and pointer, the 60° reveal, the signed −45° reading, both rounded replies and the wave sliders. The wider layout and theme matrix, physical touch, assistive technology and learner adoption remain open.
