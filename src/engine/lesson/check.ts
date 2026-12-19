// Checks on a scene that its shape alone cannot express: every name is defined above
// where it is used, and is of the right kind; points lie where their space allows.
// The messages are for whoever writes the lesson, so they name the object and say what to do.

import { kindsOf, type Value } from './scene.ts'
import type { SceneDef } from './schema.ts'

export type Path = (string | number)[]

export interface SceneProblem {
  /** Where in the scene, as keys: ['objects', 'C'] */
  path: Path
  message: string
}

type Kind = Value<unknown>['kind']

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
  const maps = { euclidean: [], sphere: ['flat', 'central'], 'poincare-disk': HYPERBOLIC_MAPS }
  if (scene.projection && !(maps[scene.space] as readonly string[]).includes(scene.projection))
    report(
      ['projection'],
      `${scene.projection} is a map of ${
        (HYPERBOLIC_MAPS as readonly string[]).includes(scene.projection)
          ? 'the hyperbolic plane'
          : 'the sphere'
      }, and this scene is in another space`,
    )
  if (scene.earth !== undefined && !sphere) report(['earth'], 'earth is for a scene on the sphere')
  if (scene.facing && !sphere && scene.projection !== 'hyperboloid')
    report(['facing'], 'facing is for what turns: the sphere and the hyperboloid')
  if (scene.facing && (Math.abs(scene.facing[0]) > 90 || Math.abs(scene.facing[1]) > 180))
    report(['facing'], 'facing is [latitude, longitude] in degrees, as a point of the sphere')

  for (const [name, p] of Object.entries(scene.points)) {
    defined.add(name)
    const [x, y] = p.at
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

  const need = (path: Path, name: string, ok: Kind[], what: string) => {
    if (!defined.has(name)) report(path, `${what} ${name} is not defined above`)
    else if (!ok.includes(kinds.get(name)!))
      report(path, `${what} ${name} should be a ${ok.join(' or ')}, but it is a ${kinds.get(name)}`)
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
    else if (kind !== 'segment' && kind !== 'line' && kind !== 'circle')
      report(
        ['points', name, 'on'],
        `${name} can stay on a segment, a line or a circle, but ${p.on} is a ${kind}`,
      )
    bound.set(p.on, [...(bound.get(p.on) ?? []), name])
  }

  for (const [name, def] of Object.entries(scene.objects)) {
    const p = ['objects', name]
    if (defined.has(name)) report(p, `the name ${name} is used twice in this scene`)
    if ('segment' in def) {
      def.segment.forEach((n) => need(p, n, ['point'], 'the endpoint'))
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
    } else if ('line' in def) def.line.forEach((n) => need(p, n, ['point'], 'the point'))
    else if ('corner' in def) {
      def.corner.forEach((n) => need(p, n, ['point'], 'the point'))
      if (scene.space !== 'euclidean')
        report(
          p,
          `${name}: only the plane has corners, with its horizontal and vertical directions`,
        )
    } else if ('circle' in def) {
      need(p, def.circle.center, ['point'], 'the centre')
      if ('through' in def.circle) need(p, def.circle.through, ['point'], 'the point')
      else if (typeof def.circle.radius === 'string')
        need(p, def.circle.radius, ['segment'], 'the radius')
    } else if ('intersection' in def) {
      def.intersection.forEach((n) => need(p, n, ['circle', 'segment', 'line'], 'the curve'))
      for (const n of def.intersection.filter(winding))
        report(p, `${name}: ${n} is not the shorter arc, so it does not stand for its line`)
      if (def.intersection[0] === def.intersection[1])
        report(p, `${name} is where ${def.intersection[0]} meets itself: name two different curves`)
      if (def.pick) {
        const by = 'left-of' in def.pick ? def.pick['left-of'] : def.pick['right-of']
        by.forEach((n) => need(p, n, ['point'], 'the point'))
      } else if (
        scene.space === 'sphere' ||
        def.intersection.some((n) => kinds.get(n) === 'circle')
      )
        report(
          p,
          `${name}: these curves can meet in two points, so say which one (pick: left-of or right-of)`,
        )
    } else if ('along' in def) {
      need(p, def.along.from, ['point'], 'the point')
      def.along.direction.forEach((n) => need(p, n, ['point'], 'the point'))
      if (typeof def.along.length === 'string') need(p, def.along.length, ['segment'], 'the length')
    } else if ('turn' in def) {
      need(p, def.turn.point, ['point'], 'the point')
      need(p, def.turn.around, ['point'], 'the centre')
      if (typeof def.turn.by === 'string') need(p, def.turn.by, ['angle'], 'the angle')
    } else if ('mirror' in def) {
      need(p, def.mirror.point, ['point'], 'the point')
      def.mirror.in.forEach((n) => need(p, n, ['point'], 'the point'))
    } else if ('angle' in def) def.angle.forEach((n) => need(p, n, ['point'], 'the point'))
    else def.polygon.forEach((n) => need(p, n, ['point'], 'the vertex'))
    defined.add(name)
    for (const point of bound.get(name) ?? []) defined.add(point)
  }

  scene.degenerate?.forEach((rule, i) => {
    const names = 'coincident' in rule.when ? rule.when.coincident : rule.when.collinear
    for (const n of names)
      if (!(n in scene.points))
        report(['degenerate', i, 'when'], `${n} is not a free point of this scene`)
  })
  return problems
}
