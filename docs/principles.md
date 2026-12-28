# Principles

Principles that guide **every** lesson and every development choice. They are binding: `AGENTS.md` and `CLAUDE.md` point here, so whoever develops (Claude Code included) has them in front of them at every step. Those marked **decided** were decided by the maintainer; those marked **proposed** await confirmation.

A principle that cannot be checked is not respected: so each one says **how it is checked**.

## The principles

| # | Principle | State | How it is checked |
|---|---|---|---|
| **P1** | **The study path starts from reality, above all everyday reality.** A recognisable situation gives rise to the mathematical question. Historical attributions, if any, follow P5. | decided | The study entry offers a situation and a question suited to the level. Whoever comes from "Consulta" finds the text they are looking for at once. |
| **P2** | **From concrete to abstract along the suggested path.** Situation and action → figure or model → statement and reasoning → back to the concrete. Every step up in abstraction is explicit. | decided | The suggested order follows the sequence and every lesson returns to a real case. Definition and statement can be opened directly at any moment. |
| **P3** | **The gaps found in the curricula are requirements of Elements** (gap analysis, part 1): build the bridge between "applying" and "proving"; reality as the *origin* of the theorem, not only as an application downstream; all steps visible; non-Euclidean geometries; explicit levels. | decided | Table "From gaps to requirements" below: every row has at least one lesson or feature that realises it. |
| **P4** | **No skipped steps.** Every proof step says *what is done*, *why it may be done* and *what it rests on* (postulate, definition, common notion, given, earlier result or assumption). | decided | Automatic check of fields, references and declared numerical claims. Mathematical review of the justification. Numerical readings are labelled "Misure della figura" (figure measurements). |
| **P5** | **Only true, checked facts, with a source.** Theorems and proofs follow Heath; nothing from memory. | decided | Register of checked facts; a "Fonti e verifiche" (sources and checks) box in every section; a test on the `sources` field. |
| **P6** | **Euclid respected, not followed to the letter.** The path follows concepts and competences; every departure from Euclid is declared and explained; the facts do not change. Use inclusive definitions throughout. Explain historical exclusions where they affect the reading. | decided | A section "Euclid's road" (from level 3) in the lessons that depart from him; a list of departures in the register. |
| **P7** | **Four levels of competence** (looking and recognising; understanding why; proving; rigour and beyond), with **complete freedom** to choose lesson and section. The suggested level is a help, not a constraint. | decided | Every lesson declares its level; no lesson is locked. |
| **P8** | **Visual clarity.** Semantic colour with ticks or other marks. Figure, controls and the essential reason of the step stay together. Details may scroll. | decided | Checked in the three layouts at 1366 × 768 and 375 × 812. The layout selector is visible and the active tab stays reachable. No figure is cut in the default view. |
| **P9** | **No claim of effectiveness without evidence.** Didactic choices are hypotheses until they are tried with learners. | proposed | Every new didactic choice is marked *hypothesis* in the design doc; the results of trials are recorded. |
| **P10** | **Respect for learners of every age.** A tone never childish nor judgemental; mistakes are part of the path; no humiliating scores; no tracking and no accounts. | proposed | A style guide with examples; trials with people of different ages; no analytics code. |
| **P11** | **Definition or statement at a glance.** "Consulta" shows the essential text at once, with the conditions under which it holds. | decided | Search by term or proposition from desktop and phone, text readable in the result and at the top of the section reached. The two views use the same text. The proof opens on request. |
| **P12** | **Build the meaning of every new concept.** Before the suggested path asks a learner to use it, let them encounter the need for it, act on an example and connect what they see to the name, definition or formula. | decided (December 28, 2026) | For each concept, record the section where its meaning is built or link to the earlier one. Give a contrasting case where confusion is likely. Ask what the learner can now explain or do unaided on a fresh example. |

**Applying P12.** A learner should be able to point to a whole edge, distinguish it from either endpoint and say what the number E counts before using Euler’s formula. A learner comparing ramps should have a reason to divide rise by run before seeing the slope formula. The amount of explanation depends on the level. A short reminder and a direct link suffice for a familiar concept. Direct access through “Consulta” stays immediate (P11). A reviewer checks the sequence. A trial checks what a learner actually understands.

## How they are enforced during development

1. **A mandatory lesson sheet.** The lesson data format (schema) requires the fields the principles make necessary: *situation* (P1), order of the sections (P2), for every step *what / why / rests on* (P4), *sources* (P5), *level* (P7). A lesson without them **fails the tests**.
2. **An end-of-work checklist** (below): no lesson counts as finished until it is ticked, and the ticks are recorded.
3. **Review passes.** Each lesson needs (a) the checklist and (b) the maintainer’s reading. For (c), M10.5 plans independent review of a sample by a teacher and, for advanced mathematics, a mathematician. Record the scope and outcome separately. A sample review covers only the passages reviewed.
4. **In the repo**, `CLAUDE.md` and `AGENTS.md` point to this file; automatic tests check what can be checked (schema fields, sources, numerical claims).
5. **Changing a principle** needs a decision of the maintainer, recorded with its date.

## Checklist for a finished lesson

1. The lesson opens with a **concrete, everyday situation** recognisable at its level (P1).
2. The order is **concrete → pictorial → abstract**, with no undeclared jumps (P2).
3. There is an **action** for the learner before the explanation (prediction, exploration by dragging, an activity with objects): not only reading (P2, P9).
4. Every proof step has **what, why and what it rests on**, and no step is left implicit (P4).
5. The **numerical claims** of the steps pass the check on random figures (P4).
6. Every fact has a **source** in the box; the register is up to date; Heath is followed for theorems and proofs (P5).
7. **Departures from Euclid** are declared and explained (P6).
8. **History** is marked *documented* or *tradition*, with a source (P5).
9. There is a **return to reality** ("where you meet it again"), with a real example, not a decorative one (P2).
10. The **level** is declared and the text is written in its register (P7, P10).
11. **Colours and ticks** are consistent with the palette. In the three layouts, figure, controls and essential explanation fit one screen at the reference resolutions (P8).
12. **Accessibility**: points movable from the keyboard, focus kept on points and citations, captions readable by screen readers, resizable text.
13. The **English text** was written after the Italian was stable and reviewed by a native speaker (when due).
14. **Claims about didactic effectiveness**, if any, have evidence or are marked as hypotheses (P9).
15. "Consulta" and the lesson show **the same statement or definition**, with its conditions and a stable link (P11).
16. **New concepts have meaning before use** (P12). List the introductions or prerequisite links, the distinction a learner might miss and a task they can try independently. For older checklists, record this item on review in M10.5.

## From gaps to requirements

The gaps found in the Italian curricula (part 1 of the gap analysis, summarised in the [design document](design.md#filling-the-gaps-of-schools-and-textbooks)) become what Elements must offer:

| Gap in the curricula (checked) | What Elements must offer | Where it is realised |
|---|---|---|
| The passage from "applying a theorem" to "proving it" is not built | A **stepped path** from level 1 to level 3: first you use it, then you understand why it holds, then you prove it | Levels 1→3; layer "Why it holds" |
| Reality appears only as an application downstream | Reality as the **origin** of the theorem: every lesson starts from a concrete situation | P1, layer "Situation" |
| Nobody says how to show the steps | **Discrete steps**, navigable forward and back, each with "what / why / rests on" | P4, step reader |
| Non-Euclidean geometries are absent from the documents in force | An **in-depth path** (sphere, hyperbolic, curvature) | Level 4 |
| No explicit model of levels | Declared **levels of competence**, with freedom of choice | P7 |
| The 2026 proposal asks to "make the assumptions explicit" | Every step **cites what it rests on** (postulate, definition, common notion, result) | P4, clickable citations |
