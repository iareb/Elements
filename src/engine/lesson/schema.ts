// The shape of the content files, written once with zod. The same definitions give the
// TypeScript types, the validation with its messages, and the JSON Schema that editors use
// for hints while writing (see scripts/make-schemas.ts). Settled by the lesson-format spike
// (docs/spikes/lesson-format.md). This file checks shape only: names and references between
// files are checked in check.ts and load.ts.

import { z } from 'zod'
import { SOLIDS } from '../space/polyhedron.ts'

/** Identifier of a lesson, section, step, scene, entry: lowercase words joined by hyphens. */
export const id = z
  .string()
  .regex(
    /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/,
    'an identifier uses lowercase letters, digits and hyphens, like "circle-a"',
  )

/** Name of a point or object in a scene, as in the figure: A, AB, cA, aBAC; A′ is what A becomes. */
export const objectName = z
  .string()
  .regex(
    /^[A-Za-z][A-Za-z0-9′]*$/,
    'a name uses letters and digits only, like "AB" or "cA", and ′ after a letter, like "A′B′"',
  )

/** What a proof step can rest on: def.15, post.3, cn.1, prop.I.31, thm.cross-ratio (a result that is not Euclid's), step.radii-a, given.segment, assume.circles-meet, choice.parallel-branch. */
export const refId = z
  .string()
  .regex(
    /^((def|post|cn)\.\d+|prop\.[IVX]+\.\d+|(thm|step|given|assume|choice)\.[a-z][a-z0-9-]*)$/,
    'a reference looks like def.15, post.3, cn.1, prop.I.31, thm.<id>, step.<id>, given.<id>, assume.<id> or choice.<id>',
  )

export const level = z.number().int().min(1).max(4)

/** An entry of content/register.yaml: F-04 (checked on a source), V-10 (checked by a calculation) */
export const registerId = z
  .string()
  .regex(/^[FV]-\d{2,3}$/, 'a register entry looks like F-04 or V-10')

/** Languages every text must exist in. English joins in M15. */
export const LANGUAGES = ['it'] as const
export type Language = (typeof LANGUAGES)[number]

/** A short text of the data files that the reader sees, in every language */
const localized = z.record(z.enum(LANGUAGES), z.string().min(1))

export const citation = z.strictObject({
  source: id,
  /** Where in the source, as "Fonti e verifiche" shows it */
  at: localized,
  register: registerId.optional(),
})

const pair = z.tuple([objectName, objectName])
const role = z.enum(['given', 'constructed', 'auxiliary', 'conclusion']).optional()
const position = z.union([
  z.tuple([z.number(), z.number()]),
  z.tuple([z.number(), z.number(), z.number()]),
])

export const pointDef = z.strictObject({
  /** In space three numbers, the third upward */
  at: position,
  movable: z.boolean().optional(),
  /** Stays on a segment, a line, a circle or ring or, in space, a sheet of the scene, at the place nearest to where it is put */
  on: objectName.optional(),
  /**
   * In the plane: moves by jumps, to whole multiples of this. Bound to a circle the jumps are in
   * degrees, from the point of the circle at the right of its centre
   */
  step: z.number().positive().optional(),
})

export const objectDef = z.union([
  z.strictObject({
    segment: pair,
    /**
     * On the sphere: the long way round its great circle, or straight on a flat map, where
     * meridians and parallels are evenly spaced straight lines (along a parallel, when the two
     * ends are at one latitude)
     */
    way: z.enum(['long', 'flat']).optional(),
    role,
  }),
  /** The whole line through two points, drawn from one edge of the view to the other */
  z.strictObject({ line: pair, optional: z.boolean().optional(), role }),
  z.strictObject({
    circle: z.union([
      z.strictObject({ center: objectName, through: objectName }),
      /** A radius in the units of the scene, or as long as a segment above: the compass carries it */
      z.strictObject({
        center: objectName,
        radius: z.union([z.number().positive(), objectName]),
      }),
    ]),
    /** In the Euclidean plane, show the disk bounded by this circle. */
    disk: z.literal(true).optional(),
    role,
  }),
  z.strictObject({
    /** Two circles, or lines, or segments standing for their whole lines */
    intersection: pair,
    /** Choose a side or require exactly one meeting. Two Euclidean lines need no pick. */
    pick: z
      .union([
        z.strictObject({ 'left-of': pair }),
        z.strictObject({ 'right-of': pair }),
        z.strictObject({ only: z.literal(true) }),
      ])
      .optional(),
    /** Keep crossings strictly on the reference point's side of each directed line. */
    within: z
      .array(z.tuple([objectName, objectName, objectName]))
      .min(1)
      .optional(),
    optional: z.boolean().optional(),
    role,
  }),
  /** The Euclidean centre of a circle as drawn in the Poincaré disk. */
  z.strictObject({ diskCentre: objectName, role }),
  z.strictObject({
    along: z
      .strictObject({
        from: objectName,
        direction: pair,
        /** How far to go: a length, as a number or as a segment above has it, or so many times the distance between the two points of direction (once, when neither is given) */
        length: z.union([z.number().positive(), objectName]).optional(),
        /** A number, or a count of the scene */
        times: z.union([z.number(), objectName]).optional(),
      })
      .refine((a) => a.length === undefined || a.times === undefined, {
        message: 'use either length or times, not both',
      }),
    role,
  }),
  /** In space: where a line, or the whole line of a segment, goes through the sheet of a polygon, which has no end */
  z.strictObject({ pierce: z.strictObject({ line: objectName, sheet: objectName }), role }),
  /** In space: the line the sheets of two polygons share */
  z.strictObject({ crease: pair, role }),
  /** In space: a floor of tiles, so many across and so many deep, along the first two sides of a sheet with four corners */
  z.strictObject({
    tiles: z.strictObject({
      in: objectName,
      by: z.tuple([z.number().int().min(1).max(20), z.number().int().min(1).max(20)]),
      /** Only the lines, as the sleepers of a railway */
      bare: z.literal(true).optional(),
    }),
    role,
  }),
  /** In space: where a point falls on a sheet seen from another point, or the picture of a floor of tiles */
  z.strictObject({
    cast: z.strictObject({ of: objectName, from: objectName, on: objectName }),
    role,
  }),
  /** In space: the circle of a sheet, given its centre and one of its points */
  z.strictObject({
    ring: z.strictObject({ center: objectName, through: objectName, in: objectName }),
    role,
  }),
  /**
   * In space: the shadow of a ring on a sheet, as far as the sheet is drawn, lit from a point. With
   * both, also what the rays drawn backwards make on the other side of the light
   */
  z.strictObject({
    shadow: z.strictObject({
      of: objectName,
      from: objectName,
      on: objectName,
      both: z.literal(true).optional(),
    }),
    role,
  }),
  /** In space: so many of the rays that make a shadow, each as far as the sheet it falls on */
  z.strictObject({
    rays: z.strictObject({
      of: objectName,
      from: objectName,
      on: objectName,
      by: z.number().int().min(3).max(48),
      both: z.literal(true).optional(),
    }),
    role,
  }),
  /**
   * In space: a solid with flat faces, its farthest corners at a distance from its middle. `open`,
   * `round` and `apart` name counts, in hundredths: how far it is opened into a flat net, blown up
   * onto a sphere, or taken to pieces. `split` cuts its faces into triangles
   */
  z.strictObject({
    solid: z
      .strictObject({
        is: z.enum(SOLIDS),
        at: objectName,
        size: z.number().positive(),
        open: objectName.optional(),
        round: objectName.optional(),
        split: z.literal(true).optional(),
        apart: objectName.optional(),
      })
      .refine((s) => [s.open, s.round, s.apart].filter((c) => c !== undefined).length < 2, {
        message: 'use one of open, round and apart',
      }),
    role,
  }),
  /** The corners, the sides or the faces of a solid alone, to be shown and told apart */
  z.strictObject({
    pieces: z.strictObject({ of: objectName, are: z.enum(['corners', 'edges', 'faces']) }),
    role,
  }),
  /**
   * In space: regular polygons around a corner, with sides of a length, as many as a number or a
   * count says; `fold` names a count, in hundredths: how far they are folded until they close
   */
  z.strictObject({
    fan: z.strictObject({
      sides: z.number().int().min(3).max(8),
      count: z.union([z.number().int().min(1).max(8), objectName]),
      at: objectName,
      size: z.number().positive(),
      fold: objectName.optional(),
    }),
    role,
  }),
  /** In the plane: the point level with the first and straight above or below the second */
  z.strictObject({ corner: pair, role }),
  /** A point turned around another: so many degrees, or as much as an angle above or a count of the scene; to the left unless clockwise */
  z.strictObject({
    turn: z.strictObject({
      point: objectName,
      around: objectName,
      by: z.union([z.number(), objectName]),
      clockwise: z.literal(true).optional(),
    }),
    role,
  }),
  /** A point carried by the slide that takes `from` to `to` along their line */
  z.strictObject({
    carry: z.strictObject({ point: objectName, from: objectName, to: objectName }),
    role,
  }),
  /**
   * Equal triangles side by side: ABC, slid along AC again and again, as many as a count says.
   * `of` says what is meant: the triangles; the road of their bases, so many times AC; the road
   * from tip to tip, one piece fewer, each as long as B and `next`, the tip after it
   */
  z.strictObject({
    row: z
      .strictObject({
        triangle: z.tuple([objectName, objectName, objectName]),
        count: objectName,
        of: z.enum(['triangles', 'bases', 'tips']),
        next: objectName.optional(),
      })
      .refine((r) => (r.of === 'tips') === (r.next !== undefined), {
        message: 'next names the second tip: tips need it, triangles and bases do not take it',
      }),
    role,
  }),
  /** The mirror image of a point in the line through two others; the second can be at infinity */
  z.strictObject({ mirror: z.strictObject({ point: objectName, in: pair }), role }),
  z.strictObject({
    angle: z.tuple([objectName, objectName, objectName]),
    /** A right angle by construction: marked with a small square, and checked on the random figures */
    right: z.literal(true).optional(),
    /**
     * In the plane: how much the first side turns to the left to reach the second, from 0° up to
     * 360°, and not the smaller of the two angles between them
     */
    whole: z.literal(true).optional(),
    /** In the plane: select and draw the arc between the ends that excludes this point on the circle. */
    excluding: objectName.optional(),
    /** Omit the angle when two of its three points coincide. */
    distinct: z.literal(true).optional(),
    role,
  }),
  /**
   * In a plane whose axis across is in degrees: a wave from 0 to so many degrees, the height
   * times the sine of the degrees, which begins again after each period and starts at the shift.
   * Each is a number, or a count
   */
  z.strictObject({
    wave: z.strictObject({
      to: z.union([z.number().positive(), objectName]),
      height: z.union([z.number(), objectName]).optional(),
      period: z.union([z.number().positive(), objectName]).optional(),
      shift: z.union([z.number(), objectName]).optional(),
    }),
    role,
  }),
  /** The point of a wave at so many degrees, or at a count; also past the end of what is drawn */
  z.strictObject({
    reached: z.strictObject({ wave: objectName, at: z.union([z.number(), objectName]) }),
    role,
  }),
  z.strictObject({ polygon: z.array(objectName).min(3), role }),
  /** On the sphere: the point opposite to another, at the other end of a diameter */
  z.strictObject({ antipode: objectName, role }),
  /**
   * On the sphere: the slice between the half great circles from the middle point through the
   * other two, as far as the point opposite to it; a polygon, whose area is twice its angle
   */
  z.strictObject({ lune: z.tuple([objectName, objectName, objectName]), role }),
  /**
   * In the hyperbolic plane: the point at infinity where the line from the first point through
   * the second ends. A segment can go to it, without end; a line, an angle, a triangle can have it
   */
  z.strictObject({ ideal: pair, role }),
  /** In the hyperbolic plane: the circle through a point whose centre is at infinity */
  z.strictObject({
    horocycle: z.strictObject({ center: objectName, through: objectName }),
    role,
  }),
  /** In the hyperbolic plane: the points as far from a line as a point is, on its side of it */
  z.strictObject({ equidistant: z.strictObject({ of: objectName, through: objectName }), role }),
])

export const spaceName = z.enum(['euclidean', 'poincare-disk', 'sphere', 'solid'])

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
  /**
   * The squares behind a figure of the plane, which otherwise follow the zoom: of side 1, when
   * areas are read in them, or none, when counting them would spoil a comparison. In the
   * hyperbolic plane, unit draws circles about the centre at distances 1, 2 and 3, with lines
   * through it: the same paper on every map
   */
  grid: z.enum(['unit', 'none']).optional(),
  /**
   * In the plane: the two axes through the origin, with their numbers. With `degrees`, the axis
   * across is in degrees, so many for each unit of the drawing, and its numbers start from 0.
   * `shows` is what the view holds at least, [left, bottom, right, top], so that it keeps still
   * while points move
   */
  axes: z
    .union([
      z.literal(true),
      z.strictObject({
        degrees: z.number().positive().optional(),
        shows: z.tuple([z.number(), z.number(), z.number(), z.number()]).optional(),
      }),
    ])
    .optional(),
  /**
   * On the sphere: the place in front at the start, [latitude, longitude] in degrees, north up.
   * On the hyperboloid and in space: from how high and from which side it is seen, in degrees
   */
  facing: z.tuple([z.number(), z.number()]).optional(),
  /**
   * In space: an eye and the glass it looks through, a polygon. The figure can be seen from there
   * too: what is on the glass is then the picture of what is behind it
   */
  eye: z.strictObject({ at: objectName, glass: objectName }).optional(),
  /**
   * On the sphere, a map instead of the globe: flat, with meridians and parallels as evenly
   * spaced straight lines; central, seen from the centre on a plane touching the place faced,
   * where every great circle is a straight line. In the hyperbolic plane, another map than the
   * Poincaré disk: the Klein disk, the half-plane, or the hyperboloid, a bowl the reader turns
   */
  projection: z.enum(['flat', 'central', 'klein', 'half-plane', 'hyperboloid']).optional(),
  /** On the sphere: the Earth, with its coastlines, and lengths in kilometres */
  earth: z.literal(true).optional(),
  /**
   * Whole numbers the reader changes: how many triangles in a row, with two buttons; with a
   * slider, the radius of the sphere, or how much of a tube a sheet makes, in hundredths
   */
  counts: named(
    z
      .strictObject({
        at: z.int().nonnegative(),
        from: z.int().nonnegative(),
        to: z.int().positive(),
        /**
         * What a slider moves: how far a solid is opened, closed or blown up, in hundredths; an angle turned, the angle between two mirrors, an angle called α, the period or the shift of a wave, in degrees; the
         * height of a wave, or how many times larger a figure is, in tenths
         */
        as: z
          .enum([
            'angle',
            'mirrors',
            'alpha',
            'height',
            'period',
            'shift',
            'factor',
            'open',
            'fold',
            'round',
            'apart',
          ])
          .optional(),
        /** How far each step of the slider goes */
        by: z.int().positive().optional(),
      })
      .refine((c) => c.from <= c.at && c.at <= c.to, { message: 'at must be between from and to' }),
  ).optional(),
  /**
   * On the sphere: the count that gives its radius. Lengths written as numbers keep their
   * size while it grows, and are measured in the same unit; places stay latitudes and longitudes
   */
  radius: objectName.optional(),
  /** In the plane: a sheet of paper around the origin, so wide and so high, rolled as a count says */
  roll: z
    .strictObject({
      by: objectName,
      sheet: z.tuple([z.number().positive(), z.number().positive()]),
    })
    .optional(),
  points: named(pointDef),
  objects: named(objectDef),
  /** Named positions for all movable points, applied together without changing the construction. */
  examples: named(z.strictObject({ label: localized, points: named(position) })).optional(),
  /** Explain the absence of an optional constructed point. */
  missingPoint: z.strictObject({ point: objectName, text: localized }).optional(),
  degenerate: z
    .array(
      z.union([
        z.strictObject({
          when: z.union([
            z.strictObject({ coincident: z.array(objectName).min(2) }),
            z.strictObject({ collinear: z.array(objectName).length(3) }),
            z.strictObject({ antipodal: z.array(objectName).min(2) }),
            z.strictObject({ 'outside-open-circle': z.tuple([objectName, objectName]) }),
          ]),
          response: z.enum(['keep-last-valid', 'suspend-measures']),
        }),
        z.strictObject({
          /** The last two points must lie on opposite sides of the line through the first two. */
          when: z.strictObject({
            'not-opposite': z.tuple([objectName, objectName, objectName, objectName]),
          }),
          response: z.literal('keep-last-valid'),
        }),
      ]),
    )
    .optional(),
})

const comparison = {
  equals: z.union([z.number(), objectName, z.array(objectName).min(2)]).optional(),
  'less-than': z.number().optional(),
  'greater-than': z.number().optional(),
  'at-least': objectName.optional(),
}
const COMPARISONS = ['equals', 'less-than', 'greater-than', 'at-least'] as const

/** Segments are measured by their length, angles in degrees, polygons by their area */
export const measureDef = z.union([
  z.strictObject({ scene: id.optional(), equal: z.array(objectName).min(2) }),
  /** The first is greater than each of the others */
  z.strictObject({ scene: id.optional(), greater: z.array(objectName).min(2) }),
  z
    .strictObject({ scene: id.optional(), sum: z.array(objectName).min(2), ...comparison })
    .refine(
      (m) => COMPARISONS.filter((c) => m[c] !== undefined).length === 1,
      `a sum needs exactly one of: ${COMPARISONS.join(', ')}`,
    ),
  /** No claim: values the reader watches while moving the figure */
  z
    .strictObject({
      scene: id.optional(),
      values: z.array(objectName).min(1),
      /** Their sum as well */
      total: z.literal(true).optional(),
      /** Compare the sum with a threshold in the same units, before rounding. */
      threshold: z.number().optional(),
    })
    .refine((m) => m.threshold === undefined || m.total, 'a threshold needs a total'),
  /**
   * No claim: of a triangle, its area, how far its angle sum is from 180°, and the second for
   * each unit of the first, which is the curvature of the space
   */
  z.strictObject({ scene: id.optional(), curvature: objectName }),
  /** No claim: where some points are, by their two numbers */
  z.strictObject({ scene: id.optional(), coordinates: z.array(objectName).min(1) }),
  /**
   * No claim: values of formulas, each with what to call it, in mathematical notation:
   * { 'sin α': 'y.P' }
   */
  z.strictObject({ scene: id.optional(), read: z.record(z.string().min(1).max(24), z.string()) }),
  /** Points in a row: on every figure they are on one line */
  z.strictObject({ scene: id.optional(), aligned: z.array(objectName).min(3) }),
  /** Lines, or the whole lines of segments, all through one point */
  z.strictObject({ scene: id.optional(), concurrent: z.array(objectName).min(3) }),
  /** Of a solid: its corners, sides and faces, and what corners − sides + faces gives */
  z.strictObject({ scene: id.optional(), counted: objectName, gives: z.number().int() }),
  /** No claim: how many polygons are around a corner, and the sum of their angles there */
  z.strictObject({ scene: id.optional(), around: objectName }),
  /** Two formulas that are equal on every figure: 'x.P^2 + y.P^2 = 1' (formula.ts) */
  z.strictObject({ scene: id.optional(), identity: z.string() }),
])

const visualState = {
  show: z.array(objectName).min(1),
  highlight: z.array(objectName).optional(),
  /** Classes of equal things, each of one kind; polygons are equal when their areas are */
  equal: z.array(z.array(objectName).min(1)).optional(),
  /**
   * What the text speaks of, to be told apart: each group has a colour of its own, never one of
   * the equal things, and no marks. A group may mix kinds, as a side and the angle in front of it.
   * An empty group leaves its colour out, so that a part keeps its own from step to step.
   */
  parts: z.array(z.array(objectName)).min(1).max(3).optional(),
  /**
   * What to write beside a segment or a line, inside an angle or a polygon, or after the name of a point:
   * |x₂ − x₁|, α, c², (x₁, y₁).
   * Mathematical notation only, the same in every language: words belong to the text.
   */
  labels: z.record(objectName, z.string().min(1).max(16)).optional(),
  /**
   * How many times another a segment is, by length, or a polygon, by area: { DE: AB } writes
   * "× 2" beside DE. Read off the figure, so it follows it, and written in ink: colour is for
   * what is equal
   */
  times: z.record(objectName, objectName).optional(),
  /** Points left out of the drawing, names included: those that only hold up a figure */
  quiet: z.array(objectName).min(1).optional(),
  /**
   * What comes into its place by moving, from where another object of its kind is: { ACE: BAC }.
   * The state is complete without it: the movement only shows where the thing comes from.
   */
  arrive: z.record(objectName, objectName).optional(),
  /** On the sphere: the globe turns to bring this point, segment, angle or polygon in front, north up */
  face: objectName.optional(),
  /** In space: from how high and from which side this state is seen, in degrees */
  facing: z.tuple([z.number(), z.number()]).optional(),
  /** In space: this state is seen from the eye of the scene, through its glass */
  'from-eye': z.literal(true).optional(),
}

/** A state on the way to the step's own: a step's globe turns once, so where it is seen from is the step's */
export const actDef = z
  .strictObject(visualState)
  .omit({ face: true, facing: true, 'from-eye': true })

export const stepDef = z.strictObject({
  id,
  ...visualState,
  /**
   * What the figure shows on the way to this step, each a complete state like the step, which is
   * the last. The reader runs through them with a bar under the figure
   */
  acts: z.array(actDef).min(1).optional(),
  refs: z.array(refId).min(1, 'every proof step says what it rests on (refs)'),
  measure: z.array(measureDef).optional(),
})

/** Euclid's straightedge, which joins two points or draws the whole line through them, and his compass */
export const toolName = z.enum(['segment', 'line', 'circle'])
export type ToolName = z.infer<typeof toolName>

/**
 * A question in a section, answered before the explanation is shown. Its text, its options
 * and its explanation are in the language file, under "## question <id>".
 */
export const questionDef = z.union([
  /** Predict, then look: pick one option among several */
  z
    .strictObject({
      id,
      choose: z.array(id).min(2),
      answer: id,
      /** The figure or just its measurements appear once the question is answered */
      reveal: z.enum(['figure', 'measures']).optional(),
    })
    .superRefine((q, ctx) => {
      if (!q.choose.includes(q.answer))
        ctx.addIssue({
          code: 'custom',
          path: ['answer'],
          message: `the answer must be one of the options: ${q.choose.join(', ')}`,
        })
      if (new Set(q.choose).size !== q.choose.length)
        ctx.addIssue({ code: 'custom', path: ['choose'], message: 'an option is listed twice' })
    }),
  /**
   * Touch it in the figure: one of some objects of the section's scene. `is` says what makes the
   * answer right, so it can be checked, and judged on the figure as the reader moved it.
   */
  z
    .strictObject({
      id,
      touch: z.array(objectName).min(2),
      answer: objectName,
      /** Lengths, openings of angles, areas */
      is: z
        .enum(['longest', 'shortest', 'widest', 'narrowest', 'right', 'largest', 'smallest'])
        .optional(),
      reveal: z.undefined().optional(),
    })
    .refine((q) => q.touch.includes(q.answer), {
      path: ['answer'],
      message: 'the answer must be one of the objects to touch',
    }),
  /**
   * A construction the reader makes in the section's scene: the tools they have, what has to come
   * out (one of several goals, each a list of objects of the scene, not shown) and one way to it.
   */
  z.strictObject({
    id,
    build: z.array(toolName).min(1),
    goal: z.array(z.array(objectName).min(1)).min(1),
    /** Each move: the tool, then its two points; for a circle the centre comes first */
    way: z.array(z.tuple([toolName, objectName, objectName])).min(1),
    /** What appears once it has come out, to see that it is right */
    then: z.array(objectName).min(1).optional(),
    reveal: z.undefined().optional(),
  }),
  /**
   * A number to work out. The answer is a number, or an angle, a segment or the area of a
   * polygon of the section's scene, measured on the figure the reader has in front of them, as are the given values
   * the text shows ({name} in the text).
   */
  z.strictObject({
    id,
    number: z.strictObject({
      answer: z.union([z.number(), objectName]),
      given: z.array(objectName).min(1).optional(),
      /** Decimal digits of the given values shown, and of the answer expected */
      digits: z.number().int().min(0).max(2).optional(),
      /** How far from the answer a reply may be: by default one unit of the last digit for a measured answer, none for a number */
      tolerance: z.number().min(0).optional(),
    }),
    reveal: z.enum(['figure', 'measures']).optional(),
  }),
])

export const sectionKind = z.enum([
  'situation',
  'activity',
  'exploration',
  'statement',
  'proof',
  'return',
  'note',
])

export const sectionDef = z
  .strictObject({
    id,
    kind: sectionKind,
    level,
    scene: id.optional(),
    scenes: z.array(id).min(2).optional(),
    show: visualState.show.optional(),
    highlight: visualState.highlight,
    equal: visualState.equal,
    parts: visualState.parts,
    labels: visualState.labels,
    times: visualState.times,
    quiet: visualState.quiet,
    arrive: visualState.arrive,
    face: visualState.face,
    facing: visualState.facing,
    'from-eye': visualState['from-eye'],
    measure: z.array(measureDef).optional(),
    steps: z.array(stepDef).min(1).optional(),
    questions: z.array(questionDef).min(1).optional(),
    /** Where the section's text takes its facts from, beyond its steps and entries */
    sources: z.array(citation).min(1).optional(),
    /** Facts the section's text states beyond its steps and entries, by their register entry */
    register: z.array(registerId).min(1).optional(),
  })
  .superRefine((s, ctx) => {
    if (s.kind === 'proof' && !s.steps)
      ctx.addIssue({ code: 'custom', message: 'a proof section needs its steps', path: ['steps'] })
    if (s.kind !== 'proof' && s.steps)
      ctx.addIssue({ code: 'custom', message: 'only a proof section has steps', path: ['steps'] })
    if (s.scene && s.scenes)
      ctx.addIssue({
        code: 'custom',
        message: 'use either scene or scenes, not both',
        path: ['scenes'],
      })
    if (s.questions?.some((q) => q.reveal === 'figure') && !s.show)
      ctx.addIssue({
        code: 'custom',
        message: 'a question can reveal the figure only in a section that shows one',
        path: ['questions'],
      })
    if (s.questions?.some((q) => q.reveal === 'measures') && (!s.show || !s.measure?.length))
      ctx.addIssue({
        code: 'custom',
        message: 'a question can reveal measurements only in a section that shows them',
        path: ['questions'],
      })
    if ((s.show || s.steps) && !s.scene && !s.scenes)
      ctx.addIssue({
        code: 'custom',
        message: 'a section that shows a figure names its scene',
        path: ['scene'],
      })
  })

/** The groups "Consulta" lists what can be looked up in */
export const lookupKind = z.enum(['definition', 'postulate', 'common-notion', 'proposition'])

/** What a definition is about: the headings "Consulta" lists definitions under, in this order */
export const lookupTopic = z.enum([
  'lines',
  'angles',
  'triangles',
  'figures',
  'circle',
  'symmetry',
  'spaces',
  'reasoning',
])

export const entryDef = z.strictObject({
  id,
  kind: lookupKind,
  /** For a definition: Euclid's own, with its topic and its place, or a topic when he has none */
  euclid: refId.optional(),
  topic: lookupTopic.optional(),
  target: id,
  sources: z.array(citation).min(1, 'a definition or statement to look up cites its source'),
})

export const lessonDef = z.strictObject({
  id,
  /** Its place in the list of lessons: first steps from 1, foundations from 51, proposition n of Book I at 100 + n, of Book III at 300 + n */
  order: z.number().int().positive(),
  euclid: refId.optional(),
  entries: z.array(entryDef).min(1),
  givens: z.array(id).optional(),
  assumptions: z.record(id, z.strictObject({ sources: z.array(citation).optional() })).optional(),
  choices: z.array(id).optional(),
  scenes: z.record(id, sceneDef).optional(),
  /**
   * A scene again, on another map: the same points, which stay where the reader left them when
   * the map changes. A section names a view as it names a scene
   */
  views: z
    .record(
      id,
      z.strictObject({
        of: id,
        projection: sceneDef.shape.projection,
        facing: sceneDef.shape.facing,
        grid: sceneDef.shape.grid,
      }),
    )
    .optional(),
  sections: z.array(sectionDef).min(1),
})

export const referenceDef = z.strictObject({
  kind: lookupKind,
  /** For a definition: what it is about */
  topic: lookupTopic.optional(),
  /** How a step names it, short: "Post. 3", "I.31" */
  label: localized,
  /** The lesson it opens, at a section: "statement" unless another is given */
  lesson: id.optional(),
  section: id.optional(),
  /** What its proof rests on that is worth naming, shown with its text: not the whole list */
  uses: z.array(refId).min(1).optional(),
  sources: z.array(citation).min(1),
})

export const referencesDef = z.record(refId, referenceDef)

/** An address in the content: lesson, lesson/section or lesson/section/step */
const address = z
  .string()
  .regex(/^[a-z0-9-]+(\/[a-z0-9-]+){0,2}$/, 'an address looks like i32/proof or i32/proof/sum')

/** A lesson planned and not written yet: what its "coming soon" card needs beyond its text */
export const cardDef = z.strictObject({
  levels: z.array(level).min(1),
  /** The propositions the lesson will treat */
  euclid: z.array(refId).min(1).optional(),
  /** Where to start meanwhile, in the lessons that exist */
  start: z.array(address).min(1),
  sources: z.array(citation).min(1).optional(),
  register: z.array(registerId).min(1).optional(),
})

/** The whole path, written or not: themes in order, each with its lessons and cards */
export const catalogueDef = z.strictObject({
  /** The lesson that crosses the four levels, where the home page suggests to begin */
  sample: id,
  themes: z
    // The area is the heading a theme stands under on the home page, with its neighbours
    .array(z.strictObject({ id, area: id, items: z.array(id).min(1) }))
    .min(1),
  cards: z.record(id, cardDef),
})

export const sourceDef = z.strictObject({
  author: z.string().min(1),
  title: z.string().min(1),
  publisher: z.string().optional(),
  year: z.number().int(),
  url: z.url().optional(),
})

export const sourcesDef = z.record(id, sourceDef)

/** An entry of the register of checks: a fact checked on a source (F-xx) or by a calculation (V-xx). */
export const registerEntryDef = z
  .strictObject({
    claim: z.string().min(1),
    status: z.enum(['checked', 'checked-with-reserve', 'to-check']),
    sources: z
      // The register is in English, like the rest of the repository: the reader does not show it
      .array(z.strictObject({ source: id, at: z.string().min(1) }))
      .min(1)
      .optional(),
    /** For a V entry: how it was checked */
    how: z.string().min(1).optional(),
    /** Anything a reader of the register should know: a reserve, a discrepancy */
    note: z.string().min(1).optional(),
  })
  .refine((e) => e.sources !== undefined || e.how !== undefined, {
    message: 'an entry says where it was checked (sources) or how (how)',
  })

export const registerDef = z.record(registerId, registerEntryDef)

export type Citation = z.infer<typeof citation>
export type PointDef = z.infer<typeof pointDef>
export type ObjectDef = z.infer<typeof objectDef>
export type SceneDef = z.infer<typeof sceneDef>
export type MeasureDef = z.infer<typeof measureDef>
export type ActDef = z.infer<typeof actDef>
export type StepDef = z.infer<typeof stepDef>
export type QuestionDef = z.infer<typeof questionDef>
export type SectionDef = z.infer<typeof sectionDef>
export type EntryDef = z.infer<typeof entryDef>
export type LessonDef = z.infer<typeof lessonDef>
export type ReferenceDef = z.infer<typeof referenceDef>
export type ReferencesDef = z.infer<typeof referencesDef>
export type LookupKind = z.infer<typeof lookupKind>
export type LookupTopic = z.infer<typeof lookupTopic>
export type CardDef = z.infer<typeof cardDef>
export type CatalogueDef = z.infer<typeof catalogueDef>
export type SourcesDef = z.infer<typeof sourcesDef>
export type RegisterDef = z.infer<typeof registerDef>
export type SpaceName = z.infer<typeof spaceName>
