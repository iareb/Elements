// Formulas in the lesson files: "x.P^2 + y.P^2", with the coordinates of points, the measures of
// segments, angles and areas, and the counts of the scene. Read here and never run as code. Sines
// and cosines take degrees, as every angle of the lessons does; the hyperbolic ones take lengths.

export interface Formula {
  /** Every name used: P for x.P and y.P, or an object, or a count */
  names: { name: string; coordinate?: 'x' | 'y' }[]
  value: (read: (name: string, coordinate?: 'x' | 'y') => number) => number
}

type Node = Formula['value']

const DEGREE = Math.PI / 180
const FUNCTIONS: Record<string, (x: number) => number> = {
  sin: (x) => Math.sin(x * DEGREE),
  cos: (x) => Math.cos(x * DEGREE),
  // Of a length of the hyperbolic plane, which is not an angle
  sinh: Math.sinh,
  cosh: Math.cosh,
  sqrt: Math.sqrt,
  abs: Math.abs,
}

const TOKEN =
  /\s*(?:(\d+(?:\.\d+)?)|(?:([xy])\.)([A-Za-z][A-Za-z0-9′]*)|([A-Za-z][A-Za-z0-9′]*)|([-+*/^()]))\s*/y

/** Reads a formula, or throws with what is wrong in it */
export function parseFormula(text: string): Formula {
  const tokens: RegExpExecArray[] = []
  TOKEN.lastIndex = 0
  while (TOKEN.lastIndex < text.length) {
    const from = TOKEN.lastIndex
    const m = TOKEN.exec(text)
    if (!m) throw new Error(`"${text}" cannot be read from "${text.slice(from)}"`)
    tokens.push(m)
  }
  const names: Formula['names'] = []
  let i = 0
  const sign = () => tokens[i]?.[5]
  const expect = (s: string) => {
    if (sign() !== s) throw new Error(`"${text}": "${s}" is missing`)
    i++
  }

  const sum = (): Node => {
    let left = product()
    for (let s = sign(); s === '+' || s === '-'; s = sign()) {
      i++
      const [a, b, k] = [left, product(), s === '+' ? 1 : -1]
      left = (r) => a(r) + k * b(r)
    }
    return left
  }
  const product = (): Node => {
    let left = signed()
    for (let s = sign(); s === '*' || s === '/'; s = sign()) {
      i++
      const [a, b, times] = [left, signed(), s === '*']
      left = (r) => (times ? a(r) * b(r) : a(r) / b(r))
    }
    return left
  }
  const signed = (): Node => {
    if (sign() !== '-') return power()
    i++
    const a = signed()
    return (r) => -a(r)
  }
  const power = (): Node => {
    const a = atom()
    if (sign() !== '^') return a
    i++
    const b = signed()
    return (r) => a(r) ** b(r)
  }
  const atom = (): Node => {
    const t = tokens[i]
    if (!t) throw new Error(`"${text}" ends too early`)
    i++
    const [, number, axis, point, name, s] = t
    if (number !== undefined) return () => Number(number)
    if (point !== undefined) {
      const coordinate = axis as 'x' | 'y'
      names.push({ name: point, coordinate })
      return (r) => r(point, coordinate)
    }
    if (name !== undefined) {
      const f = FUNCTIONS[name]
      if (f && sign() === '(') {
        i++
        const a = sum()
        expect(')')
        return (r) => f(a(r))
      }
      names.push({ name })
      return (r) => r(name)
    }
    if (s !== '(') throw new Error(`"${text}": "${s}" is out of place`)
    const a = sum()
    expect(')')
    return a
  }

  const value = sum()
  if (i < tokens.length) throw new Error(`"${text}": "${tokens[i]![0].trim()}" is out of place`)
  return { names, value }
}

/** The two sides of "a = b" */
export function parseIdentity(text: string): [Formula, Formula] {
  const sides = text.split('=')
  if (sides.length !== 2) throw new Error(`"${text}" needs one "="`)
  return [parseFormula(sides[0]!), parseFormula(sides[1]!)]
}
