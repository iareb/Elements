# Goniometry · What survives the rotation?

[Review index](README.md) · [Italian lesson](../../../content/lessons/angle-sum/it.md) · [Scenes and questions](../../../content/lessons/angle-sum/lesson.yaml) · Baseline `e52e15e` · Levels 3–4 · 6 sections, 6 proof steps, 3 questions.

**Goal.** Explain why two successive turns cannot generally be replaced by a sum of heights. Derive a formula by computing one squared distance twice and use it with signed inputs.

## Meaning and questions

- `angle-sum/situation`. Set the radius to 1 and start on the right at centre height. Both isolated trials start there. Keep the bound argument. 0.5 + √2/2 > 1, so it cannot be the final ordinate. Say the proposed rule fails in general. With a zero turn it succeeds.
- `angle-sum/two-turns`. For fixed β, move P to 30° and 150°. The initial heights agree, yet adding 45° lands at 75° and 195°. This gives a reason to keep the cosine. FS is a length. Below the axis it is the magnitude of the signed ordinate. Identify the isolated β reading as measured from E, since Q is hidden.
- `angle-sum/others`. Substitute −β in the cosine difference and use even cosine and odd sine. For sine of a sum expand cos((90° − α) − β) to cos(90° − α) cos β + sin(90° − α) sin β. Swap the complementary functions, then substitute −β for the missing sine difference. Check β = 0 for the unchanged term. To test the sign use α = β = 45°, where the cosine sum is zero but the difference is one. The folded double-angle note substitutes β = α in both sums.
- `angle-sum/ptolemy`. Identify a chord on the current circle before the historical note. F-136 lists MacTutor and OpenStax. Check Heath coverage under P5 before keeping the historical claims, including the scale. Preserve the link to `sines/back-to-chords`.
- `angle-sum/two-clicks`. Use exact special values through the last step. sin 75° = (√2 + √6)/4 ≈ 0.9659258, which rounds to 0.97. The displayed approximations instead give 0.9727. They happen to round the same way. Update V-97 to mark the approximations.

## Proof audit · `angle-sum/proof`

| Step | Reason to retain or supply |
|---|---|
| `two-points` | Read each pair from the unit circle. The directed turn from Q to P is represented by α − β up to complete turns. P can be behind Q. |
| `from-coordinates` | K takes x from P and y from Q. QK and KP are absolute differences. Use the distance formula, including equal x or equal y, to square the changes. |
| `open-squares` | Multiply (u − v)(u − v) once to expose both cross terms. Group one sine and cosine square per point, use the unit identity twice and factor −2. The check (3 − 2)² = 1 rules out 9 − 4. |
| `turn-back` | Rotate both points by −β. Q goes to E and P to R. A rigid turn preserves the chord. I.4 compares the ordinary included angles in nondegenerate triangles. Treat coincident and opposite points separately. |
| `again` | R has coordinates (cos δ, sin δ) for δ = α − β. Expand (cos δ − 1)² + sin² δ, then use the unit identity. The smaller unsigned angle EOR need not equal δ. |
| `compare` | Equal chords yield equal squares. Equate expansions, subtract 2 and divide both sides by the same nonzero −2. For equal positions both squares are 0 and the identity reduces to 1. For opposite positions both are 4 and the dot product is −1 because each coordinate changes sign. Complete turns leave both coordinates unchanged. |

## Findings

| ID · Priority | Evidence | Repair and acceptance check |
|---|---|---|
| AS1 · High | `two-turns` equates FS with a signed ordinate and states non-additivity unconditionally. | Compare 75° with 195° and explicitly allow accidental equality, e.g. α = 0°. |
| AS2 · High | `again` labels an unsigned angle α − β. At 30° and 75° the engine gives 45° while the turn is −45°. | Show a directed rotation separately or remove the ambiguous arc label and name the signed turn in the text. Verify the sign of the ordinate and the chord length. |
| AS3 · High | `turn-back` relies on two triangles even for coincident or opposite endpoints. | Add the two direct cases above. Keep the valid distance while suppressing invalid triangle claims. Use the same argument for angles beyond one turn. |
| AS4 · Medium | `open-squares` assumes expansion and `others` omits the final substitution. | Add the multiplication and substitution above. Ask which term changes sign and why. A zero input alone cannot expose a wrong sign on a vanishing term. |
| AS5 · High | `two-clicks` accepts 0.96, 0.97 and 0.98 for a two-decimal answer. | Use one rounded target for the stated precision without the extra 0.011 tolerance. Test decimal comma and point. If an estimate is wanted instead, ask for one explicitly. |
| AS6 · Medium | “Seno della differenza” opens the cosine proof. The first lookup entry also leads to an introduction without the formula in its body. | Index both difference formulas explicitly. Keep the statement visible in the lookup result and direct the sine query to `others`. Preserve the optional proof and all addresses. |

## Reproduce and retrieve

With α = 330°, β = 30°, δ = 300° while EOR measures 60°. Both chord lengths are 1 and R is below the axis. At 215° and 35° both lengths are 2. At 35° and 35° the scene keeps the last valid position. With α = 150° and β = 45°, y of S is approximately −0.25882 and FS is +0.25882. The number judge accepted all three adjacent hundredths. Chrome also returned “Giusto” for 0,98.

“Coseno della differenza” opens the proof and “formule di addizione” opens the other identities. Keep the F-135 proof source and link the sign changes to V-94.

## Independent task

«Su una ruota di raggio 1 parti da 30° e torni indietro di 60°. Un compagno disegna un angolo di 30° e dice che l’ordinata finale è 0,5. Quale parte del disegno può essere giusta? Come controlli il segno con la formula?»

Expect an ordinary opening of 30° and a directed turn from E of −30°. The endpoint lies below the axis. The sine difference gives 1/4 − 3/4 = −1/2. Neutral prompt — «Dove finisce il raggio rispetto all’asse orizzontale?»
