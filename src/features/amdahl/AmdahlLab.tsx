import { useId, useState } from 'react'
import { amdahl, MAX_CORES } from '../../domain/amdahl'
import { SpeedupChart } from './SpeedupChart'
import './amdahl.css'

const defaultCores = 8
const defaultPercent = 80
const decimal = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const percent = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export default function AmdahlLab() {
  const [cores, setCores] = useState(defaultCores)
  const [parallelPercent, setParallelPercent] = useState(defaultPercent)
  const headingId = useId()
  const coresId = useId()
  const parallelId = useId()
  const parallelFraction = parallelPercent / 100
  const result = amdahl(cores, parallelFraction)
  const speedup = `${decimal.format(result.speedup)}×`

  function resetParameters() {
    setCores(defaultCores)
    setParallelPercent(defaultPercent)
  }

  return (
    <section className="amdahl" aria-labelledby={headingId}>
      <header className="amdahl-heading">
        <h1 id={headingId}>Lei de Amdahl</h1>
        <p>Explore como a parte serial de uma tarefa limita o ganho ao adicionar núcleos.</p>
      </header>

      <div className="amdahl-layout">
        <figure className="amdahl-panel amdahl-figure">
          <figcaption>
            <h2>Curva de aceleração</h2>
            <p>Ganho ideal em relação à execução em um núcleo.</p>
          </figcaption>
          <SpeedupChart
            cores={cores}
            parallelFraction={parallelFraction}
            speedup={result.speedup}
            selectedLabel={speedup}
          />
          <div className="amdahl-chart-key">
            <span><i aria-hidden="true" /> Curva de Amdahl</span>
            <span><i aria-hidden="true" /> Cenário atual</span>
          </div>
        </figure>

        <div className="amdahl-panel amdahl-controls">
          <h2>Parâmetros</h2>
          <div className="amdahl-control">
            <label htmlFor={coresId}>Núcleos</label>
            <span aria-hidden="true">{cores}</span>
            <input
              id={coresId}
              type="range"
              min={1}
              max={MAX_CORES}
              value={cores}
              onChange={(event) => setCores(event.currentTarget.valueAsNumber)}
            />
            <small aria-hidden="true">1</small>
            <small aria-hidden="true">{MAX_CORES}</small>
          </div>
          <div className="amdahl-control">
            <label htmlFor={parallelId}>Fração paralelizável</label>
            <span aria-hidden="true">{parallelPercent}%</span>
            <input
              id={parallelId}
              type="range"
              min={0}
              max={100}
              value={parallelPercent}
              aria-valuetext={`${parallelPercent}%`}
              onChange={(event) => setParallelPercent(event.currentTarget.valueAsNumber)}
            />
            <small aria-hidden="true">0%</small>
            <small aria-hidden="true">100%</small>
          </div>

          <dl className="amdahl-metrics" aria-live="polite">
            <div><dt>Aceleração</dt><dd data-testid="speedup">{speedup}</dd></div>
            <div><dt>Tempo relativo</dt><dd data-testid="relative-time">{percent.format(result.relativeTime)}</dd></div>
            <div><dt>Eficiência</dt><dd data-testid="efficiency">{percent.format(result.efficiency)}</dd></div>
          </dl>
          <button className="amdahl-reset" type="button" onClick={resetParameters}>
            Restaurar parâmetros
          </button>
        </div>
      </div>

      <p className="amdahl-note">
        Modelo teórico para uma tarefa fixa, sem custos de comunicação, sincronização, memória ou
        desequilíbrio entre núcleos. O tempo relativo usa um núcleo como referência e a eficiência
        divide a aceleração pela quantidade de núcleos.
      </p>
      <p className="amdahl-note">
        Fonte acadêmica ·{' '}
        <a href="https://doi.org/10.1145/3282307">
          Hennessy e Patterson (2019), Fig. 5, p. 53 e discussão na p. 54
        </a>
      </p>
    </section>
  )
}
