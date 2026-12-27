import { describe, expect, it } from 'vitest'
import { parseFormula, parseIdentity } from './formula.ts'

const values: Record<string, number> = { AB: 3, t: 30, 'x.P': -2, 'y.P': 5 }
const read = (name: string, c?: 'x' | 'y') => values[c ? `${c}.${name}` : name]!
const of = (text: string) => parseFormula(text).value(read)

describe('a formula', () => {
  it('follows the usual order: powers, then products, then sums', () => {
    expect(of('1 + 2 * 3 ^ 2')).toBe(19)
    expect(of('(1 + 2) * 3')).toBe(9)
    expect(of('10 - 3 - 2')).toBe(5)
    expect(of('12 / 3 / 2')).toBe(2)
    // As it is written on paper: the square first, then the minus
    expect(of('-3^2')).toBe(-9)
  })

  it('reads the two numbers of a point, a measure and a count', () => {
    expect(of('x.P * y.P + AB')).toBe(-7)
    expect(of('-x.P')).toBe(2)
    expect(parseFormula('x.P + AB').names).toEqual([{ name: 'P', coordinate: 'x' }, { name: 'AB' }])
  })

  it('takes angles in degrees', () => {
    expect(of('sin(t)')).toBeCloseTo(0.5, 12)
    expect(of('cos(2 * t)')).toBeCloseTo(0.5, 12)
    expect(of('sqrt(9) - abs(-3)')).toBe(0)
  })

  it('takes lengths in the hyperbolic sine and cosine', () => {
    expect(of('cosh(AB)^2 - sinh(AB)^2')).toBeCloseTo(1, 9)
    expect(of('sinh(1)')).toBeCloseTo(1.1752, 4)
  })

  it('says what is wrong in one it cannot read', () => {
    expect(() => parseFormula('1 +')).toThrow('ends too early')
    expect(() => parseFormula('(1 + 2')).toThrow('")" is missing')
    expect(() => parseFormula('1 2')).toThrow('"2" is out of place')
    expect(() => parseFormula('a % b')).toThrow('cannot be read from "% b"')
    expect(() => parseIdentity('1 + 1')).toThrow('needs one "="')
  })
})
