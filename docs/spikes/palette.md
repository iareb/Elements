# Spike: palette

December 14, 2026. Branch `spike/palette` (never merged, deleted on December 27, 2026).

**Question.** Does the Okabe–Ito palette, with ticks and arcs, keep equality classes distinct in light and dark themes and under simulated colour blindness? One palette file for SVG and 3D.

**Answer: yes, for three classes, with two conditions.** Three colours of the set, vermillion, blue and bluish green, keep three classes apart in both themes for normal vision, protanopia, deuteranopia and tritanopia. Their weakest pair is no closer than the closest pairs inside the full Okabe–Ito set. The conditions:

- **Four of the seven colours cannot be lines on the light background.** Orange, sky blue, yellow and reddish purple have a contrast under 3:1 there.
- **In grey the three classes look alike.** The same holds very nearly for blue and bluish green with tritanopia. There, and in print, the marks (one, two, three ticks or arcs) are what tell the classes apart, as `design.md` already requires.

The palette is one file, `src/palette/palette.ts`. CSS reads it, and three.js can take its hex strings.

![The figures of I.1 and I.32, and the marks, in both themes and five visions](palette-sheet.svg)

## Sources

Nothing in the measurements comes from memory. Each formula and constant was copied from its source, and the code cites it.

| What | Source |
| --- | --- |
| The Okabe–Ito colours | M. Okabe and K. Ito, *Color Universal Design* (2002, revised 2008), https://jfly.uni-koeln.de/color/. The page shows the set only as an image (Fig. 16), so the values are those of R's `grDevices::palette.colors("Okabe-Ito")`, which cites the same page: `#E69F00 #56B4E9 #009E73 #F0E442 #0072B2 #D55E00 #CC79A7` |
| Contrast | WCAG 2.2, definitions of relative luminance and contrast ratio. Success criterion 1.4.11 asks for at least 3:1 for "graphical objects", and 1.4.1 forbids colour as the only means of telling things apart |
| Perceptual distance | Distance in Oklab (B. Ottosson, 2020), times 100. Its author gives no threshold for "different enough", so the spike uses a reference instead: the Okabe–Ito set itself |
| Protanopia, deuteranopia | Machado, Oliveira and Fernandes (2009), matrices at severity 1.0, applied to linear RGB as the DaltonLens review recommends |
| Tritanopia | Brettel, Viénot and Mollon (1997), built as DaltonLens-Python builds it: Smith–Pokorny cone model, anchors at 485 and 660 nm. DaltonLens calls Machado unreliable for tritanopia, and its authors did not test tritanopes |
| Achromatopsia | Luminance only: also how the figure looks printed in black and white |

**Checks of the code against the sources.** White on black gives 21:1. White sits at L = 1, a = b = 0 in Oklab. White and black stay unchanged in every simulation. Red and green come close for protanopes and deuteranopes but not for tritanopes. Simulating tritanopia twice changes almost nothing, as it should for a projection; a colour simulated just outside sRGB is clipped back in, which moves it by less than 1.

## The seven colours, as they are

| Colour | On the light background | On the dark background |
| --- | --- | --- |
| Orange `#E69F00` | 2.2 | 7.9 |
| Sky blue `#56B4E9` | 2.2 | 7.8 |
| Bluish green `#009E73` | 3.3 | 5.2 |
| Yellow `#F0E442` | 1.3 | 13.5 |
| Blue `#0072B2` | 5.0 | 3.5 |
| Vermillion `#D55E00` | 3.7 | 4.6 |
| Reddish purple `#CC79A7` | 2.9 | 5.8 |

The two backgrounds are `#fbfaf7` and `#17171a`, as in M0. The smallest distances between two colours of the set are 15.6 (normal vision), 9.6 (protanopia), 7.6 (deuteranopia), 8.4 (tritanopia) and 0.7 (achromatopsia). Okabe and Ito call the set unambiguous for colour-blind people, so these numbers are the spike's reference for "distinct".

## Choosing three

Each colour was first fitted to each theme: mixed with black (light theme) or white (dark theme), in linear light, until it reached 3.5:1, a margin over the 3:1 of WCAG. Then every set of three was ranked by its smallest distance over both themes and four visions.

- **No set of three does better than 7.8.** Tritanopia always leaves one weak pair: blue against sky blue or against bluish green.
- **Vermillion, blue and bluish green reach 7.5, and 17.7 for normal vision.** The sets that reach 7.8 use sky blue next to blue, and fall to 9.0 for normal vision. Most readers see colour normally, so their distance counted.
- **A fourth colour, for example for highlighting, brings the best set down to 5.7.** Highlighting therefore uses no colour (see below).

## The palette

| Role | Light | Dark | How it is drawn |
| --- | --- | --- | --- |
| Background | `#fbfaf7` | `#17171a` | |
| Sphere surface | `#f2f1ec` | `#202024` | under the figure in 3D |
| Ink | `#1d1d1f` | `#ececf0` | text, points, lines in no class |
| Construction | `#6e6e76` | `#8c8c94` | dashed |
| Class 1 | `#d55e00` vermillion | `#d55e00` | 1 tick / 1 arc |
| Class 2 | `#0072b2` blue | `#1975b3` blue, 1% white | 2 ticks / 2 arcs |
| Class 3 | `#00986f` bluish green, 8% black | `#009e73` | 3 ticks / 3 arcs |
| Highlight | (no colour) | (no colour) | twice as wide, on a halo of the background 4 times as wide |

**Contrast of the figure.**

| | Ink | Construction | Class 1 | Class 2 | Class 3 |
| --- | --- | --- | --- | --- | --- |
| Light, on the background | 16.1 | 4.8 | 3.7 | 5.0 | 3.5 |
| Light, on the sphere | 14.9 | 4.5 | 3.4 | 4.6 | 3.2 |
| Dark, on the background | 15.2 | 5.4 | 4.6 | 3.6 | 5.2 |
| Dark, on the sphere | 13.8 | 4.9 | 4.2 | 3.3 | 4.7 |

**Smallest distance between two of the three classes.**

| Vision | Light | Dark | The pair |
| --- | --- | --- | --- |
| Normal | 17.7 | 18.0 | blue – bluish green |
| Protanopia | 11.5 | 13.0 | vermillion – bluish green |
| Deuteranopia | 11.5 | 11.0 | vermillion – bluish green |
| Tritanopia | **7.5** | 8.5 | blue – bluish green |
| Achromatopsia | 1.3 | 3.1 | vermillion – bluish green |

**What the sheet shows.**

- **Protanopia and deuteranopia:** vermillion turns olive and bluish green a greyish khaki. They stay apart, the khaki being much paler.
- **Tritanopia:** blue and bluish green become two shades of teal that are hard to tell apart in thin arcs. The two arcs against three do it.
- **Grey:** only the marks work.
- **Construction lines** come close to bluish green for deuteranopes (4.2 in the dark theme). They are told apart by the dashes.

## A second set, for the parts (December 27, 2026)

Three more colours tell apart what is not equal: violet, gold and rose, `#7b2cbf #8a6500 #b0136b` in the light theme and `#9d5cff #c2a315 #ff8ac4` in the dark one. Measured with the same code: at least 4.0:1 on every ground; at least 7.4 from one another in every vision but grey, the bound of the classes; at least 12 from every class in normal vision. With simulated protanopia and deuteranopia gold comes near vermillion, and violet near blue: six colours cannot all stay apart there. So the classes keep their marks, and the parts have none.

## One file for SVG, CSS and 3D

`src/palette/palette.ts` holds both themes and the rules of the marks:

- **CSS:** `cssVariables()` writes them as custom properties (`--background`, `--ink`, `--equal-1` …), one block per theme under `prefers-color-scheme`. `main.tsx` adds them to the page at start-up, and `styles.css` no longer contains colours. The home page was checked in both themes in the built site.
- **SVG** reads the same properties.
- **3D:** three.js takes the hex strings directly. How three.js converts them for its lighting is left to the `sphere-r3f` spike.

The tests (`src/palette/palette.test.ts`) check the colour science against its sources. They also fail if a future change to the palette drops a line under 3:1, or two classes under 7.4, in any theme and vision but grey.

## Decisions for M1

1. **Three equality classes per kind, in this order: vermillion, blue, bluish green,** each with its marks. The lesson format already allows at most three classes per kind.
2. **A segment class and an angle class may share a colour.** A segment cannot equal an angle, and ticks and arcs tell the kinds apart. This keeps the palette at three colours, where it works; to be checked with learners, like every didactic choice.
3. **Highlighting has no colour:** wider, on a halo.
4. **Construction lines are dashed** and grey.

## Areas

Added on December 16, 2026, with M3 step 3.8. Polygons with the same area are a third kind of class. Ticks and arcs have no place on an area, so each class fills it with a pattern in its own colour, drawn over a faint tint of the same colour:

| Class | Pattern |
| --- | --- |
| 1, vermillion | oblique lines |
| 2, blue | dots |
| 3, bluish green | waves |

![The three patterns in both themes and five visions](area-patterns.svg)

- **In grey the patterns tell the classes apart,** where the colours do not.
- **The tint is 12% of the colour** (`AREA_TINT`), so the pattern keeps 3:1 on it in both themes: 3.1 to 4.3 in the light one, 3.0 to 4.2 in the dark one. A test fails if it drops below.
- **The patterns are in screen pixels:** they keep their size when the figure is zoomed, and stay still while a piece moves.

## Limits and what was not tried

- **Simulations are models,** and DaltonLens's comparison between them rests on its author's observations. The real test is a colour-blind reader, which the lessons' trials with learners should include.
- **Anomalous trichromacy** was not simulated, only its extreme, dichromacy. Machado's page gives matrices for severities 0.1 to 0.9: a cheap addition.
- **The sphere is shaded in 3D,** so its surface is not one colour: contrast on it must be measured again in `sphere-r3f`.
- **Line width and arc size** were not settled: the sheet uses widths chosen by eye. The renderer in M1 fixes them in screen pixels, not in figure units.
- **Before the script runs, the page has no colours:** for an instant the browser shows its own default background. Generating a CSS file at build time would avoid it; not needed now.
