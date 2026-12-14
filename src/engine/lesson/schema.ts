// The shape of the content files, written once with zod. The same definitions give the
// TypeScript types and the validation with its messages; settled by the lesson-format spike
// (docs/spikes/lesson-format.md). This file checks shape only: names that refer to each
// other are checked in check.ts.
//
// M1 step 1.2 brings the scenes; lessons, sections, steps and references follow.

import { z } from 'zod'

/** Identifier of a lesson, section, step, scene, entry: lowercase words joined by hyphens. */
export const id = z
  .string()
  .regex(
    /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/,
    'an identifier uses lowercase letters, digits and hyphens, like "circle-a"',
  )

/** Name of a point or object in a scene, as in the figure: A, AB, cA, aBAC. */
export const objectName = z
  .string()
  .regex(/^[A-Za-z][A-Za-z0-9]*$/, 'a name uses letters and digits only, like "AB" or "cA"')

const pair = z.tuple([objectName, objectName])
const role = z.enum(['given', 'constructed', 'auxiliary', 'conclusion']).optional()

export const pointDef = z.strictObject({
  at: z.tuple([z.number(), z.number()]),
  movable: z.boolean().optional(),
})

export const objectDef = z.union([
  z.strictObject({ segment: pair, role }),
  z.strictObject({
    circle: z.union([
      z.strictObject({ center: objectName, through: objectName }),
      z.strictObject({ center: objectName, radius: z.number().positive() }),
    ]),
    role,
  }),
  z.strictObject({
    /** Two circles, or segments standing for their whole lines */
    intersection: pair,
    pick: z.union([z.strictObject({ 'left-of': pair }), z.strictObject({ 'right-of': pair })]),
    optional: z.boolean().optional(),
    role,
  }),
  z.strictObject({
    along: z.strictObject({
      from: objectName,
      direction: pair,
      length: z.number().positive().optional(),
    }),
    role,
  }),
  z.strictObject({ angle: z.tuple([objectName, objectName, objectName]), role }),
  z.strictObject({ polygon: z.array(objectName).min(3), role }),
])

export const spaceName = z.enum(['euclidean', 'poincare-disk', 'sphere'])

/**
 * A record keyed by names. zod reports a bad key only as "Invalid key in record", so the
 * keys are checked here, with the message the writer needs, at the key itself.
 */
const named = <T extends z.ZodType>(value: T) =>
  z.record(z.string(), value).superRefine((record, ctx) => {
    for (const key of Object.keys(record)) {
      const result = objectName.safeParse(key)
      if (!result.success)
        ctx.addIssue({ code: 'custom', path: [key], message: result.error.issues[0]!.message })
    }
  })

export const sceneDef = z.strictObject({
  space: spaceName,
  points: named(pointDef),
  objects: named(objectDef),
  degenerate: z
    .array(
      z.strictObject({
        when: z.union([
          z.strictObject({ coincident: z.array(objectName).min(2) }),
          z.strictObject({ collinear: z.array(objectName).length(3) }),
        ]),
        response: z.enum(['keep-last-valid', 'suspend-measures']),
      }),
    )
    .optional(),
})

export type PointDef = z.infer<typeof pointDef>
export type ObjectDef = z.infer<typeof objectDef>
export type SceneDef = z.infer<typeof sceneDef>
export type SpaceName = z.infer<typeof spaceName>
