# Goniometry · What does the horizontal axis measure?

[Review index](README.md) · [Italian lesson](../../../content/lessons/waves/it.md) · [Scenes and questions](../../../content/lessons/waves/lesson.yaml) · Baseline `e52e15e` · Levels 2–4 · 8 sections, 7 questions.

**Goal.** Build a graph from successive positions, identify what each axis measures and predict what a slider changes. Keep the two linked points and the equal-step comparison.

## Meaning and questions

- `waves/situation`. Mark a sample at the rightmost position, then one after a quarter-turn. At uniform angular speed equal times give equal turns. Subtract the centre height and divide by the radius to get the unit graph. A finite list of minute readings can miss the peaks or even repeat one position every time. The rotating model supplies the intervening heights.
- `waves/drawing`. Follow P horizontally to Q at 60°, then 270°. The vertical coordinates agree. At 270° they are −1, while HP and FQ both have length 1. Ask for the shape before revealing the trace. Explain why the top rounds off using the small change in height. Preserve equal marks alongside colour.
- `waves/reading`. The lowest point occurs at 270°. Mark 0°, 180° and 360° on the closed interval. These are three graph samples at zero height but only two distinct positions. Count one turn with 0° included and 360° excluded when counting positions. Compare ±1 and 1.1 with the usual two crossings.
- `waves/steps`. Compare rises over the same horizontal change. GB = 1/2 and KD = 1 − √3/2 ≈ 0.134 by the special angles. Keep the prediction and describe the second rise as just over a quarter of the first. These are changes over intervals. Reserve tangent slopes for M11.
- `waves/cosine`. At zero the point is at the rightmost end, so the cosine graph starts at 1. Turn (x, y) a positive quarter-turn to (−y, x). Its new ordinate gives the old abscissa. This proves cos α = sin(α + 90°) without assuming the later addition formulas. Track the peak from 90° to 0°.
- `waves/parts`. Reset to h = 1, T = 360°, s = 0. Move one slider at a time. Mark the centre line, a peak and the next corresponding peak. Doubling T doubles their horizontal separation for h > 0. Try h = 0 separately. All shifts and periods now produce the same trace.
- `waves/rule`. Read (x − s)/T as cycles since a chosen upward crossing, allowing negative values before it. Multiply by 360° to get the angle, take sine and scale by h. At h = 2, T = 180°, s = 0, x = 45° gives 2. Four complete cycles fit in 720° when T = 180° and h > 0. Show the sign of the shift by tracking the same crossing.
- `waves/sound`. For one ideal tone plot pressure relative to the mean against time. If x is in seconds so are s and T. One cycle per T seconds gives 1/T cycles per second. At fixed period, increasing pressure amplitude models the volume question. Keep this a scoped example under F-134.

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| W1 · High | `situation` changes time to degrees and ground height to signed unit height. `parts` then equates a change of speed with changing the period in degrees. | Label the input as time, actual wheel angle or a reference variable. A faster wheel still takes 360° per revolution. Compare two wheels completing a turn in 4 and 8 minutes. At 90° they agree, at minute 1 they differ. |
| W2 · High | `parts` permits zero amplitude. The claim that doubling the period stretches the visible wave fails there. | Keep the flat case. Explain that every positive shift is a period and there is no least positive one. Ask the stretch question for a nonzero amplitude. |
| W3 · Medium | `rule` and Consulta blur horizontal shift and phase. A shift of 90° has different effects at different T. | Describe s in axis units and the additive phase as −360° × s/T if introduced. Compare T = 360° and 180° at s = 90°. Link “frequenza” to a definition with time units. |
| W4 · Medium | `reading` counts crossings without fixing the endpoint convention. | Compare the three zero samples with two positions. Test the maximum and a height outside the range. |
| W5 · Low | `steps` gives 0.13 as an equality, and “quasi quattro volte di meno” obscures the comparison. | Keep the exact subtraction in the explanation, label the approximation in text and feedback and ask which rise is larger. |

## Reproduce and retrieve

With h = 0 the evaluator returned zero at seven samples for both (T, s) = (360°, 0°) and (180°, 90°). With h = 1 and s = 90° the values at x = 0° were −1 and 0 for those two periods. At h = 2 and T = 180° with no shift the samples at 45° and 135° were 2 and −2. The scene stores h in tenths. Use 20 for height 2 in fixtures.

“Periodo”, “ampiezza”, “fase” and “frequenza” all lead to `rule`. Keep the lookup summary immediate and link the slider exploration and sound example. Check F-133 for the shift vocabulary and V-96 for the rounded rise.

## Independent task

«Una boa oscilla attorno al livello medio. Passa per quel livello salendo a 2 s e poi di nuovo, per la prima volta nello stesso verso, a 10 s. Il massimo è 3 m sopra la media. Se il moto è sinusoidale, quando arriva al primo massimo dopo 2 s? E al minimo successivo?»

Expect an 8 s period, a 2 s quarter-cycle, a maximum at 4 s and a minimum at 8 s. The amplitude is 3 m and the peak-to-trough change is 6 m. Neutral prompt — «Quali due istanti corrispondono allo stesso punto del giro?»
