# Similarity · Why no finer ruler will work

[Review index](README.md) · [Italian lesson](../../../content/lessons/diagonal/it.md) · [Scenes and questions](../../../content/lessons/diagonal/lesson.yaml) · Baseline `c970b7b` · Levels 1–3 · 8 sections, 7 proof steps, 4 questions.

**Goal.** Distinguish an exact length, a rational approximation and a common unit. Keep the fold and the descent. A learner should be able to say what survives each fold and why the process contradicts the assumption.

## Meaning and questions

- `diagonal/situation` and `diagonal/ruler`. Transfer the length without stretching it. For side 5, I.47 gives d² = 50. Since 7² = 49 and 8² = 64, the positive length lies strictly between 7 and 8. Its appearance on a ruler cannot settle equality.
- `diagonal/common-measure`. With 10 and 6 units try rods 1 and 3. If both lengths are whole multiples of u, subtraction preserves that property. Trace 10, 6 → 6, 4 → 4, 2 → 2, 2. Every common unit measures 2, so none can be longer. Check directly that 2 fits both original rods. This proves maximality.
- `diagonal/fold`. Mark A and C before folding. Predict which segment matches BE from CF, CE and AF. Reflection gives EF = BE. Reserve CF = EF for the angle argument. After rotating the square locate C by name.
- `diagonal/statement`. For a positive unit u write a = nu and d = mu. Then d/a = m/n. Conversely, if d/a = m/n with positive integers, u = a/n measures both. I.47 gives d² = 2a², hence d/a = √2. Name the pair incommensurable and the number irrational as in the folded note. Keep the geometric length visible.
- `diagonal/history`. Keep the numeric parity argument distinct from the present fold. Check F-139–141 claim by claim. The modern discussion of Hippasus does not establish a discoverer. Keep the folded drowning account explicitly qualified as tradition or omit unsupported details.
- `diagonal/in-practice`. For side 100 cm the nearest centimetre is 141. Confirm 140.5² < 20,000 < 141.5² before rounding. The nearest millimetre is 1,414 mm. The exact ratio follows from I.47 for every square. Link the final question to `vi2/no-common-unit`.

## Proof audit · `diagonal/proof`

| Step | Reason to retain or supply |
|---|---|
| `suppose` | Fix **one** positive u throughout. Both counts are positive integers. The contradiction targets this assumption. |
| `first-fold` | I.47 gives AC > AB, placing F inside AC. Fold AB onto AC about the internal bisector AE. AF = AB, AE is shared and the included angles agree. I.4 gives BE = EF and AFE right. Since FC is opposite FA, CFE is right too. |
| `small-square` | ABC and ADC have three corresponding pairs equal by the square and common AC. I.8 halves the angle at C. I.32 gives the second 45° angle in CFE, then I.6 gives CF = EF. Complete the square on CF on the side containing E by I.46. CE is its diagonal. |
| `same-unit` | CF = d − a and CE = a − BE = 2a − d. Both are positive lengths measured by the original u. In counts the new pair is (m − n, 2n − m). |
| `less-than-half` | I.47 gives CE² = CF² + EF² > CF². Thus a = BE + CE > 2CF. The strict comparison uses positive lengths. |
| `again` | Apply the same construction to the completed square, including the part outside the original paper. Repeat with the same unit. Separate any trial counts from the exact diagram. |
| `impossible` | The side count starts at n and strictly decreases by at least 1 each time. It cannot remain a positive integer after n repetitions. This finite argument also explains why the halving illustration suffices. Keep the note on I.32 and the Euclidean square assumption. |

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| DG1 · High | `statement` moves directly from common unit to fraction to √2. | Supply both implications and the positive-root calculation above. Ask what ruler would follow from a proposed 7/5 ratio. |
| DG2 · High | `same-unit` introduces 100 and 141 as if they were possible exact counts. They already fail 141² = 2 × 100². | Put the near miss in a separate trial. Mark 100,141 → 41,59 → 18,23 → 5,13 as arithmetic on a rejected guess. Keep the proof general. |
| DG3 · Medium | `small-square` says “i tre lati uguali” and skips the external completion. `fold` depends on “in alto a destra”. | Name corresponding pairs, the opposite rays and the construction. Rotate AB by 180° and identify the same square. |
| DG4 · Medium | `impossible` relies on eventual smallness with a numerical illustration. | Use the integer count argument. Ask why choosing a fresh smaller ruler at each fold would invalidate the contradiction. |
| DG5 · Medium | “Irrazionale” opens `statement` where the name is folded. | Include the fraction criterion in the lookup summary. Keep `common-measure` available for the geometric meaning. |

## Reproduce

At A = (0, 0), B = (−4, 0), C is now at (−4, −4). BE, EF and CF are about 1.65685, CE about 2.34315 and CH about 0.68629. Test A = B and recovery. V-102–104 cover the ruler, decrease and rounding. On the narrow layout check the end of `small-square` and `same-unit` after opening the proof.

## Independent task

«Un artigiano propone 17 tacche per il lato e 24 per la diagonale. Come verifichi questa proposta? Averla scartata basta per escludere tutti i righelli?»

Expect 24² = 576 while 2 × 17² = 578. This rejects one proposal. Only the descent keeps an arbitrary unit fixed and forces its positive count to decrease indefinitely. Neutral prompt — «Che cosa rimane uguale fra due pieghe?»
