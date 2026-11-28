export const MAX_CORES = 64

export interface AmdahlResult {
  relativeTime: number
  speedup: number
  efficiency: number
}

/** Classic Amdahl model for a fixed workload, normalized to a single core. */
export function amdahl(cores: number, parallelFraction: number): AmdahlResult {
  if (!Number.isInteger(cores) || cores < 1 || cores > MAX_CORES) {
    throw new RangeError(`O número de núcleos deve ser um inteiro de 1 a ${MAX_CORES}.`)
  }
  if (!Number.isFinite(parallelFraction) || parallelFraction < 0 || parallelFraction > 1) {
    throw new RangeError('A fração paralelizável deve estar entre 0 e 1.')
  }

  // Multiply the normalized time by N and simplify N(1−P) + P.
  const scaledTime = 1 + (cores - 1) * (1 - parallelFraction)
  return {
    relativeTime: scaledTime / cores,
    speedup: cores / scaledTime,
    efficiency: 1 / scaledTime,
  }
}
