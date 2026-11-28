import { useId } from 'react'
import { amdahl, MAX_CORES } from '../../domain/amdahl'

const plot = { left: 44, top: 27, width: 395, height: 163 }
const baseline = plot.top + plot.height
const horizontalTicks = [1, 16, 32, 48, MAX_CORES]

function xCoordinate(cores: number) {
  return plot.left + ((cores - 1) / (MAX_CORES - 1)) * plot.width
}

interface SpeedupChartProps {
  cores: number
  parallelFraction: number
  speedup: number
  selectedLabel: string
}

export function SpeedupChart({ cores, parallelFraction, speedup, selectedLabel }: SpeedupChartProps) {
  const titleId = useId()
  const descriptionId = useId()
  const upperSpeedup = amdahl(MAX_CORES, parallelFraction).speedup
  const tickSpacing = 2 ** Math.max(0, Math.ceil(Math.log2(upperSpeedup / 4)))
  const yMax = 4 * tickSpacing
  const verticalTicks = Array.from({ length: 5 }, (_, index) => index * tickSpacing)

  function yCoordinate(value: number) {
    return baseline - (value / yMax) * plot.height
  }

  const curve = Array.from({ length: MAX_CORES }, (_, index) => {
    const coreCount = index + 1
    const point = amdahl(coreCount, parallelFraction)
    return `${xCoordinate(coreCount)},${yCoordinate(point.speedup)}`
  }).join(' ')
  const selectedX = xCoordinate(cores)
  const selectedY = yCoordinate(speedup)

  return (
    <svg
      className="amdahl-chart"
      viewBox="0 0 460 231"
      role="img"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <title id={titleId}>Aceleração ideal por quantidade de núcleos</title>
      <desc id={descriptionId}>
        De 1 a {MAX_CORES} núcleos para uma fração paralelizável de {Math.round(parallelFraction * 100)}%.
        O cenário selecionado tem {cores} núcleos e aceleração de {selectedLabel}.
      </desc>

      {verticalTicks.map((tick) => (
        <g key={tick}>
          <line x1={plot.left} x2={plot.left + plot.width} y1={yCoordinate(tick)} y2={yCoordinate(tick)} />
          <text x={plot.left - 10} y={yCoordinate(tick)} dominantBaseline="middle" textAnchor="end">{tick}</text>
        </g>
      ))}
      {horizontalTicks.map((tick) => (
        <g key={tick}>
          <line x1={xCoordinate(tick)} x2={xCoordinate(tick)} y1={plot.top} y2={baseline} />
          <text x={xCoordinate(tick)} y={baseline + 17} textAnchor="middle">{tick}</text>
        </g>
      ))}
      <text x={plot.left} y={15}>Aceleração (×)</text>
      <text x={plot.left + plot.width / 2} y={227} textAnchor="middle">Núcleos</text>
      <polyline className="amdahl-curve" fill="none" points={curve} />
      <line className="amdahl-marker-line" x1={selectedX} x2={selectedX} y1={selectedY} y2={baseline} />
      <circle cx={selectedX} cy={selectedY} r={5.5} />
    </svg>
  )
}
