# Lesson sheets of I.1 and I.32

A design exercise for the `lesson-format` spike (M0.5): one common sheet, filled in for two lessons that differ as much as possible. I.1 is a construction met at levels 2–3; I.32 crosses all four levels and three spaces. Both sheets were written from the prototype, the [principles](principles.md) and Heath (1908). The spike must show that one data format can hold both, as they are written here.

Section and step identifiers are in English, the same in every language. The prototype used Italian ones (`dato`, `cerchio-a`, `prolungamento`…); they are not kept, because no address of the prototype was ever shared. References such as F-04 or V-03 point to the register of checked facts, kept for now in the maintainer's notes (where it will live is an open question in the [design document](design.md#open-questions)).

The texts quoted in the tables are drafts of the Italian lesson, translated here to explain the sheet; the lesson text itself will be written and checked in Italian.

## The common sheet

| Field | What it holds |
|---|---|
| **Identity and goal** | Stable identifier, title, Euclid's proposition if any, the competence the reader can practise. |
| **Text to look up** | One or more entries with a title, a short definition or statement, conditions of validity, synonyms, source and target section. "Consulta" and the section show the same text. |
| **Sections and levels** | Sections with an identifier and a suggested level. The order links situation, action, figure, result and return to the concrete. Every section can be reached directly. |
| **Citations and sources** | References readable where they are needed. They tell apart a given of the problem, a definition, an earlier result, an extra assumption and a bibliographic source. |
| **Figures and interactions** | For every scene: geometric model, given and derived objects, movable points, admitted configurations and the response to a degenerate case. A lesson may use different scenes for exploring and for proving. |
| **Proof steps** | Identifier, visible objects and marks, action, essential reason, references, optional further reading and relevant measurements. Every step holds the whole visual state to open. |
| **Checking the sheet** | Cases to try, check of sources and mathematical correctness, state of the editorial review. |

## I.1 · Constructing an equilateral triangle

**Identity.** `i1`, Book I, proposition 1. Euclidean plane. Goal at level 2: recognise how two circles determine the third vertex. Goal at level 3: justify separately the existence of a common vertex and the equality of the sides.

### Text to look up

| Entry | Essential text | Target |
|---|---|---|
| **Equilateral triangle** | A triangle whose three sides all have the same length. | `i1/statement`. Heath, Book I, definition 20, p. 153. |
| **Proposition I.1** | On a given segment with distinct endpoints, in the Euclidean plane, an equilateral triangle can be constructed. | `i1/statement`. Heath, Book I, I.1, pp. 241–242. |

Search terms: *triangolo equilatero* (equilateral triangle), *lati uguali* (equal sides), *I.1*, *costruzione* (construction). Register entries F-02 and F-04.

### Suggested path

| Section | Level | Content |
|---|---|---|
| **Situation** (`situation`) | 2 | You have already fixed a strip of wood as the base of a triangular frame. Where do you put the tip if the three sides must be equally long? It is an activity proposed by Elements. |
| **Try it** (`try-it`) | 2 | Use a string as long as the base to find the points at the right distance from each end. Before using the second end, predict where the common point could be. |
| **From the object to the drawing** (`to-the-drawing`) | 2 | A and B stand for the ends of the base. Each circle gathers the possible positions at distance AB from its centre. Drag A or B and watch the intersections move. |
| **Statement** (`statement`) | 2 | Definition and proposition readable directly. The proof opens on request. |
| **Why it holds** (`proof`) | 3 | The construction in steps, the reason for the equalities and Euclid's references. |
| **Where you meet it again** (`again`) | 2 | Back to the frame. If you must mount it on the other side of the base, look for the position reflected across AB. |
| **Critical note** (`critical-note`) | 3 | Heath points out the assumption that the circles meet. A separate scene varies the distance between the centres of two circles of equal radius and shows when they meet. |

**Figure of the construction.** A and B are movable and distinct. `cA` is the circle with centre A through B. `cB` is the circle with centre B through A. C is one of the two intersections, chosen on the left side of the direction from A to B. This convention stays geometric if the view is rotated. The exploration figure may show the second intersection too. In the proof reader, AC and BC depend on C. If a movement would bring A and B together, the last valid configuration is kept.

### Proof

Every row lists the objects visible in the scene. The names of the segments imply that their endpoints are visible.

| Step | Figure and marks | Action and reason | Reference |
|---|---|---|---|
| **1 · Given** (`given`) | AB. | Start from a segment with distinct endpoints. Its length will be the length of each side. | Given of the problem in I.1. |
| **2 · Circle with centre A** (`circle-a`) | AB, `cA`. | Draw the circle with centre A and radius AB. On it lie the positions at the required distance from A. | Postulate 3. |
| **3 · Circle with centre B** (`circle-b`) | AB, `cA`, `cB`. | Draw the circle with centre B and radius BA. The two circles express the two constraints on the vertex. | Postulate 3. AB and BA denote the length of the same segment. |
| **4 · Intersection** (`intersection`) | AB, `cA`, `cB`, C highlighted. | Choose a common point. C satisfies both constraints. | Existence of the common point, assumed by Euclid. Heath, commentary on I.1, pp. 242–243, F-05. |
| **5 · Join the sides** (`sides`) | AB, `cA`, `cB`, AC, BC. | Join A and B to C. The triangle is constructed; now the equalities are justified. | Postulate 1. |
| **6 · Radii of A** (`radii-a`) | AB, `cA`, `cB`, AC, BC. AB and AC carry the same tick. | AC = AB because they are radii of the same circle with centre A. | Definition 15. |
| **7 · Radii of B** (`radii-b`) | AB, `cA`, `cB`, AC, BC. AB, AC and BC carry the same tick. | BC = BA because they are radii of the same circle with centre B. BA has the same measure as AB. | Definition 15 and step 6 for the equality already established. |
| **8 · Conclusion** (`conclusion`) | AB, `cA`, `cB`, AC, BC. The three sides carry the same tick and the triangular region is highlighted. | AC and BC are equal to the same length AB, so they are equal to each other. The triangle is equilateral. | Common notion 1 and definition 20. |

**Citations and checks.** Definition 15 explains the use of the radii. The commentary on I.1 tells apart the existence of the common point from the proof that the solutions are exactly two, a question Heath refers to I.7 and III.10. In steps 6–8 the current lengths may be shown and their equalities checked. For testing: vary the direction and length of AB, jump straight to step 6 and check that colour and tick apply only to AB and AC. Register entries F-04, F-05 and V-03.

## I.32 · The sum of the angles of a triangle

> **As built (December 15, 2026, M2 step 2.5).** The [lesson](../content/lessons/i32/lesson.yaml) follows this sheet, with a few changes: the missing angle has its own section before the proof; a section tells the Pythagorean proof, which is the paper corners drawn; the angles carry the letters α, β, γ and δ; the composition of adjacent angles rests on the choice of the branch (V-16) and C.N. 2.

**Identity.** `i32`, Book I, proposition 32. Goal at levels 1–2: link the three paper corners to a straight angle and use the result to find a missing angle. Goal at level 3: explain what the parallel through C is for. Goal at level 4: state in which geometry the sum of 180° holds.

### Text to look up

| Entry | Essential text | Target |
|---|---|---|
| **Sum of the angles of a triangle** | In the Euclidean plane, the sum of the interior angles of a non-degenerate triangle is 180°. | `i32/statement`. Heath, Book I, I.32, pp. 316–317. |
| **Exterior angle of a triangle** | In the Euclidean plane, if a side of a triangle is extended, the exterior angle equals the sum of the two interior and opposite angles. | `i32/statement`. Same proposition and source. |

Search terms: *somma degli angoli* (angle sum), *180°*, *angolo esterno* (exterior angle), *I.32*. Register entry F-34. The two statements can be found separately and open the same statement section.

### Suggested path

| Section | Level | Content |
|---|---|---|
| **Situation** (`situation`) | 1 | The three corners of a paper pennant. What shape do you get by putting them together with their vertices at one point? |
| **Try it** (`try-it`) | 1 | Predict the result, tear off the corners and place them together along the edge of a sheet. Repeat with another shape. Cutting may leave a gap. |
| **From the object to the drawing** (`to-the-drawing`) | 2 | Every corner corresponds to an angle. Move a vertex in the plane and read the figure measurements. |
| **Statement** (`statement`) | 2 | The two statements of the proposition, with the Euclidean plane named at once. |
| **Why it holds** (`proof`) | 3 | Read the proof of I.32 and open, if needed, the citations of I.13, I.29 and I.31. |
| **Sphere and disk** (`other-spaces`) | 4 | Compare the sum in the plane, in the Poincaré disk and on the sphere. For each model it is said how the sides are drawn and how the angles are read. |
| **Where you meet it again** (`again`) | 2 | On a new pennant the known angles are 50° and 65°. Work out the third and explain why it is 65°. |

**Scenes.** In the Euclidean drawing A, B and C move. With coincident or collinear vertices the reader shows "Triangolo degenere" (degenerate triangle) and suspends the measurements. The proof uses a Euclidean reference configuration: D lies beyond C on the extension of BC. Through C passes the parallel to AB, and E is chosen on its ray that enters the exterior angle ACD. The advanced comparison uses one figure per model and can be opened directly.

### Proof

In the rows below "ABC" means that the three vertices and the three sides are visible. The extension CD and the ray CE are auxiliary. The marks of the equalities already obtained are kept in the following steps.

| Step | Figure and marks | Action and reason | Reference |
|---|---|---|---|
| **1 · Extension** (`extension`) | ABC, CD. | Extend BC beyond C to D. The rays CB and CD are opposite and ACD is the exterior angle. | Postulate 2. |
| **2 · Parallel** (`parallel`) | ABC, CD, CE. | Draw through C the parallel to AB. Choose E on the branch inside ACD, which splits the exterior angle into ACE and ECD. | I.31 for constructing the parallel. Choice of the branch in the figure. |
| **3 · Alternate angles** (`alternate-angles`) | ABC, CD, CE. One arc on BAC and ACE. | AC cuts the two parallels. BAC and ACE are alternate interior angles, hence equal. | I.29, which uses the fifth postulate. |
| **4 · Second equality** (`corresponding-angles`) | ABC, CD, CE. One arc on BAC and ACE, two on ABC and ECD. | BD is the second transversal. The exterior angle ECD and the interior opposite angle ABC are equal. | I.29. |
| **5 · Exterior angle** (`exterior-angle`) | ABC, CD, CE. Both pairs stay marked. A wider arc spans ACD. | Add ACE and ECD to get ACD. Replace the two amplitudes with those of BAC and ABC. | Composition of adjacent angles and steps 2–4. |
| **6 · Sum** (`sum`) | ABC, CD, CE. The earlier marks stay. Three arcs on ACB. | Add ACB. ACD and ACB make a straight angle, so replacing ACD gives BAC + ABC + ACB = 180°. | I.13 and the result of step 5. Common notion 2 makes explicit the step of adding the same amplitude to both sides. |

**Sources and checks.** The sequence follows Heath, I.32, pp. 316–317. Common notion 2 is a citation added by the sheet to make the addition in the last steps explicit; in Heath's text the explicit citation at that point is I.13. The citations of I.13, I.29 and I.31 can be read in a short box. I.31 refers to I.23 and I.27. In the comparison between geometries the Euclidean case, the hyperbolic defect and the spherical excess are checked separately. Register entries F-09, F-34, V-02 and V-10.

## Consequences for the format

| Need | What the format must be able to represent |
|---|---|
| In I.1 one looks up a definition and a construction. In I.32 a single statement holds two searchable results. | Several lookup entries per lesson, each with an identifier, the shared text, the source and the section to open. Identifiers stable across languages. |
| I.1 starts from the construction, I.32 crosses four levels. Both have content that opens on request. | Suggested order, level per section and direct links. Activities and citations are sections with fields suited to their purpose. Only the proof needs the formal sequence of steps. |
| I.1 has a choice between intersections and an assumption to declare. I.32 cites three results and reuses equalities already obtained. | Distinct references for given, source, definition, result, assumption and earlier step. The existence assumption stays readable even when the numerical model produces C. |
| I.1 moves a dependent construction. I.32 goes from the movable triangle to the reference proof and then to three models. | Scene definitions separate from steps. Every scene declares its space, the dependencies between objects, the movable points and the behaviour in degenerate cases. |
| In I.1 the ticks extend to one side at a time. In I.32 several classes of equal angles live together with an angle highlighted for the current step. | Complete visual state per step. Visibility, highlighting and equality classes are distinct pieces of information. Marks belong to the class, with redundancy beyond colour. |
| Some equalities can be checked on the figure, while existence, hypotheses and the validity of the reasoning need their own justification. | Optional measurements with conditions of validity and an explicit outcome. The automatic check resolves identifiers, objects and sources and checks the declared measurements. Mathematical review judges the reason of every step. |

**For the spike.** Use the two sheets as test cases. Check that a search entry opens the relevant text, that one can enter a step directly and keep its visual state, and that a missing reference gives an understandable error. Then settle the syntax of the data, how geometric constraints are represented and the tolerance of the numerical checks.
