import { describe, expect, it } from 'vitest'
import { amdahl } from './amdahl'

describe('RF03 — Lei de Amdahl', () => {
  it('T01 mantém a referência em um núcleo', () => {
    expect(amdahl(1, 0.8)).toEqual({ relativeTime: 1, speedup: 1, efficiency: 1 })
  })

  it('T02 cobre os extremos serial e paralelizável com 16 núcleos', () => {
    expect(amdahl(16, 0)).toEqual({ relativeTime: 1, speedup: 1, efficiency: 1 / 16 })
    expect(amdahl(16, 1)).toEqual({ relativeTime: 1 / 16, speedup: 16, efficiency: 1 })
  })

  it('T03 calcula um caso misto sem arredondar o resultado', () => {
    const result = amdahl(8, 0.8)
    expect(result.relativeTime).toBeCloseTo(0.3, 12)
    expect(result.speedup).toBeCloseTo(10 / 3, 12)
    expect(result.efficiency).toBeCloseTo(5 / 12, 12)
  })

  it.each([0, 65, 1.5, Number.NaN, Number.POSITIVE_INFINITY])(
    'T04 rejeita quantidade de núcleos inválida (%s)',
    (cores) => expect(() => amdahl(cores, 0.8)).toThrow(RangeError),
  )

  it.each([-0.1, 1.1, Number.NaN, Number.POSITIVE_INFINITY])(
    'T04 rejeita fração paralelizável inválida (%s)',
    (parallelFraction) => expect(() => amdahl(8, parallelFraction)).toThrow(RangeError),
  )

  it('mantém os resultados finitos em todos os estados permitidos pelos controles', () => {
    for (let cores = 1; cores <= 64; cores++) {
      for (let percent = 0; percent <= 100; percent++) {
        const { relativeTime, speedup, efficiency } = amdahl(cores, percent / 100)
        expect(relativeTime).toBeGreaterThanOrEqual(1 / 64)
        expect(speedup).toBeLessThanOrEqual(64)
        expect(efficiency).toBeGreaterThan(0)
        expect(efficiency).toBeLessThanOrEqual(1)
      }
    }
  })
})
