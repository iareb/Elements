// Checks on a scene that its shape alone cannot express: every name is defined above
// where it is used, and is of the right kind; points lie where their space allows.
// The messages are for whoever writes the lesson, so they name the object and say what to do.

import { defaultPositions, degreesOf, evaluate, kindsOf, spaceOf, type Value } from './scene.ts'
import { LANGUAGES, type SceneDef } from './schema.ts'

export type Path = (string | number)[]

export interface SceneProblem {
  /** Where in the scene, as keys: ['objects', 'C'] */
  path: Path
  message: string
}

type Kind = Value<unknown>['kind']

const HYPERBOLIC_KINDS = { ideal: 'point at infinity', cycle: 'horocycle or equidistant' }
/** What a scene in space can hold besides its points */
const IN_SPACE = [
  'segment',
  'line',
  'polygon',
  'angle',
  'along',
  'carry',
  'intersection',
  'pierce',
  'crease',
  'tiles',
  'cast',
  'ring',
  'shadow',
  'rays',
  'solid',
  'pieces',
  'fan',
]
const HYPERBOLIC_MAPS = ['klein', 'half-plane', 'hyperboloid'] as const

export function checkScene(scene: SceneDef): SceneProblem[] {
  const problems: SceneProblem[] = []
  const report = (path: Path, message: string) => problems.push({ path, message })
  const defined = new Set<string>()
  const kinds = kindsOf(scene)

  const sphere = scene.space === 'sphere'
  /** A segment that is not the shorter arc, which a line or a bound point cannot follow */
  const winding = (n: string) => {
    const d = scene.objects[n]
    return d !== undefined && 'segment' in d && d.way !== undefined
  }
  const inSpace = scene.space === 'solid'
  const maps = {
    euclidean: [],
    solid: [],
    sphere: ['flat', 'central'],
    'poincare-disk': HYPERBOLIC_MAPS,
  }
  if (scene.projection && !(maps[scene.space] as readonly string[]).includes(scene.projection))
    report(
      ['projection'],
      `${scene.projection} is a map of ${
        (HYPERBOLIC_MAPS as readonly string[]).includes(scene.projection)
          ? 'the hyperbolic plane'
          : 'the sphere'
      }, and this scene is in another space`,
    )
  const planeOnly = (path: Path, what: string) =>
    scene.space !== 'euclidean' && report(path, `${what}: only in the plane`)
  if (scene.axes) planeOnly(['axes'], 'axes with their numbers')
  if (scene.axes && scene.roll) report(['axes'], 'a sheet that rolls has no axes')
  if (scene.earth !== undefined && !sphere) report(['earth'], 'earth is for a scene on the sphere')
  if (scene.facing && !sphere && !inSpace && scene.projection !== 'hyperboloid')
    report(['facing'], 'facing is for what turns: the sphere, the hyperboloid and space')
  if (scene.eye && !inSpace) report(['eye'], 'only a scene in space has an eye')
  if (scene.eye) {
    for (const [key, kind] of [
      ['at', 'point'],
      ['glass', 'polygon'],
    ] as const)
      if (kinds.get(scene.eye[key]) !== kind)
        report(['eye', key], `${scene.eye[key]} should be a ${kind} of this scene`)
  }
  if (scene.facing && (Math.abs(scene.facing[0]) > 90 || Math.abs(scene.facing[1]) > 180))
    report(['facing'], 'facing is [latitude, longitude] in degrees, as a point of the sphere')

  for (const [name, p] of Object.entries(scene.points)) {
    defined.add(name)
    if (p.step !== undefined) {
      planeOnly(['points', name, 'step'], `${name} moves by jumps`)
      if (p.on !== undefined && kinds.get(p.on) !== 'circle')
        report(['points', name, 'step'], `${name}: on a curve, only a circle has jumps, in degrees`)
    }
    const [x, y] = p.at
    if ((p.at.length === 3) !== inSpace)
      report(
        ['points', name, 'at'],
        inSpace
          ? `${name}: in space a point is [x, y, z], z upward`
          : `${name}: a point has three numbers only in space (space: solid)`,
      )
    if (inSpace && p.movable && p.on === undefined)
      report(
        ['points', name],
        `${name}: a finger moves on the screen, so in space a point to move stays on a sheet or a line (on)`,
      )
    if (scene.space === 'poincare-disk' && Math.hypot(x, y) >= 1)
      report(
        ['points', name, 'at'],
        `${name} must lie inside the disk (distance from the centre below 1)`,
      )
    if (scene.space === 'sphere' && (Math.abs(x) > 90 || Math.abs(y) > 180))
      report(
        ['points', name, 'at'],
        `${name}: on the sphere a point is [latitude, longitude] in degrees, latitude from −90 to 90, longitude from −180 to 180`,
      )
  }

  for (const [name, count] of Object.entries(scene.counts ?? {})) {
    if (kinds.has(name)) report(['counts', name], `the name ${name} is used twice in this scene`)
    if (count.as === 'factor' && count.from < 1)
      report(['counts', name], `${name}: a factor starts from 1, a tenth, or more`)
  }
  const needCount = (path: Path, name: string): boolean => {
    if (name in (scene.counts ?? {})) return true
    report(path, `the count ${name} is not in this scene: list it under counts`)
    return false
  }
  if (scene.radius !== undefined) {
    if (!sphere) report(['radius'], 'radius is for a scene on the sphere')
    if (scene.earth) report(['radius'], 'the Earth has its own radius')
    if (needCount(['radius'], scene.radius) && scene.counts![scene.radius]!.from < 1)
      report(['counts', scene.radius], 'the radius of a sphere starts from 1 or more')
  }
  if (scene.roll) {
    if (scene.space !== 'euclidean') report(['roll'], 'roll is for a sheet of the plane')
    if (needCount(['roll', 'by'], scene.roll.by) && scene.counts![scene.roll.by]!.to > 100)
      report(['counts', scene.roll.by], 'a sheet is rolled up to 100, when its edges touch')
  }

  /** Kinds in words, leaving out of a choice those this space does not have */
  const kindNames = (list: Kind[]) =>
    list
      .filter(
        (k) => list.length === 1 || scene.space === 'poincare-disk' || !(k in HYPERBOLIC_KINDS),
      )
      .map((k) => HYPERBOLIC_KINDS[k as keyof typeof HYPERBOLIC_KINDS] ?? k)
      .join(' or ')
  const need = (path: Path, name: string, ok: Kind[], what: string) => {
    if (!defined.has(name)) report(path, `${what} ${name} is not defined above`)
    else if (!ok.includes(kinds.get(name)!))
      report(
        path,
        `${what} ${name} should be a ${kindNames(ok)}, but it is a ${kindNames([kinds.get(name)!])}`,
      )
  }

  // A point bound to a curve can be named only after it
  const bound = new Map<string, string[]>()
  for (const [name, p] of Object.entries(scene.points)) {
    if (p.on === undefined) continue
    defined.delete(name)
    const kind = kinds.get(p.on)
    if (!(p.on in scene.objects)) report(['points', name, 'on'], `${p.on} is not in this scene`)
    else if (winding(p.on))
      report(['points', name, 'on'], `${name} cannot stay on ${p.on}, which is not the shorter arc`)
    else if (
      kind !== 'segment' &&
      kind !== 'line' &&
      kind !== 'circle' &&
      kind !== 'cycle' &&
      !(inSpace && kind === 'polygon') &&
      !('ring' in scene.objects[p.on]!)
    )
      report(
        ['points', name, 'on'],
        `${name} can stay on a segment, a line or a circle, but ${p.on} is a ${kind}`,
      )
    bound.set(p.on, [...(bound.get(p.on) ?? []), name])
  }

  for (const [name, def] of Object.entries(scene.objects)) {
    const p = ['objects', name]
    if (defined.has(name)) report(p, `the name ${name} is used twice in this scene`)
    const what = Object.keys(def).find((k) => k !== 'role')!
    if (inSpace && !IN_SPACE.includes(what))
      report(p, `${name}: a scene in space has no ${what}, only ${IN_SPACE.join(', ')}`)
    const hyperbolicOnly = (what: string) =>
      scene.space !== 'poincare-disk' && report(p, `${name}: only the hyperbolic plane has ${what}`)
    /** How many of some names are points at infinity */
    const ideals = (names: readonly string[]) =>
      names.filter((n) => defined.has(n) && kinds.get(n) === 'ideal').length
    if ('ideal' in def) {
      def.ideal.forEach((n) => need(p, n, ['point'], 'the point'))
      hyperbolicOnly('points at infinity')
    } else if ('horocycle' in def) {
      need(p, def.horocycle.center, ['ideal'], 'the centre')
      need(p, def.horocycle.through, ['point'], 'the point')
      hyperbolicOnly('horocycles')
    } else if ('equidistant' in def) {
      need(p, def.equidistant.of, ['line', 'segment'], 'the line')
      need(p, def.equidistant.through, ['point'], 'the point')
      hyperbolicOnly('these curves: in the plane they are lines')
    } else if ('segment' in def) {
      def.segment.forEach((n) => need(p, n, ['point', 'ideal'], 'the endpoint'))
      if (ideals(def.segment) === 2)
        report(p, `${name}: between two points at infinity there is a whole line (line)`)
      if (def.way && !sphere)
        report(
          p,
          `${name}: only on the sphere does a segment go the long way, or straight on a map`,
        )
    } else if ('lune' in def) {
      def.lune.forEach((n) => need(p, n, ['point'], 'the point'))
      if (!sphere) report(p, `${name}: only the sphere has slices between half great circles`)
    } else if ('antipode' in def) {
      need(p, def.antipode, ['point'], 'the point')
      if (!sphere) report(p, `${name}: only the sphere has opposite points`)
    } else if ('line' in def) def.line.forEach((n) => need(p, n, ['point', 'ideal'], 'the point'))
    else if ('pierce' in def) {
      need(p, def.pierce.line, ['line', 'segment'], 'the line')
      need(p, def.pierce.sheet, ['polygon'], 'the sheet')
      if (!inSpace) report(p, `${name}: only in space does a line go through a sheet`)
    } else if ('tiles' in def) {
      need(p, def.tiles.in, ['polygon'], 'the sheet')
      const sheet = scene.objects[def.tiles.in]
      if (sheet && 'polygon' in sheet && sheet.polygon.length !== 4)
        report(p, `${name}: tiles go in a sheet with four corners`)
    } else if ('cast' in def) {
      need(p, def.cast.of, ['point', 'net'], 'the point')
      need(p, def.cast.from, ['point'], 'the eye')
      need(p, def.cast.on, ['polygon'], 'the sheet')
    } else if ('ring' in def) {
      need(p, def.ring.center, ['point'], 'the centre')
      need(p, def.ring.through, ['point'], 'the point')
      need(p, def.ring.in, ['polygon'], 'the sheet')
    } else if ('shadow' in def || 'rays' in def) {
      const { of, from, on } = 'shadow' in def ? def.shadow : def.rays
      if (!defined.has(of) || !('ring' in (scene.objects[of] ?? {})))
        report(p, `${name}: ${of} should be a ring defined above`)
      need(p, from, ['point'], 'the light')
      need(p, on, ['polygon'], 'the sheet')
    } else if ('solid' in def) {
      const { is, at, open, round, apart } = def.solid
      need(p, at, ['point'], 'the middle')
      if (!inSpace) report(p, `${name}: a solid is in space`)
      for (const c of [open, round, apart]) if (c !== undefined) needCount(p, c)
      if (is === 'frame' && (open ?? round) !== undefined)
        report(p, `${name}: a solid with a hole does not open or blow up`)
    } else if ('pieces' in def) {
      need(p, def.pieces.of, ['solid'], 'the solid')
    } else if ('fan' in def) {
      const { at, count, fold } = def.fan
      need(p, at, ['point'], 'the corner')
      if (!inSpace) report(p, `${name}: faces around a corner are in space`)
      for (const c of [count, fold]) if (typeof c === 'string') needCount(p, c)
    } else if ('crease' in def) {
      def.crease.forEach((n) => need(p, n, ['polygon'], 'the sheet'))
      if (!inSpace) report(p, `${name}: only in space do two sheets share a line`)
    } else if ('corner' in def) {
      def.corner.forEach((n) => need(p, n, ['point'], 'the point'))
      if (scene.space !== 'euclidean')
        report(
          p,
          `${name}: only the plane has corners, with its horizontal and vertical directions`,
        )
    } else if ('circle' in def) {
      if (def.disk) planeOnly(p, 'a filled disk')
      need(p, def.circle.center, ['point'], 'the centre')
      if ('through' in def.circle) need(p, def.circle.through, ['point'], 'the point')
      else if (typeof def.circle.radius === 'string')
        need(p, def.circle.radius, ['segment'], 'the radius')
    } else if ('diskCentre' in def) {
      need(p, def.diskCentre, ['circle'], 'the circle')
      if (scene.space !== 'poincare-disk')
        report(p, `${name}: a disk centre needs the Poincaré disk`)
    } else if ('intersection' in def) {
      def.intersection.forEach((n) =>
        need(p, n, ['circle', 'segment', 'line', 'cycle'], 'the curve'),
      )
      for (const n of def.intersection.filter(winding))
        report(p, `${name}: ${n} is not the shorter arc, so it does not stand for its line`)
      if (def.intersection[0] === def.intersection[1])
        report(p, `${name} is where ${def.intersection[0]} meets itself: name two different curves`)
      def.within?.flat().forEach((n) => need(p, n, ['point'], 'the point'))
      if (def.pick) {
        if (!('only' in def.pick)) {
          const by = 'left-of' in def.pick ? def.pick['left-of'] : def.pick['right-of']
          by.forEach((n) => need(p, n, ['point'], 'the point'))
        }
      } else if (
        scene.space === 'sphere' ||
        def.intersection.some((n) => ['circle', 'cycle'].includes(kinds.get(n) ?? ''))
      )
        report(
          p,
          `${name}: these curves can meet in two points, so say which one (pick: left-of or right-of)`,
        )
    } else if ('along' in def) {
      need(p, def.along.from, ['point'], 'the point')
      def.along.direction.forEach((n) => need(p, n, ['point'], 'the point'))
      if (typeof def.along.length === 'string') need(p, def.along.length, ['segment'], 'the length')
      if (typeof def.along.times === 'string') needCount(p, def.along.times)
    } else if ('carry' in def) {
      for (const n of [def.carry.point, def.carry.from, def.carry.to])
        need(p, n, ['point'], 'the point')
    } else if ('row' in def) {
      def.row.triangle.forEach((n) => need(p, n, ['point'], 'the vertex'))
      if (def.row.next) need(p, def.row.next, ['point'], 'the next tip')
      if (needCount(p, def.row.count) && scene.counts![def.row.count]!.from < 1)
        report(['counts', def.row.count], 'a row starts from 1 triangle or more')
    } else if ('turn' in def) {
      need(p, def.turn.point, ['point'], 'the point')
      need(p, def.turn.around, ['point'], 'the centre')
      if (typeof def.turn.by === 'string' && !(def.turn.by in (scene.counts ?? {})))
        need(p, def.turn.by, ['angle'], 'the angle')
    } else if ('mirror' in def) {
      need(p, def.mirror.point, ['point'], 'the point')
      need(p, def.mirror.in[0], ['point'], 'the point')
      need(p, def.mirror.in[1], ['point', 'ideal'], 'the point')
    } else if ('wave' in def) {
      if (degreesOf(scene) === undefined)
        report(p, `${name}: a wave needs an axis in degrees (axes: { degrees: 90 })`)
      for (const n of Object.values(def.wave)) if (typeof n === 'string') needCount(p, n)
      const period = typeof def.wave.period === 'string' && scene.counts?.[def.wave.period]
      if (period && period.from < 1)
        report(['counts', def.wave.period as string], 'a period starts from 1° or more')
    } else if ('reached' in def) {
      need(p, def.reached.wave, ['graph'], 'the wave')
      if (typeof def.reached.at === 'string') needCount(p, def.reached.at)
    } else if ('angle' in def) {
      def.angle.forEach((n, i) =>
        need(p, n, i === 1 || def.excluding ? ['point'] : ['point', 'ideal'], 'the point'),
      )
      if (def.whole || def.excluding) planeOnly(p, `${name}: an angle counted all the way round`)
      if (def.excluding) need(p, def.excluding, ['point'], 'the point outside the arc')
    } else {
      def.polygon.forEach((n) => need(p, n, ['point', 'ideal'], 'the vertex'))
      if (ideals(def.polygon) > 0 && def.polygon.length !== 3)
        report(p, `${name}: only a triangle can have a vertex at infinity`)
    }
    defined.add(name)
    for (const point of bound.get(name) ?? []) defined.add(point)
  }

  scene.degenerate?.forEach((rule, i) => {
    const path = ['degenerate', i, 'when']
    if ('outside-open-circle' in rule.when) {
      const [point, circle] = rule.when['outside-open-circle']
      need(path, point, ['point'], 'the point')
      need(path, circle, ['circle'], 'the circle')
      return
    }
    const names = Object.values(rule.when)[0]! // Each rule has exactly one condition.
    if ('antipodal' in rule.when && !sphere)
      report(['degenerate', i, 'when'], 'only the sphere has antipodes')
    const expected =
      'coincident' in rule.when && kinds.get(names[0]!) === 'ideal' ? 'ideal' : 'point'
    for (const n of names) need(['degenerate', i, 'when'], n, [expected], 'the point')
  })
  if (scene.missingPoint) {
    const { point, text } = scene.missingPoint
    const object = scene.objects[point]
    if (!object || !('intersection' in object) || !object.optional)
      report(['missingPoint', 'point'], 'name an optional intersection')
    for (const lang of LANGUAGES) {
      if (!text[lang]) report(['missingPoint', 'text', lang], `missing text in ${lang}`)
    }
  }
  const validScene = problems.length === 0
  for (const [id, example] of Object.entries(scene.examples ?? {})) {
    const path = ['examples', id]
    const problemsBefore = problems.length
    for (const lang of LANGUAGES)
      if (!example.label[lang]) report([...path, 'label', lang], `missing label for ${lang}`)
    for (const [name, point] of Object.entries(scene.points))
      if (point.movable && !(name in example.points))
        report([...path, 'points'], `missing position for movable point ${name}`)
    for (const [name, at] of Object.entries(example.points)) {
      if (!scene.points[name]?.movable) report([...path, 'points', name], `${name} is not movable`)
      else if (at.length !== scene.points[name].at.length)
        report(
          [...path, 'points', name],
          `${name} needs ${scene.points[name].at.length} coordinates`,
        )
      else if (
        (sphere && (Math.abs(at[0]) > 90 || Math.abs(at[1]) > 180)) ||
        (scene.space === 'poincare-disk' && Math.hypot(at[0], at[1]) >= 1)
      )
        report([...path, 'points', name], `${name} lies outside the space`)
    }
    if (!validScene || problems.length > problemsBefore) continue
    const space = spaceOf(scene.space)
    const positions = defaultPositions(space, scene, id)
    const result = evaluate(space, scene, positions)
    if (!result.ok || result.degenerate === 'keep-last-valid')
      report(path, 'this example cannot be constructed')
    else
      for (const name of Object.keys(example.points)) {
        const point = result.figure.get(name)
        if (point?.kind !== 'point' || space.distance(point.at, positions[name]) > 1e-8)
          report([...path, 'points', name], `${name} does not meet its movement constraints`)
      }
  }
  return problems
}
