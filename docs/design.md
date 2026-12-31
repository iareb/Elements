# Elements — Design document

Started on December 13, 2026. This file is the source of the design; an Italian guide kept in step with it lives in the maintainer's notes. The binding rules for every lesson are in [principles.md](principles.md), the steps in [roadmap.md](roadmap.md).

> **Current plan (December 28, 2026).** M10 is built. [M10.5](roadmap.md#m105--consolidation) reviews the 49 lessons and resumes Trial 0 before M11.

> **Historical snapshot (December 15, 2026).** The design is closed and validated on a single-file prototype (outside the repo): the sample path on the angle sum of a triangle, the minimal map, the distinction between the first testable version and 1.0, and direct access to definitions and statements are approved. Trial 0 with learners is postponed. The repository was created on December 13, 2026; M0 (the skeleton) is done and the home page is online. M0.5 (the risk check) is done: four spikes, reports in `docs/spikes/`. M1 (the first reader) is built: lesson I.1 runs in the reader, with dragging, keyboard, addresses and "Consulta"; it is online and waits for the maintainer's reading of the lesson. M2 (the sample path) is planned in detail in the roadmap; all its steps are built (version 0.1): the engine computes scenes in the plane, the Poincaré disk and on the sphere, the reader draws them, the sphere as a hemisphere, sections can ask prediction and number questions, and the two foundations lessons and I.32, from torn paper to the comparison of plane, disk and sphere, are written and wait for the maintainer's reading. The home page shows the whole path, written or to come, and the reader's progress stays on the device.

## Overview and goals

**Elements** is an app to study and explore geometry, with a strong visual character. The name recalls Euclid's *Elements*, the text the path starts from.

What sets it apart:

- **Lessons written by us, not tools to use.** GeoGebra is a tool in which you build; videos (3Blue1Brown) cannot be navigated. Elements is a guided lesson in which the learner sets the pace.
- **Discrete steps, back and forth at any moment.** Every explanation with several stages is a sequence of states; one can move forward, back or jump.
- **Colour has a meaning.** This is Oliver Byrne's idea (1847, an edition of the *Elements* with coloured figures instead of letters): equal elements share a colour, which helps to follow the proof. For the project it is a core feature, not decoration.
- **Proof on request.** Statement and figure first, then a button opens the proof in steps.
- **A learning path, not a catalogue.** The app must help to *reason* geometrically: why a theorem matters, which concrete problem it comes from, where it shows up in everyday life.
- **A tool that fills real gaps** (December 13, 2026): the aim is to fill gaps that exist today in schools and reference textbooks, for learners of every age. So Euclid is respected but **not followed to the letter** when there is a better road (see [The study path](#the-study-path)); and before writing, the gaps that really exist are analysed, with sources.
- **Non-Euclidean geometries in depth.** The maintainer never really studied them and wants to understand them: the section is part of the first release, not an appendix.

**Fixed points**

- **Only geometry** (for now). Other branches of mathematics may come later; the lesson format stays open enough not to exclude them, but nothing is generalised before a second real case.
- **Audience: learners of every age** (decided December 13, 2026; before: high-school and university students). Since the levels of geometric thinking depend on instruction and not on age, the path is organised by **levels of competence**, not by school (see [the study path](#the-study-path)).
- **Real didactic value is a first-rank goal** (decided December 13, 2026): the app is not a catalogue of animated figures; it must teach how to reason in geometry.
- **Personal use and public open source.**
- **Language:** the whole app, not only the lessons, in Italian and in English (interface, "Consulta", citations, sources, messages, page titles; confirmed December 15, 2026). Italian comes first and is the focus for now; English arrives with version 1.0.
- **Binding didactic principles** (decided December 13, 2026), in [principles.md](principles.md): start from **everyday reality** and go **from concrete to abstract** (concrete → pictorial → abstract); the gaps found in the curricula become **requirements**; no skipped steps; only checked facts; Euclid respected but not followed to the letter. Every principle has a "how it is checked", and there is an end-of-work checklist for every lesson: the principles must be respected **during development**, not only declared.
- **Only true, checked facts** (decided December 13, 2026). The app contains only true, checked facts, with a source where needed: **nothing invented or written from memory**. For theorems and proofs **Heath is followed** (see [Sources and fact checking](#sources-and-fact-checking)).
- **Reference texts:** Heath (English translation of the *Elements*, 1908, with his commentary) for statements and proofs, Byrne as the visual model. Both in the public domain. The maintainer keeps a local copy of Heath (volumes I and II, PDF and text) outside the repo. Lesson text is written in our own words: Italian translations of the *Elements* are under copyright and are not copied.

## Requirements

### Functional

1. **Lesson in steps:** figure, caption, navigation forward/back/jump (arrows, swipe, step bar), animation between two steps.
2. **Semantic colour** with non-colour redundancy (see [colour](#colour-as-meaning)).
3. **Statement and proof on two levels,** the proof behind a button.
4. **Draggable points:** "try with your own triangle". The figure is recomputed and the property stays true; it shows why a proof is not a measurement.
5. **Clickable citations:** every step that uses an earlier result ("by I.4") opens it in a box. The dependency graph of the *Elements* becomes the map of the path.
6. **Path and map by levels of competence**, with prerequisites to consult, a suggested next section and visited sections marked. Every lesson and every section opens directly, in any order.
7. **Prediction questions** ("what do you think the angles add up to?") before the reveal, where it makes sense.
8. **Historical and everyday cards** for every lesson, with a source (see [anatomy](#anatomy-of-a-lesson)).
9. **Progress and bookmarks** on the device (localStorage), without an account; export and import of progress. Kept: the sections opened, bookmarks on sections and steps, the answers to the questions, the last place. Importing adds to what is there and never replaces it; a file that is not progress changes nothing. An address that no longer exists is kept but not shown.
10. **Language:** Italian and English, the whole app: interface, lessons, "Consulta", citations, "Fonti e verifiche" and messages. The language shown is one constant (`LANG` in `src/strings.ts`) until English arrives. Short texts in the data files (the label of a reference, where a source says something) are written per language, and `pnpm lessons` refuses one that lacks a language of `LANGUAGES`. Titles of cited books keep their own language. The register stays in English: the reader links it but does not show it.
11. **Layout chosen by the user.** *Side by side* is the default and below a certain width becomes *Figure on top*. *Figure on top* and *Classic* can also be chosen on a phone, in the panel of the topics. The choice is saved. At the reference resolutions, 1366 × 768 and 375 × 812, figure, controls and the essential justification of the step are visible together in all three layouts. Further reading and sources may scroll. The active tab stays visible in the bar.
12. **Adjustable view** (decided December 13, 2026, after the circles of I.1 were cut off): every figure in the plane has zoom (− +), "fit to figure" and panning by dragging the background; two fingers enlarge it and move it. The view **fits the construction by itself** on opening and after a point is moved; a manual change turns fitting off until "fit" is pressed. The grid always covers the whole view. No figure is cut in the default view.
13. **The whole path is visible** (hypothesis, from the prototype; built in M2 step 2.6, the card has the address its lesson will have): lessons planned but not yet written appear in the list labelled "coming soon" and open a **card** (what it is about, how it will be made, where to start). An entry that does not open without saying why is a defect.
14. **Quick lookup.** "Consulta" is reachable from the main bar on desktop and phone. It opens on the whole list, grouped in definitions, postulates, common notions and propositions (definitions under their topics, from points and lines to spaces, unless the reader sorts them by name or in Euclid's order; asked December 16, 2026) (asked by the maintainer on December 15, 2026), and typing filters it by term, synonym or proposition number; when no name matches, the texts are searched. The definition or statement is read directly in the list. Every entry leads to the exact section, which opens with the essential text highlighted. The same section is reachable from the lesson. Proof, activities and further reading are optional for whoever looks something up.
15. **Stable addresses** for every lesson, section and didactic step. A shared or reopened link shows the same step, and Back retraces the navigation. Identifiers are the same across languages and do not depend on the step's position.

**Consolidation before M11 (December 28, 2026).** The maintainer adopted [P12](principles.md#the-principles) after the Euler lesson needed a way to distinguish a point, a segment and a face before counting them. Every lesson review starts with a question: what can the learner do unaided after closing the lesson? The [M10.5 plan](roadmap.md#m105--consolidation) applies this to all 49 lessons. Its teaching choices remain hypotheses until tried.

The existing construction questions are joined by pilots where the reader supplies a missing reason, finds an error, constructs a counterexample or transfers a result to a new case. Feedback explains why an answer fails and leaves room to retry. The reader can skip any task. Optional routes reuse section addresses and levels. The numbered path and direct lookup remain available.

Try the link between words and figures in both directions. Picking a part can point back to its name, its place in a formula and the parts that meet it. Isolating it and replaying an operation should answer a specific question. Preserve the existing marks, keyboard access, reduced motion and a complete state at every address.

### Non-functional

- **Smooth on a phone**, with no installation, usable offline (PWA, at the end of the path).
- **Accessibility:** from the first usable reader, Tab selects points and arrows move them; focus stays on the point while redrawing and on the control when a citation opens. Captions are readable by screen readers. Resizable text, light and dark themes, `prefers-reduced-motion` and a colour-blind-safe palette are supported. The theme follows the system until the reader picks the other one, with the button at the end of the bar; picking the system's theme again goes back to following it.
- **Checkable content** (see [checking](#checking-and-development-with-agents)). Statements declared measurable have numerical checks. The interface calls them "Misure della figura" (figure measurements) and keeps the justification of the step visible. If points coincide or lie on one geodesic, the triangle is degenerate and the measures of angles and area are suspended with an explicit message.
- **Content separate from code,** so the engine can change without losing the lessons and contributors need not program.
- **No backend, no running costs:** a static site.
- **Clean rights:** no text copied from copyrighted sources; every historical card cites its source.
- **Checked facts and visible sources:** every section has a "Fonti e verifiche" (sources and checks) box saying where every fact comes from; facts are recorded in a register (see [Sources and fact checking](#sources-and-fact-checking)).

## Anatomy of a lesson

**Classifying figures (December 28, 2026, P6).** Use inclusive definitions in explanations, questions and Consulta. Every equilateral triangle has at least two equal sides. Every square satisfies both the rectangle and rhombus definitions. This lets a result about a family apply immediately to its special cases. Ask for exactly two equal sides when a task requires them. Where a historical definition changes the answer, identify the convention and cite it (F-02 and F-198). Exclusive usage persists in some books.

One graph of lessons made of **layers**. The study path suggests an order and the depth suited to the level of competence. Whoever looks something up can reach the definition or the statement directly; the essential text comes before figure and further reading.

**Order of the suggested path (concrete → pictorial → abstract, see [principles](principles.md), P1 and P2).** I.32 is the first sample lesson built in this order. The exploratory lessons of the prototype will be realigned when they are rewritten.

| # | Layer | Content | Phase |
|---|---|---|---|
| 1 | **Situation** | A real, everyday situation, recognisable at the lesson's level, with a question | concrete |
| 2 | **Try it** | An action before the explanation: predict, explore by dragging, or an activity with real objects (paper, string, a ruler…) | concrete → pictorial |
| 3 | **From the object to the drawing** | How the figure represents the situation: what is kept and what is thrown away | pictorial |
| 4 | **The idea in words** | Statement, with the draggable figure | abstract |
| 5 | **Why it holds** | Proof in steps (what / why / rests on), with semantic colour, on request | abstract |
| 6 | **Where you meet it again** | Back to reality: true applications; what builds on it ("used in" citations); history (*documented* or *tradition*, with a source) | abstract → concrete |
| 7 | **Going further** | "Euclid's road", critical note, rigour (Hilbert), generalisations, non-Euclidean "what if…?" | levels 3–4 |

At levels 1–2 layers 5 and 7 are lighter (reasoning on the drawing, without formal language); at levels 3–4 they weigh more. Sections always stay accessible in any order (decided).

**Depth of the texts.** The essential definition and statement are short, self-contained and visible at once. In the didactic sections the texts also explain why, and use paragraphs, subheadings and examples where they help. Every proof step shows the action and the essential reason with the figure. "Why? Go deeper" holds the extended justification. Every postulate says what it is for and, where checked, what changes in other spaces. Facts enter after the sources are checked. **An open explanation (December 24, 2026).** The maintainer found the texts too short, and about a third of the words behind "Approfondisci". Sections and steps can now have an explanation (`### explain`), always open under the essential text: what to look at, why this is done, the usual mistake, the tie with the steps around it. "Approfondisci" keeps only what is extra. The maintainer read the lesson on Pythagoras and approved tone and length, which are the measure for the others. That longer texts help is a *hypothesis* until it is tried with learners.

**History and legend.** Many anecdotes about ancient geometry are tradition, not documentation. Two examples checked in Heath (1908): that the Egyptians knew a 3-4-5 triangle is right-angled is, for him, only "probable"; the attribution to Thales of the theorem of the angle in a semicircle is "more than doubtful" (it comes from Pamphile, who lived about 700 years later, and is also told of Pythagoras). Every historical card has a **source** and a *documented / tradition* label; no anecdotes from memory. Heath wrote in 1908: history **also** needs modern sources.

**Everyday examples (hypotheses to check and ground):** Pythagoras and the builder's square or the diagonal of a screen; the angle sum and surveying by triangulation; the sphere and great-circle air routes, GPS; hyperbolic geometry and lettuce or coral, special relativity.

**Optional critical note.** Euclid's proofs have known gaps (in I.1 he takes for granted that the two circles meet; I.4 uses superposition without justifying it). The original proof is shown, which is the historical point, with a *critical note* that points at the gap and refers to modern rigour. It ties in well with the non-Euclidean part.

## The study path

> **Status (December 13, 2026).** Four levels of competence with free access, level 1 included, and "Euclid respected but not followed to the letter". The first map covers the angle sum. The protocol for the trial with learners is kept for when the trial resumes. The reference to the van Hiele levels is for orientation (secondary sources).

### Why the levels are of competence, not of school

The **van Hiele** model (Dina van Hiele-Geldof and Pierre van Hiele, doctoral theses at Utrecht, 1957) describes levels of geometric thinking: *visualisation*, *analysis*, *informal deduction*, *deduction* and *rigour* (numbering varies between sources, and the existence of the fifth level is doubted, by Pierre van Hiele too). The levels are **hierarchical and sequential** and, the decisive point for "every age", **depend on instruction, not on age**. Empirical studies (Burger and Shaughnessy, 1986) found the descriptions consistent but did not confirm that the levels are sharp, especially between analysis and informal deduction: they are a guide, not rigid boxes.

### The four levels of Elements (decided December 13, 2026)

| Level | What one does | Lessons (state) |
|---|---|---|
| **1 · Looking and recognising** | Figures, sides, angles, symmetries; measuring and comparing; discovering properties by moving figures. | I.32 introduces the level with paper triangles. The rest of the level is to be designed. |
| **2 · Understanding why** | Reasoning on the drawing in plain language. | I.32 links the paper to the draggable figure. The foundations lessons (space, postulates) underpin it. |
| **3 · Proving** | Proofs with explicit justifications and a critical note. | I.32, I.1 and Book I. |
| **4 · Rigour and beyond** | Modern axiomatics (Hilbert), non-Euclidean geometries and curvature. | The comparison in I.32 and N.1, then the non-Euclidean path. |

They are levels of *competence*: an adult who never studied geometry starts at level 1, a university student can jump to 3 or 4. The suggested level depends on what the learner can do, not on who they are.

### Euclid respected, not followed to the letter (decided December 13, 2026)

The didactic path need not follow the *Elements* slavishly, because Euclid sometimes takes a more convoluted road than children and teenagers need. **Euclid is respected, but not followed to the letter, when a better road exists.** Rules:

- **The path is organised by concepts and competences**, not by the order of the propositions. Euclid's propositions are landmarks and, at levels 3 and 4, the material of the proofs; they are not the outline.
- **Every departure from Euclid is declared and explained.** Lessons that depart have a section "Euclid's road" (from level 3) saying what Euclid does, where we follow him, where not and why. Respecting Euclid means crediting him with what is his, not copying his order.
- **The facts do not change.** For theorems and proofs the source is still Heath; a proof that is not Euclid's says so and has its own source (an author, or "our proof", with how it was checked).
- **Where Euclid is heavy for beginners** (examples checked in Heath): I.1 takes for granted that two circles meet, which requires the principle of continuity; I.4 uses superposition "with reluctance"; I.2 and I.3 exist because Postulate 3 does not allow carrying a distance elsewhere. For beginners these subtleties are an obstacle: at levels 1–2 one can start from something else (figures, measures, movements) and meet them again at levels 3–4 as critical notes.
- **That the different road is better is a hypothesis**, not a fact: it is assessed with trials with learners.

Consequence: the list I.1, I.4, I.5, … [confirmed for the first release](#lessons-for-the-first-release) remains the **material of levels 3 and 4**; the order in which one reaches those lessons, and level 1, are designed separately, in the concept map.

### Filling the gaps of schools and textbooks

The maintainer's goal (December 13, 2026): a learning tool that **fills gaps existing today in schools and reference textbooks**.

A list of gaps is a claim about the world and, like every fact in the app, needs a source: it is not written from memory. The method was a **gap analysis**:

1. **The maintainer's observations**: which gaps they met, as a student or as a reader.
2. **The official curricula**: what the Italian curricula provide for geometry in the first cycle (ages 6–14) and in upper secondary school, read and quoted precisely.
3. **Textbooks**: dropped as a detailed comparison (see the decision below).
4. **Didactic research**: known difficulties in learning geometry and proof, from sources.
5. **Trials with learners** (see [Trial 0](#trial-0)).

**The maintainer's three observations** remain the starting point for observing who uses the path:

1. little weight and little clarity given to **proofs**;
2. theorems studied **coldly and detachedly**, as if they mattered little to practical reality, when the opposite is true;
3. **poor visual clarity and skipped steps** in proofs.

**What the curricula say** (read on the official texts: the first-cycle guidelines of 2012, D.M. 254/2012, and of 2025, D.M. 221/2025; the *licei* guidelines of 2010, D.M. 211/2010; the Ministry's text of April 22, 2026 for the new *licei* guidelines, still in progress):

- **Proofs.** In the first cycle (2012 and 2025) no geometric objective asks to prove: one "knows" and "applies" Pythagoras (and Euclid's theorems). In the *licei* in force (2010) proof is named and valued, with no list of results to prove. The **2026 proposal** for the *licei* asks to "make the assumptions explicit" and "chain the steps rigorously", with a list of theorems to prove, and is in progress (not in force).
- **Reality.** The Ministry itself, in the 2025 guidelines, acknowledges the prejudice of a mathematics "detached from everyday reality" and says it must be countered. The curricula speak of reality mostly as the **application** of a theorem already given, not as its origin.
- **Visual clarity.** They speak of tools (straightedge, compass, software) and representations, but **no document says how to show the steps** of a proof: it is a gap *of method*.
- **Non-Euclidean geometries.** Absent from the documents in force (*licei* 2010; first cycle); present in the 2026 proposal.

**Interpretation:** the curricula support the approach of Elements. If the gap exists, it is probably in the **implementation** (textbooks, practice), and the specific contribution of Elements is the **how**: building the bridge between "applying" and "proving", showing every step with its justification, letting theorems arise from concrete problems.

**Decision (December 13, 2026): the gaps found in the curricula are part of what Elements must offer; a detailed comparison of textbooks is not needed; what matters is that the didactic principles are sound and respected during development.** So the textbook part is not done; the gaps become requirements (table "From gaps to requirements" in [principles.md](principles.md)); the principles become checkable rules. What remains is checking practice with **trials with a few learners**, the only way to know whether the product works.

### How the learner chooses

The learner is **always free** to choose lesson and section (decided). The app can **help**: an optional "where do I start?" (a few visual questions, no grade) suggesting a starting point; every lesson declares the level it needs; the "Try it" sections show whether the level is right. Guided paths (examples, to review): *from shape to proof* (levels 1→3), *Euclid in ten propositions* (3), *beyond Euclid* (4).

### Proposed didactic mechanisms (to validate, not declared effective)

- **Predict before seeing** ("Try it"), already in the prototype.
- **Steps with their "why"**: every step says what is done and why it may be done (already in the prototype, the "Why? Go deeper" line).
- **Proof by contradiction (hypothesis).** I.27 and I.29 try short prompts that distinguish the given, temporary supposition and contradiction. Test whether a reader can explain the same distinctions in a fresh case without the prompts. [D04](reviews/m10-5-a/implementation.md#d04-proof-by-contradiction)
- **From side to area and back (hypothesis).** I.47 names each side and its square and asks for the remaining area before taking the positive square root. Check both quantities and their units on a fresh diagram. [D05](reviews/m10-5-a/implementation.md#d05-from-side-to-area-and-back)
- **Position and turn (hypothesis).** The unit circle, wave graph and angle difference show what the endpoint retains and what a signed or accumulated turn adds. Test whether readers can recover the endpoint, the direction and the sign on a new example. [D06](reviews/m10-5-a/implementation.md#d06-position-and-turn)
- **Reference quantity in a ratio (hypothesis).** Name the quantity used as one unit and trace it through reversals and changes of numerator. The Similarity lessons pilot this with existing figures and prompts. Test unaided ratio order on a fresh scaling example before considering a dedicated control. [D07](reviews/m10-5-a/implementation.md#d07-which-quantity-is-the-reference)
- **Local angles on a curved surface (hypothesis).** Compare the direction of departure on the globe with the same directions on a face-on tangent plane. Test the symmetry explanation on a fresh pair of meridians and check whether learners can distinguish the angle at their feet from the angle at the sphere’s centre. [D09](reviews/m10-5-a/entering-curved-spaces.md#d09-local-angles)
- **Angles at an ideal boundary and at a crossing (hypothesis).** Compare the tangent directions at the rim, the 35° crossing and an intrinsic perpendicular in two charts. Test whether readers can locate the vertex and choose the correct lower ray when moving from I.29 to V. [D10](reviews/m10-5-a/disk-angles.md)
- **Common mistakes** per lesson (e.g. "a right angle looks right because it was drawn that way: the figure does not prove").
- **Comprehension questions**, not only things to watch: pick the missing step, find the mistake, complete the statement.
- **"Explain in your own words"**, optional.
- **Review**: a few questions, days apart, on the concepts seen (progress by *concepts*, not only by pages visited).
- **Prerequisite map** to understand what a lesson needs (already implicit in the dependency graph of the *Elements*).
- **Worked examples first, exercises later**, for the lower levels.

### Sample path and minimal map

The first path crosses all four levels with the **sum of the angles of a triangle**. The app opens on a home page from which one can start the path or look up results directly.

| Level | What the learner does | Concepts and citations |
|---|---|---|
| **1 · Looking and recognising** | Predicts what happens, cuts out a triangle and brings the three corners together. Repeats with a triangle of another shape. | Vertex, angle, straight angle. Paper is an exploration; the cut may leave a gap. |
| **2 · Understanding why** | Links each corner to the angle in the drawing. Changes the triangle's shape, reads the statement and uses the result to find a missing angle. | Measuring angles, passing to the figure, meaning of 180°. |
| **3 · Proving** | Follows Heath's proof of I.32. Can jump to a step or open a citation while reading. | Postulate 2 to extend BC; I.31 for the parallel; I.29 for the two equalities; I.13 for the straight angle. The citations state I.29's dependence on the fifth postulate and I.31's on I.23 and I.27. |
| **4 · Rigour and beyond** | Compares and changes triangles in the plane, in the disk and on the sphere. Explains in which model, and under which conditions, the result holds. | Geodesics, parallels, angular defect and excess. N.1 makes the three results and the definitions of the two non-Euclidean models available for lookup. |

A numerical test on a figure, a justification on the drawing and a proof are different moments. The path shows this difference and ends with a concrete case to apply the result to.

### Trial 0

**Status (December 28, 2026).** Trial 0 is planned for M10.5. No session has been recorded. Try the existing lesson before revising it, then use a fresh task to check the revision. Record what participants could explain independently and where help was needed. Conclusions apply to the observed group (P9).

When the trial resumes: use I.32 with a small group of people with different competences. For minors, the agreed condition on parental consent applies. Only behaviour and aggregate outcomes are recorded, with no personal data.

1. Ask for a prediction before bringing the corners together. After the activity, show a new triangle and ask whether the same result holds, and why.
2. Ask whoever opens the proof what the parallel through C is for. Record the steps where a hint or a citation is needed.
3. Ask to look up "equilateral triangle", "fifth postulate" or "angle sum" and read the essential text. Note the path taken and whether the person finds the answer directly. For level 4, ask to predict and explain why the result must be qualified by space.

The obstacles observed in the sample path or in direct access guide the next corrections. Results refer to the group observed.

### Language and accessibility

Each level has its own register and length (shorter sentences and simpler words at the lower levels); a **glossary** for the terms; an option for **text size**; touch targets large enough for children and for people with little precision. Trials with learners will tell what is really needed.

### Lesson 0: what a space is

The definition can be looked up from the foundations. In the sample path it is needed when moving from the plane to the other models.

- **Metric space.** A set of points with a distance defined for every pair. The distance is non-negative, is zero exactly for coincident points, is symmetric and satisfies the triangle inequality. Shortest paths and a canonical notion of angle need further conditions. In the lesson's models, geodesic segments and angles are studied according to each geometry.
- **Euclidean plane.** The plane ℝ² with Pythagoras' distance. It is a model of plane Euclidean geometry.
- **Taxicab, as further reading.** The distance is the sum of the horizontal and vertical displacements in absolute value. In a continuous plane, if both coordinates change, there are infinitely many shortest paths. In an idealised city where one turns only at crossings, shortest paths are finitely many. In the continuous plane the circle at a fixed distance from the centre is a rotated square.

The lesson (`content/lessons/space`, M2 step 2.4) starts from two distances between the same two places, along the streets and as the crow flies, and reaches the four rules of a metric space after the reader has compared a detour with the straight way. It closes by saying where it departs from Euclid: here the distance is a number and the triangle inequality a rule, while Book I compares segments without numbers and proves the inequality as I.20.

The engine's contract lists explicitly the operations each model supports.

## The look

Decided on December 15, 2026, after the maintainer asked for a nicer app. The model is the book Elements takes its colours from, Byrne's Euclid of 1847: paper, ink, a book face, solid shapes.

- **Type.** EB Garamond (SIL Open Font License) for titles, statements and the letters of the figures, served with the site, Latin only. Greek letters and subscripts come from the next face of the stack, where δ and x₁ are easier to tell. The text to read stays in the device's own face.
- **Grounds.** The page is paper (or ink-blue night), figures and cards are sheets lying on it. Tests check that every line of a figure keeps 3:1 and every text 4.5:1 on each ground, in both themes.
- **Angles are shapes.** The slice of an angle is filled, faint, in the colour of its class; the arcs over it stay the clear mark.
- **Drawings.** The home page opens on the Pythagorean proof of I.32: the three angles come together along a straight edge. Every lesson, written or to come, has a small drawing (`src/art/Glyph.tsx`). Colour keeps its meaning there too: in the drawing of I.47 the two parts of the large square have the colours of the squares they equal.
- **Ornament never borrows the colours of equality.** Buttons and marks of level use ink; links and progress use the link colour.

## Colour as meaning

- **Colour with marks = equality.** Elements with the same measure (equal angles, congruent sides) share a colour. In every lesson colours are assigned by equivalence classes declared in the lesson file.
- **Colour without marks = the part the text speaks of (December 27, 2026).** With equality as the only meaning, 83 of 337 figures had three or more parts named in the text and all in ink; the maintainer found them hard to follow. A second set of three colours, violet, gold and rose, now tells such parts apart, and ties together what goes together: a side and the angle in front of it, the two segments of a ratio. Never one of the colours of equality, and never with ticks, arcs or patterns, so who sees few colours is not misled. The three are as far from one another, in every simulated vision, as the three classes are. Some are close to a class for who does not see red or green, and there the marks decide. In the text the name has a double underline, thin so that it keeps clear of the next line. Under the figure a measure wears the colour of its part, and in a formula each name has its own; there the name is written, and needs no underline. The sine is always violet, the cosine gold and the tangent rose, on the circle, in a wave and in a triangle. 82 figures use it or show their angles in the colours of the proof that follows; the rest stay in ink, because nothing there is compared, because they have three classes already, or because the colour would give an answer away. How to choose is in [content/README.md](../content/README.md#telling-the-parts-apart). That it helps who learns is a hypothesis.
- **Fixed roles across the app** (hypothesis): *given*, *constructed*, *auxiliary* (dashed grey), *conclusion* (highlighted). The palette spike settled auxiliary (dashed, grey) and highlighted (wider, on a halo); given and constructed are drawn in ink until a lesson needs them told apart.
- **Projections (M9).** A projection changes lengths and angles, so a side and its image are not equal and never carry ticks or arcs. They share one of the three colours without marks, which already mean the part the text speaks of; the names tell them apart, AB and A′B′. Until December 27, 2026 this was planned as an exception, with a mark of its own: the second set of colours made it unnecessary.
- **Non-colour redundancy:** ticks on congruent segments, single/double/triple arcs on equal angles, a pattern on equal areas (oblique lines, dots, waves). The figure reads in black and white or with colour blindness.
- **One palette,** defined in a single file (`src/palette/palette.ts`), with light and dark themes. Settled by the [palette spike](spikes/palette.md) (December 14, 2026): **three equality classes per kind, vermillion, blue and bluish green from the Okabe–Ito set**, with one, two and three marks. They stay apart in both themes for protanopes, deuteranopes and tritanopes, no worse than the closest pairs of the Okabe–Ito set itself; in grey only the marks tell them apart. Orange, sky blue, yellow and reddish purple are under 3:1 on the light background and are not used for lines. A segment class and an angle class may share a colour: ticks and arcs tell the kinds apart (a hypothesis to check with learners). Highlighting uses no colour: wider, on a halo of the background.
- **Names in the text (December 24, 2026).** The maintainer asked for a visual tie between the text and the figure; it was tried on I.47 and then taken to every lesson. A name in the text (`BD`, `ABD`, α, a², "quadrato su AB") wears a colour only if its part has one in the figure, with an underline that tells the class without colour (straight, dotted, wavy). To ask *which part is this*, the reader touches the name, or rests the mouse on it: the part is drawn wider, on a halo, in the colour it already has; an area gets its outline. A letter written in two angles lights both. One name at a time, forgotten in the next step. As text the class colours are mixed with 30% ink, to reach 4.5:1. Names are found in the texts (`src/engine/lesson/names.ts`), so the lesson files need no markup, only the rules in [content/README.md](../content/README.md#how-long-a-text-is). Step 4 of I.47 now colours the two pairs of equal sides instead of the triangles: they are the reason. That it helps who learns is a hypothesis, not tested yet.
- The same scheme holds in 2D (SVG) and 3D (materials). In 3D, settled by the [sphere-r3f spike](spikes/sphere-r3f.md): no tone mapping (`flat`), so the palette's hex colours reach the screen exactly; Lambert materials; no shade on the sphere in the light theme, where any shade takes bluish green under 3:1, and at most 25% darker at the rim in the dark theme.

## The lesson format

Lessons are data: construction and steps in YAML/JSON validated by a schema, text in Markdown, one file per language. The same definition or statement feeds "Consulta" and the lesson page. References to terms, sections and steps use stable identifiers.

Every **step is a complete state** (what is visible, what is highlighted, which colour), not an event to apply. Forward, back and jump are trivial, and animation is only the interpolation between two states.

**Three animations (planned on December 25, 2026; the first is built).** Until now a part of a figure can only slide or turn into its place, in about a second (`arrive`). The maintainer asked for richer and interactive ones, for proofs and constructions. They come in this order:

1. **A step that unrolls** (roadmap, 8.3a). A step can be split into acts, each a complete state like the step itself, which is the last of them. Between one act and the next, lines grow from an end, circles are swept as by a compass, areas appear, parts move as they do today. A bar under the figure runs through them: the finger goes forward, back and stops anywhere, and a button plays them. Built on December 27, 2026 (`acts` in a lesson, see [content/README.md](../content/README.md)): each act has a line of text, shown over the bar; the arrow keys go from act to act. Three steps of I.47 have it, and the proofs of VI.2 and VI.4.
2. **A point of view that turns** (9.1), for figures in space: by hand, or because the step needs it. It can slide into the eye of a projection, where the scene becomes the flat drawing.
3. **A construction the reader makes** (9.6): the reader chooses what to draw, and the app answers.

What holds for all three: the address is still that of the step, and opening it shows the whole step, not its beginning; the text can be read without playing anything; whoever prefers less motion goes from act to act with no movement between; everything works from the keyboard; what is measured on the way is true of the figure drawn at that moment. That they help who learns is a hypothesis.

Every proof step states the action, the reason and what it rests on. A step may declare measurable statements (*claims*, for example `∠ABC = ∠DEF`). Tests try valid configurations and edge cases, including coincident or collinear points; references are resolved separately. Review checks the mathematical justification.

The [lesson sheets of I.1 and I.32](lesson-sheets.md), written on a common template, are the two cases the `lesson-format` spike (M0.5) must represent. What they showed:

| Need | What the format must represent |
|---|---|
| In I.1 one looks up a definition and a construction. In I.32 one statement holds two results to search for. | Several lookup entries per lesson, each with an identifier, the shared text, the source and the section to open. Identifiers stable across languages. |
| I.1 starts from the construction, I.32 crosses four levels. Both have content that opens on request. | Suggested order, level per section and direct links. Activities and citations are sections with fields suited to their purpose. Only the proof needs the formal sequence of steps. |
| I.1 has a choice between intersections and an assumption to declare. I.32 cites three results and reuses equalities already obtained. | Distinct references for given, source, definition, result, assumption and earlier step. The existence assumption stays readable even when the numerical model produces C. |
| I.1 moves a dependent construction. I.32 goes from the movable triangle to the reference proof and then to three models. | Scene definitions separate from steps. Every scene declares its space, the dependencies between objects, the movable points and the behaviour in degenerate cases. |
| In I.1 the ticks extend to one side at a time. In I.32 several classes of equal angles live together with an angle highlighted for the current step. | Complete visual state per step. Visibility, highlighting and equality classes are distinct pieces of information. Marks belong to the class, with redundancy beyond colour. |
| Some equalities can be checked on the figure, while existence, hypotheses and the validity of the reasoning need their own justification. | Optional measurements with conditions of validity and an explicit outcome. The automatic check resolves identifiers, objects and sources and checks the declared measurements. Mathematical review judges the reason of every step. |

**Settled by the spike (December 13, 2026, [report](spikes/lesson-format.md)).** Every lesson is a folder with `lesson.yaml` (structure, the same in every language) and one Markdown file per language (`it.md`: one block per entry, section and step, opened by `## <kind> <id>`). What a step can cite from Euclid lives in `references.yaml`, with its source and page, and its short text in `references.<lang>.md`; the bibliography in `sources.yaml`. The shape is written once in zod, which gives the types, the checks and a JSON Schema for editor hints; the content is checked when the site is built (a Vite plugin, `scripts/content-plugin.ts`, gives it to the app as `virtual:content`), so the reader's browser receives checked data only, without zod or the YAML parser. The fragment below is the construction and part of the proof of I.1 as written in the spike.

```yaml
id: i1
euclid: prop.I.1
givens: [segment]
assumptions:
  circles-meet:
    sources: [{ source: heath-1908-1, at: 'commentary on I.1, pp. 242–243', register: F-05 }]
scenes:
  construction:
    space: euclidean
    points:
      A: { at: [-1, 0], movable: true }
      B: { at: [1, 0], movable: true }
    objects:
      AB: { segment: [A, B], role: given }
      cA: { circle: { center: A, through: B } }
      cB: { circle: { center: B, through: A } }
      C: { intersection: [cA, cB], pick: { left-of: [A, B] } }
      AC: { segment: [A, C] }
      BC: { segment: [B, C] }
    degenerate:
      - when: { coincident: [A, B] }
        response: keep-last-valid
sections:
  - id: proof
    kind: proof
    level: 3
    scene: construction
    steps:
      - { id: given, show: [AB], refs: [given.segment] }
      - { id: circle-a, show: [AB, cA], refs: [post.3] }
      - id: intersection
        show: [AB, cA, cB, C]
        highlight: [C]
        refs: [assume.circles-meet]
      - id: radii-a
        show: [AB, cA, cB, AC, BC]
        equal: [[AB, AC]]
        refs: [def.15]
        measure:
          - equal: [AB, AC]
```

**Questions (M2, step 2.3).** A section can ask questions before its explanation: "predict, then look" with options, or a number to work out, possibly measured on the figure the reader has in front of them, so that "find the missing angle" asks about the triangle just dragged, in the plane or in another model. A question can keep the figure hidden until it is answered. The format is described in [content/README.md](../content/README.md#questions).

**Movement (M3, step 3.1).** A state can say that an object comes into its place from where another is. The movement only shows where the thing comes from: the state is complete without it, and nothing is proved by it. A figure that keeps its shape slides and turns as a whole, in every space; one turned over is folded, as a page seen from above.

**Touching the answer (M3, step 3.2).** A question can be answered in the figure. What can be touched has room for a finger, is reached with the keyboard, and is named for a screen reader without giving the answer away.

**What comes before, what comes after (M3, step 3.11).** The first section of a lesson lists the lessons its proofs rest on, with the results cited; the last one lists where it is used. The home page draws the same ties as a map: each lesson stands under those it needs, and a line that other lines already imply is left out. Pointing at a lesson lights up all that comes before it. Everything is computed from the citations of the steps, so it cannot drift from the proofs. A lesson that no proof cites, like the one on symmetries, is not on the map.

**Names above figures (December 18, 2026).** Where a section shows several figures side by side, a word above each says what it is: acute, right, obtuse; equilateral, isosceles, scalene; square, rhombus, parallelogram. They are words of the language, in the language file, unlike the notation in the figure. A name that a question asks for waits for the answer, and then corrects it (the maintainer, December 18, 2026).

**One path, in stages (December 18, 2026).** The home page shows the lessons once, as one numbered way in short stages, the themes of the catalogue: first steps, foundations, three stages of Book I, the sphere, and those to come. Each lesson says after which numbers it comes, the nearest lessons its proofs rest on, and the next one not seen whole is marked. The map of what rests on what stays, folded under the path: shown first, it confused who opened the app for the first time (the maintainer, December 18, 2026). The catalogue must put every lesson after those it rests on, or `pnpm lessons` refuses it.

**The list of topics (M7, step 7.1).** The home page had grown to almost eight screens, and a lesson had to be looked for by scrolling. "Argomenti" lists every lesson under its stage, with a field that filters by title, stage or proposition number, and a link that asks "Consulta" the same. The stage of the lesson open now is unfolded. On the home page, from 80rem of width, it stays on the right; elsewhere a button in the bar opens it from the right, over the text, because a column always there would take room from the figure. On a phone it fills the screen, and the theme button moves into it, since the bar has no room for both. Asked for by the maintainer on December 25, 2026.

**A card for each stage (December 25, 2026).** With thirty-one lessons the path took nine screens of the home page. Now each stage is a card, with the drawings of its lessons, a line on what it is about and a bar with a part for each lesson; the cards stand under five areas: the basics, Euclid's proofs, figures and numbers, other spaces, what comes later. A card opens the page of its stage, `#/tappa/<theme>`, with the lessons in order as they were on the home page. The bar of a lesson names its stage, and leads there. Who comes back finds "Resume" as the first button. The four levels come after the path, since the lessons are what most readers look for. On a phone the picture is small beside the name, so that the first stage is whole on the first screen; tried on a real phone, three flicks reach the end of the cards. Asked for by the maintainer on December 25, 2026.

**A lesson under a finger (December 25, 2026).** All the pages of the lessons were opened on a real phone, and four things changed. The swipe between sections never worked in Chrome on Android, which keeps a sideways gesture for itself: the text now claims it at its first move, unless a row that scrolls, a slider or an enlarged page needs it. Where the targets of two points overlap, the nearer one moves, not the one drawn last. Two fingers enlarge a figure, and what is between them stays there; − and + remain, for whoever has one finger or a keyboard. The bar of a lesson on a phone shows its title, on two lines at most, and the figure of I.1 alone leads home; the layout is chosen in the panel of the topics, where side by side and the figure on top are one choice, being the same on a narrow screen. Left as it is: "Avanti" is at the end of the text, often below the fold, since keeping it in sight would take room from the text.

**Axes, signs and waves (M7, step 7.2).** A length is never negative, so what has a sign is a coordinate, a difference or the value of a formula, shown under the figure as such and not beside a segment. The numbers of the axes are written over the lines of the figure, and the labels of the points keep off them. An angle can be counted all the way round, to the left, instead of being the smaller of two. A wave is always the height of something that turns: the figure says it with a point on a circle beside the curve, joined to it, and the two equal heights in one colour. Points can jump, to whole numbers or by 5°, so that the values a text speaks of can be found by hand; the claims are checked without the jumps. Several sliders stand side by side, to leave the height to the figure.

**Larger and smaller (M8, step 8.1; the mark approved by the maintainer on December 25, 2026).** A figure grows from a point by a factor under a slider, and the view holds it at its smallest and at its largest: if the view were fitted at each step, the figure would seem to stand still. Sides in proportion are not equal, so they have no colour and no ticks: beside a side is written how many times another it is, "× 2", or inside a figure how many times its area. The number is read off the figure and not off the slider: it follows the reader's hand, and in the hyperbolic plane, where there are no scale models, each side shows its own.

**The bar of the sections (M7, step 7.7).** The sections of a lesson were tabs in a row that scrolled sideways, and with thirteen or fifteen of them the row was hard to use. The bar is now one line that never scrolls: the section open now, with its place ("4 di 13"), an arrow to the one before and one to the one after, and a strip with a part for each section, those seen in the colour of progress. Its name unfolds the whole list, numbered, in two columns where they fit. Asked for by the maintainer on December 25, 2026.

**Starting from zero (M3, step 3.11).** The first button of the home page opens the first lesson of the path. Who knows the basics enters the sample lesson at the level of their choice, just below.

**One way on (M3, step 3.5).** A section ends with "Indietro" and "Avanti" only: the link that repeated the title of the next section said the same thing twice (the maintainer, December 16, 2026). The last section names the next lesson.

**One way in (M3, step 3.4).** On the home page each of the four levels has one link, to the first section of the sample lesson at that level. The first version listed every section and every other lesson: the maintainer found it confusing at first sight. Which levels a lesson touches is said on its own tile.

**Nothing before the answer (M3, step 3.3).** When a question keeps its figure hidden, what goes deeper waits with it, and the main text does not give the answer away. A letter in an angle never goes past a line of the figure: with no room inside, it is left out. The name of a point stays out of the angles marked there, or goes past their arcs (step 3.6).

**The globe (M4, steps 4.1 and 4.2).** On the sphere the figure is a globe that turns under the finger, the place touched staying under it; the arrows turn it once it has the focus. A drag on a point moves the point instead. What is behind shows through, faint and dotted, so that it never looks like a dashed auxiliary line, and a point there cannot be dragged until the globe is turned. A step can turn the globe to what it talks about, by the shortest way; "Adatta" brings it back there. The same scene can be drawn as a map: flat, with meridians and parallels evenly spaced straight lines, or central, where every great circle is a straight line. On the sphere lengths are written in degrees, the angle at the centre, and areas as a share of the whole sphere; on the Earth in kilometres and square kilometres, with coastlines from Natural Earth, downloaded only by figures of the Earth.

**Figures in space (M9, step 9.1).** Points, segments and flat sheets in space, drawn in SVG like the globe, without three.js. They turn as the bowl does, on a potter's wheel, and can be seen from straight above down to level with the floor. What a sheet hides is dotted; the rim of a sheet is thin and whole, because with a dashed rim nobody could tell it from something hidden. A scene can have an eye and a glass: with a button, or when a step asks for it, the view slides into the eye, and the scene in space becomes the flat drawing, so that one sees they are one thing. From the eye the glass hides nothing. A point is dragged on the sheet it is bound to, the only way a finger on a flat screen can say where in space it goes. The claims checked on random figures are points in a row and lines through one point; equal cross-ratios came with the lesson on four points in a row, as a formula on lengths. On the maintainer's phone (December 27, 2026) five scenes turn under the finger at about 90 frames a second, the longest frame 56 ms, the view slides into the eye, and a point follows the finger on its sheet. The most crowded scene, two lamps with their six rays, was at the limit there: it became two steps, one lamp at a time.

**The shadow of a circle (M9, step 9.5).** A circle can lie on a sheet in space, and a lamp throws its shadow on another sheet. The shadow is worked out ray by ray and cut at the rim of the sheet, since a parabola and a hyperbola go on without end; what is lit is filled. The rays can be drawn backwards too, and the hyperbola then has both its branches. The circle and its shadow share one tint, as a side and its image do. The figure is seen from the side the lamp is on, or the wall would hide it.

**A construction the reader makes (M9, step 9.6).** The last of the three animations, and a question like the others. Under the figure there are a straightedge and a compass: the reader picks two points, the app draws, and where the new line meets the others points appear, which can be picked in turn. One line says what came out: which points were born, whether a triangle was closed and which of its sides are equal. The app does not follow a script: any order and either side are right, moves that are not needed do no harm, and one can always be taken back. It is judged with the given points in several random places, so a triangle that only looks equilateral is not accepted; for the same reason the drawing follows when the given points are dragged, and stays right. What only served to get there is then dashed. "Mostrami" plays one way, a move at a time, and the answer then says that it was shown. A point is picked with a touch and moved with a drag. With the keyboard, Tab reaches the points and Enter picks them. Tried first on I.1; the straightedge alone serves two lessons, the fourth point in a row (9.7) and a sixth point of a circle rubbed out (9.8). There the point to find is already in the scene, unseen, and keeps its name; when the sixth point is found, the circle comes back and passes through it.

**A point that runs away (M9, step 9.7).** Where two lines meet can be as far as you like. The view follows such a point only while it is near the rest, and since 9.7 also what is drawn as far as it: before, a segment that ended there made the figure tiny.

**Mirrors one after the other (M10, step 10.1).** A mirror takes any line of the scene's space, and a mirror after a mirror needs nothing new: each image is an object like the others. In the hyperbolic plane the line can go through a point at infinity. The image travels to its place as in every step that moves. A line can carry its name, written at the end farther from the middle of the figure, clear of the rest. Of two marked angles at one corner, one inside the other, the wider takes the outer arc. Two sliders were added, for the angle between two mirrors and for an angle α.

**What a construction starts from and what it leaves (M10, step 10.4).** The reader can pick every point shown, also one the scene has built, like the middle of a radius. When the construction has come out, the points that no move used and no one looked for go away: the pentagon leaves more than twenty of them.

**Six crossings in the map (M10, step 10.4).** The pentagon rests on I.5, I.47 and VI.4, far from one another, and no order found draws the map with fewer than six crossings; there were three. The citations are those the proof uses, so the limit of the test moved, not the citations.

**Solids with flat faces (M10, step 10.5).** A solid is a list of corners; its faces are found from them, and only the picture frame, which has a hole, is written face by face. Its faces are sheets like the others, so what they hide is dotted. It opens into a net: each face hangs from a side of another, and turns about it by a part of the angle between them. It blows up as if lit from inside: every point goes out to the sphere, and edges become arcs of great circles. A closed solid keeps the view still while it turns; what is open fills the view it has.

**Faces around a corner (M10, step 10.5).** A fan is some equal regular polygons around a point, flat or folded. It folds only when the angles make less than 360°: the figure itself shows why six triangles stay a floor. The angles and their sum are written under it, in the colour of the faces.

**Counting is a claim (M10, step 10.7).** Corners, edges and faces are counted from the solid, and what V − E + F gives is checked like a measure. The proof is on the sphere of M4, with the corners of a cube, and rests on the area of a triangle, now a reference of its own (`thm.girard`).

**Taking the cube apart.** Before counting, the reader separates the points, segments and squares with a slider. V, E and F pick out the three kinds in the figure. Violet, gold and rose follow them into the counts and the arithmetic. The hypothesis is that separating the pieces helps a reader distinguish a corner from a whole edge and a face from its boundary.

**Four maps of the hyperbolic plane (M5, step 5.1).** The same scene can be drawn on the Poincaré disk, on the Klein disk, on the half-plane or on the hyperboloid, the surface the engine keeps its points on. A button changes the map, and a point moved on one is moved on all: it is one plane, not four figures. The hyperboloid is a bowl that turns as on a potter's wheel, with the finger or the arrows, and never leans or shows its underside. It opens seen from 48° up, where the shape is clear and nothing is hidden; its rim is just above the figure, and it fills the screen more than other figures do: on a phone the first version was half as large and the triangle on it squashed (the maintainer, December 19, 2026). The same paper, circles about the centre and lines through it, can lie under the figure on every map, so that what each map stretches is seen at once.

**At infinity (M5, step 5.2).** A line of the hyperbolic plane ends at two points that are not in the plane: they are drawn on the edge of the map as open dots. The engine keeps each as a direction, not as a point very far away, so the angle a line makes toward it is exact. A segment toward one has no length, and `pnpm lessons` refuses to measure it. Horocycles and equidistants are curves of their own, to which a point can be bound. An area is written as the defect, in degrees, beside the angles it is missing from.

**Round figures on a low screen (December 19, 2026).** Where a figure has little height, as on a phone, a globe, a disk or the bowl uses all of it: the buttons of the view stand in a column beside it, and the names keep out of their corner. On the maintainer's phone globes and disks are about a quarter wider than before. The maintainer saw that they were too small; no measure had said so. Since December 27, 2026 every other low figure may do the same: when a step opens, the buttons go beside it if that leaves it larger, and above it if not, and they stay there while a point is dragged. At the size of the maintainer's phone 108 of 221 figures are larger, up to half as much again; 11 are up to 7% smaller, because the names needed the room.

**Links between lessons (M4, step 4.6).** A text can open another place of the app, `[words](#/lesson/section)`, and `pnpm lessons` refuses a link that leads nowhere. The lessons written before M4 open the three on the sphere from their sections about it, in the part that goes deeper, so the essential text stays as short.

**Several spaces (M2, step 2.5).** A section can compare scenes with the same names in different spaces. The reader shows one at a time, with a button and a short text for each, and each scene has its own claims: in I.32 the sum is 180° in the plane, less in the disk, more on the sphere.

**Places and citations (M2, step 2.4).** Every lesson declares its place in the list. A reference names the lesson and the section that explain it, so a citation opens exactly there; in "Consulta" a reference whose section an entry already opens is not listed twice, and results come with the exact term first. A measure either claims something, which is checked on random figures, or only shows values. A section or a step can write mathematical notation beside a segment, inside an angle or after the name of a point, such as |x₂ − x₁| and (x₁, y₁) in the Euclidean plane or α, β and γ in I.32, where equal angles share their letter as they share their colour; on the screen each text looks for a place clear of lines and of the others, and one beside a segment is left out when there is none.

## Spaces and the `Space` abstraction

A lesson does not say "draw an SVG line", it says "the line through A and B". The **space** (plane, sphere, hyperbolic disk) decides how to compute it; the space's **renderer** decides how to draw it. One lesson format serves every geometry, and the same construction (for example I.1) can be run again in another space to see what breaks.

Operations a `Space` provides (settled by the [`space-contract` spike](spikes/space-contract.md), December 14, 2026; the contract is `src/engine/space/space.ts`):

| Operation | Notes |
|---|---|
| distance between two points | the base of everything |
| geodesic (line, ray, segment) between two points | sampled for drawing |
| angle between two geodesics at a point | |
| circle (centre, radius) | |
| intersections (line-line, line-circle, circle-circle) | on the sphere and the hyperboloid lines and circles are both plane sections of the surface, so one routine serves both spaces |
| isometries (moving a figure without deforming it) | 3×3 matrices in every space: homogeneous in the plane, orthogonal on the sphere, Lorentz on the hyperboloid |
| projection to the screen or the 3D scene | for drawing only |

Since M9 space itself keeps the contract too (`src/engine/space/solid.ts`), with what the lessons need: distances, angles, lines that meet, and a slide in place of the matrices. Circles and turns refuse to work.

**Postulate 2 and different spaces.** On the sphere a line is a great circle: *unbounded* but not *infinite* (finite length). A concrete example of how the same postulate reads differently.

## Non-Euclidean geometries

Level 4 explores non-Euclidean geometries in depth. The sample path offers a first visual comparison, accessible also from the earlier levels.

### Cost of rendering (assessment of December 13, 2026)

| What | How it is drawn | Cost | Risk |
|---|---|---|---|
| Euclidean plane | SVG | low | none |
| Poincaré disk (then Klein and half-plane) | SVG; "lines" are circular arcs perpendicular to the boundary; angles are true (conformal model) | medium-low | numerical precision near the boundary; heavy tilings (canvas or shader) |
| Sphere | SVG, turned by a rotation (decided December 16, 2026; three.js until then) | medium-low | smoothness on the phone, to be measured in step 4.1 |
| Hyperboloid and projections to the models | SVG, a bowl turned as the globe is (decided December 18, 2026) | medium | there is no complete hyperbolic plane in R³ (Hilbert's theorem): that is why models are needed |
| Parallel transport, surfaces of changing curvature | R3F + computation, after 1.0 (M6 stays in SVG, decided December 24, 2026) | medium-high | the most abstract part |
| The `Space` abstraction | plain TypeScript | medium | the main risk |

Notes:

- **The sphere in SVG.** Until December 16, 2026 the choice was three.js: clipping the hidden hemisphere seemed to cost as much as learning it. M2 then wrote that clipping for the fixed hemisphere, and a [trial](spikes/globe-svg.md) showed the same renderer turning the globe for about 1 kB, with ticks, patterns, keyboard and touch answers already there. So the sphere stays in SVG (the maintainer, December 16, 2026), and three.js is left for solids and curved surfaces, loaded only by the lessons that use it. The [sphere-r3f spike](spikes/sphere-r3f.md) (December 14, 2026) confirmed it on the maintainer's phone: a draggable triangle on a turning sphere ran at the display's 90 Hz, and three.js with React Three Fiber weighs 247 kB compressed, in a file of its own.
- **Precision in the disk** is a matter of formulas, not of language. Points are kept in **hyperboloid** coordinates and isometries as Lorentz transformations, but distances and angles are computed with the **disk's** formulas (Möbius maps): from the hyperboloid's coordinates they lose precision twice as fast and fail at distance 20 from the centre. Within the drawn disk (up to R ≈ 7) every error stays under 1e-10; the area matches the angular defect and Girard's excess within 1e-6 against an integration that uses no angles ([spike report](spikes/space-contract.md)).
- **Hyperbolic tilings** with infinite detail near the boundary: a **fragment shader (GLSL)** draws them pixel by pixel; to be assessed as a spike after the basics.
- **Order of work:** first the disk (cheap and rewarding), then the sphere, then the models and curvature.

### Extended path

1. **The fifth postulate:** why it was troubling, the attempts to prove it, equivalent statements (Playfair, the angle sum).
2. **Lines on a surface:** geodesics; the sphere and air routes.
3. **Spherical geometry:** triangles with angle sum above 180°, Girard's formula, no parallels; which of Euclid's propositions fail and why. Parallel transport as later further reading.
4. **Hyperbolic geometry:** Gauss, Bolyai, Lobachevsky; the models (Klein, Poincaré disk, half-plane, hyperboloid); triangles with angle sum below 180°, area as defect, asymptotic and ultraparallel lines, congruence by equality of the three angles. Interactive tilings after 1.0.
5. **Curvature:** the link between Gaussian curvature, area and angle sum. The general Gauss–Bonnet proof comes after 1.0.
6. **Why they are consistent:** the models of Beltrami, Klein and Poincaré show that hyperbolic geometry is as consistent as Euclidean geometry.
7. **Where they are used:** GPS, cosmology, relativity.

**Toward calculus** (chosen by the maintainer on December 24, 2026): a second branch of the path, beside the spaces. Coordinates, the circle and waves; then similar triangles and trigonometry; then slopes and graphs; after them calculus, told with figures. It keeps the question of the app, what holds in which space: the sine as a ratio of two sides belongs to the plane of Euclid alone. The lessons are in the [roadmap](roadmap.md#toward-calculus).

### The thread that ties everything

Propositions I.1–I.28 do not use the fifth postulate; I.29 is the first that needs it (checked in Heath). It is where the path forks: *"what stays true if I drop the fifth?"*. Not all the earlier propositions survive everywhere: I.16 (the exterior angle) stays true in hyperbolic geometry and fails in spherical geometry, where lines have finite length. To be told in the lessons.

## Technology stack

Decided on December 13, 2026, after weighing alternatives.

| Area | Choice | Why |
|---|---|---|
| Platform | **Web app**, PWA at the end | no installation, works on desktop, tablet and phone, hosted for free on GitHub Pages; needs neither file access nor native features |
| Language and build | **TypeScript + Vite** | types, tests and instant feedback; an unmatched web ecosystem for text with formulas, accessibility, SVG and 3D |
| Interface | **React** | the maintainer wants to learn it; its "interface = function of state" model matches steps as complete states |
| 2D | **SVG**, a thin layer of our own | sharp at every zoom, styled with CSS, accessible; steps + colour are the heart of the product and a library would fight them |
| 3D | **three.js** with React Three Fiber | curvature; loaded only where needed, not used yet. The figures in space of M9 are drawn in SVG |
| Formulas | **KaTeX** | M10.5 pilot on a fraction in an existing lesson. Keep notation in content, rendering in the reader, fonts local and formulas accessible. Check the effect on loading and the links between symbols and figures before extending it. |
| Tests | **Vitest** | numerical checks of the claims |
| Content | **YAML/JSON + Markdown**, validated by a schema | replaceable engine, contributions without code |

### Alternatives weighed and dropped (December 13, 2026)

| Alternative | Why not |
|---|---|
| Flutter | weak mathematical text and accessibility on the web, poor 3D, heavy bundle |
| Godot, Unity, Bevy | great for 3D, poor for text and accessibility; heavy web export |
| Rust → WASM for the engine | JS and Rust doubles are identical; the numerical risk is in the representation. **Kept in reserve:** if a spike shows a problem, the module behind `Space` is rewritten |
| Python in the browser (Pyodide), Manim, Jupyter | Pyodide weighs about 10 MB and starts slowly; Manim makes videos, not navigable lessons. Python stays useful *outside* the app to explore formulas |
| Elm, ReScript, PureScript, Kotlin/JS | much smaller ecosystem (R3F, KaTeX, examples), no real gain |
| Embedded GeoGebra or Desmos | licences not compatible with a public open-source project; our model is not theirs |
| Svelte, Solid, Vue | taste more than performance; React chosen to learn it |

**Technologies in reserve, to assess with spikes:** WebGPU (not needed today), GLSL shaders for tilings, Rust/WASM kernels.

## Architecture

Four layers, with sharp borders:

1. **Content:** YAML/JSON and Markdown files per language. No logic.
2. **Engine:** the `Space`s, the construction evaluator, the state of each step, the checking of claims. Plain TypeScript, **without React**: it is tested from the command line.
3. **Renderers:** SVG for the plane, the sphere, the disk, Klein, the half-plane and the hyperboloid; R3F for surfaces of changing curvature, after 1.0; shaders later. All read the state of a step and the palette.
4. **Interface (React):** lesson, map and paths, citations, i18n, progress.

The borders make every choice reversible: the engine can be rewritten without touching the content, a renderer changed without touching the engine.

## Checking and development with agents

The code is written by Claude Code; the maintainer does not know the stack and validates **behaviour**. So every technical choice is a hypothesis until a spike or a test confirms it with a number or something one can look at.

- **Numerical tests of the claims:** measurable `claims` are checked on valid figures, edge cases and repeatable configurations. The lesson review checks the justification and the source.
- **Tests of the spaces:** area of a spherical triangle = angular excess (Girard), hyperbolic area = π − angle sum, closure of constructions, isometries that preserve distances.
- **Visual checks:** a checklist to look at, later snapshot tests.
- **The mathematics** stays checkable by the maintainer: the steps of a proof read as text, without reading code.
- **English translation:** written after the Italian has settled, so as not to multiply corrections; a native reader is needed before release, because the maintainer cannot validate it.

## Sources and fact checking

**Rule (December 13, 2026).** Only what is **true and checked** enters the app, with a source where needed. Nothing is written from memory, and nothing is invented. For theorems and proofs **Heath is followed**; the local copy (volumes I and II, scanned PDF and OCR text) stays in the maintainer's notes and does not enter the public repo. Every fact a lesson uses is recorded in a register of checks (facts F-xx, computations V-xx): `content/register.yaml` in the repo (decided on December 14, 2026), so that every source a lesson cites can be read next to it. A lesson's citations point to its entries, and `pnpm lessons` fails on an entry that does not exist. Entries move into the repo with the lessons that use them; the rest of the register stays in the maintainer's notes until then.

**Hierarchy of sources.**

1. **Statements and proofs:** Heath's text (1908), paraphrased in our own words.
2. **History and commentary:** Heath **and** a modern source: Heath wrote in 1908 and some of his statements are outdated (for example on what the Egyptians and Babylonians knew). Where the two differ, it is said.
3. **Primary sources** when they exist in a reliable translation (for example Herodotus on Perseus).
4. **Modern geometry** (chosen December 15, 2026): **A. Petrunin, *Euclidean plane and its relatives*** ([arXiv:1302.1630](https://arxiv.org/abs/1302.1630), version 25, July 7, 2025), a university textbook that builds the Euclidean plane on metric spaces, then the plane without the fifth postulate, the hyperbolic plane and the sphere. It is the source for what Euclid does not have: the metric space (Def. 1.1, p. 10), the taxicab distance (p. 11), the defect, the disk model, the area of a spherical triangle. It is under CC BY-SA 4.0 and the lessons under CC BY 4.0: facts are cited and written in our own words, and no passage or figure is adapted. Two Italian texts support it: R. Dossena, *Le geometrie non euclidee* (slides, 2017), for the history, the statements equivalent to the fifth postulate and the Italian terms; C. Sopio and C. Villani, *Elementi di Topologia* (2017/2018), as a second check on metric spaces only, since they are students' notes that warn of possible mistakes. Neither states a licence, so nothing is copied from them. For hyperbolic geometry (chosen December 18, 2026): J. W. Cannon, W. J. Floyd, R. Kenyon and W. R. Parry, *Hyperbolic Geometry*, in *Flavors of Geometry* (MSRI Publications 31, Cambridge University Press, 1997), free to read from the publisher's library: the five models and the maps between them, the history, the name. All rights reserved: facts are cited, nothing is copied.
   **Axiomatics:** **D. Hilbert, *The Foundations of Geometry*** (translated by E. J. Townsend, 1902; read on December 15, 2026), a primary source: the five groups of axioms, the proof that right angles are all equal (Theorem 15), I.4 taken almost whole as an axiom, the independence of the axiom of parallels. Facts are cited, nothing is copied.
5. **Wikipedia and the like** help to orient oneself and to cross-check, **never as the only source** of a fact that ends up in the app (marked ⚠️ in the register).
6. **Mathematical facts:** checked by a computation or an argument, and recorded.

**Procedure for every lesson.**

1. List the factual statements (dates, attributions, "Euclid uses X in Y", "holds in space Z").
2. Check each one: on Heath's text (proposition or section of the commentary, with page), on a modern source, or by a computation.
3. Record the outcome in the register (ID, state ✅ checked / ⚠️ with reservations / ⏳ to check).
4. Put the references in the section's "Fonti e verifiche" box.
5. If a fact cannot be checked, **it is not written**, or it is written explicitly as *tradition* with the source that reports it.
6. At every change of the text, check again the facts it touches.

**In the code (hypothesis).** The lesson schema requires, for every section containing facts, a `sources` field (references), and a test fails if it is missing. The mathematical `claims` of the steps are already checked numerically.

**Limits.** The OCR text contains recognition errors: to quote, check on the PDF. Heath's pages are cited only where they were read on the scan.

## Repository and distribution

**Decided on December 13, 2026** (same approach as the maintainer's other projects):

- Public repository `iareb/Elements`, created on December 13, 2026, **outside Google Drive** (with React and `node_modules`, syncing Drive would be slow).
- Code, comments, technical documentation, commit messages and the development interface in **English**. An Italian guide and a development diary stay in the maintainer's notes, kept in step with this file, which is the source of the design.
- Code licence **MIT**. Content (text and figures of the lessons, `content/`) under **CC BY 4.0**, decided on December 14, 2026: anyone may reuse and adapt it, also in class and in print, with attribution.
- Static site on GitHub Pages, published by CI at every push to `main`; an installable app only as a PWA.
- The prototype (a throwaway HTML file) stays in the maintainer's notes; the engine's tests run on made-up data, not on the prototype.

### The PWA

A PWA is a website with a manifest and a service worker. The user gains: **installation** (icon, a window without the browser bar), **offline use** (files stay in a cache), **automatic updates**, all without a store. Limits: on iPhone installation is manual ("Add to Home Screen"); Safari may delete the data of a site not used for a week (apps added to the Home Screen are better protected; to check again at release); progress stays on one device. It costs little with a Vite plugin and comes at the end of the path.

## Roadmap and open questions

### The prototype

A single HTML file in plain JavaScript, throwaway, outside the repo. It works locally without dependencies. It holds the two foundations chapters (what a space is; the Euclidean space and the postulates), I.1, I.32 and N.1 (the triangle in the plane, the disk and the sphere), plus the "coming soon" cards. The home page offers I.32 from the concrete and "Consulta" for direct access. I.1 remains the reference for colours, ticks, citations and the adaptive view. In the spherical comparison a fixed hemisphere shows triangles one can change; the rotating globe will be assessed with the 3D spike.

Checked on the prototype: all sections and cards open in the three layouts at 1366 × 768 and 375 × 812; emulated touch, moving a point with the arrow keys, focus on citations, direct lookup; the degenerate-triangle message in the three spaces; the area of a hyperbolic triangle computed by numerical integration matches π minus the angle sum.

### From the prototype to the real project

The milestones, step by step, are in [roadmap.md](roadmap.md): M0 skeleton, M0.5 risk check (lesson format, `Space` contract, sphere with R3F, palette), M1 first reader with I.1, M2 the sample path, M3 Book I and levels 1–2, M4 sphere, M5 hyperbolic geometry, M6 fifth postulate and curvature, M7 the circle and waves, M8 similar shapes and trigonometry, M9 projective geometry, M10 transformations and solids, M10.5 consolidation, M11 radians, polar coordinates and slopes, M12 triangles and loci, M13 quadrilaterals and circles, M14 analytic geometry and conics, M15 English, PWA and polish.

The sample path needs a minimal disk and sphere already in M2 (a triangle and its angles, enough for the comparison in I.32); M4 and M5 complete those spaces. In M2 the sphere is a fixed hemisphere drawn in SVG, as in the prototype, with the renderer of the plane and the disk (decided on December 14, 2026); in M4 the same renderer turns it (decided on December 16, 2026). (Decided on December 13, 2026, when the roadmap was written: earlier, the sphere came only in M4, after the first testable version that already needed it.)

**First testable version (0.1, end of M2).** The complete sample path crosses the four levels in Italian, from paper to the comparison between plane, disk and sphere. It includes quick lookup, citations and shareable addresses. The map may show the rest of the catalogue as "coming soon" cards.

**Extending the geometry path (December 28, 2026).** The M11 plan explains Cartesian coordinates again on the same chart before introducing polar coordinates to everyone on the suggested path. The [proposed M12–M14 lessons](roadmap.md#completing-the-geometry-path) connect elementary constructions to equations. A triangle centre gives a reason to find every point satisfying a condition. The same question leads to circles and conics. M9 supplies a second view through projection. The hypothesis is that moving between these descriptions helps learners recognise one curve in a new setting. Development order leaves M11 intact. Reading order inserts the elementary material earlier, after its prerequisites. M15 gives the expanded Italian path time for review before translation.

**Version 1.0.** Italian and English. Agreed catalogue, four levels and a non-Euclidean exploration with the fifth postulate, geodesics, parallels, triangles, area and an explanation of the link with curvature. Parallel transport as a lesson of its own, the general Gauss–Bonnet proof and interactive tilings follow in later releases. The basic use is individual study. Shareable addresses also serve in class. A projector mode may be assessed after the first release.

### Lessons for the first release

Confirmed on December 13, 2026.

- **Foundations:** lesson 0 (space), Euclidean space, definitions and common notions, the five postulates.
- **Levels 1–2:** the sample path is the first content. The list of further lessons follows the extended map.
- **Book I:** I.1, I.4 (with the note on superposition), I.5 (the *pons asinorum*), I.15, I.16, I.27–I.29 (parallels), I.32 (angle sum), I.47 and I.48 (Pythagoras and its converse).
- **Others:** Thales' theorem on the angle in a semicircle (III.31).
- **Non-Euclidean:** fifth postulate, geodesics, parallels, triangles, area and an introduction to curvature. The map also shows the later further reading.

### Open questions

- **Extending levels 1–2:** answered for M3 (December 15, 2026): figures and their parts, symmetries, measuring and areas, each before the theorem it prepares (I.4, I.5, I.47). Which language registers to try stays open.
- **Suggested starting point:** answered in M3 (step 3.11) with "Parti da zero", beside the four levels. To be tried with learners.
- **Exercises:** M3 introduced touch answers and M9 added constructions. M10.5 pilots reasoning tasks with feedback.
- **Syncing progress:** assess whether export and import cover moving between devices.

**Points to keep in mind during development**

- **External review:** a sample reading planned for M10.5 by a teacher and, for the advanced part, by a mathematician. A "report a mistake" channel can lead to the repository's issues (the "Content error" form).
- **Minors and personal data:** progress only on the device, with no account or tracking. Check the applicable requirements before release.
- **Accessibility of reading:** resizable text, a readable typeface, short sentences at the lower levels; assess reading aloud with people.
- **Images and materials:** original illustrations or freely licensed ones with attribution, activities with common materials.
- **Sources for non-Euclidean geometry:** check specific sources for the sphere, hyperbolic geometry and curvature before writing the respective lessons.
