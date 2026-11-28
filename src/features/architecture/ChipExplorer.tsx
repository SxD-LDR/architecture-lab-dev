import { Maximize2, RotateCcw, RotateCw, ZoomIn, ZoomOut } from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { chipPartIds, chipParts, type ChipPart, type ViewAction, type ViewCommand } from './chipParts'
import ChipSchematic from './ChipSchematic'
import SceneBoundary from './SceneBoundary'
import './chip-explorer.css'

const ChipScene = lazy(() => import('../../scene/ChipScene'))
const initialCommand: ViewCommand = { action: 'reset', revision: 0 }
const initialDiagram = { rotation: 0, zoom: 1 }

const viewControls = [
  { action: 'rotate-left', label: 'Girar à esquerda', Icon: RotateCcw },
  { action: 'rotate-right', label: 'Girar à direita', Icon: RotateCw },
  { action: 'zoom-in', label: 'Aproximar', Icon: ZoomIn },
  { action: 'zoom-out', label: 'Afastar', Icon: ZoomOut },
  { action: 'reset', label: 'Restaurar vista', Icon: Maximize2 },
] as const satisfies ReadonlyArray<{ action: ViewAction; label: string; Icon: typeof RotateCcw }>

function supportsWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    if (!context) return false
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

export default function ChipExplorer() {
  const [selected, setSelected] = useState<ChipPart>('cores')
  const [webGL, setWebGL] = useState<boolean | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [manual2D, setManual2D] = useState(false)
  const [command, setCommand] = useState(initialCommand)
  const [diagram, setDiagram] = useState(initialDiagram)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReducedMotion(motion.matches)
    updateMotion()
    motion.addEventListener('change', updateMotion)
    setWebGL(supportsWebGL())
    return () => motion.removeEventListener('change', updateMotion)
  }, [])

  const onSceneFailure = useCallback(() => setWebGL(false), [])
  const canSwitchMode = webGL === true && !reducedMotion
  const showScene = canSwitchMode && !manual2D

  function runViewAction(action: ViewAction) {
    if (showScene) {
      setCommand((previous) => ({ action, revision: previous.revision + 1 }))
      return
    }

    if (action === 'reset') {
      setDiagram(initialDiagram)
    } else if (action === 'rotate-left' || action === 'rotate-right') {
      const angle = action === 'rotate-left' ? -15 : 15
      setDiagram((previous) => ({ ...previous, rotation: (previous.rotation + angle) % 360 }))
    } else {
      const direction = action === 'zoom-in' ? 0.1 : -0.1
      setDiagram((previous) => ({ ...previous, zoom: Math.max(0.6, Math.min(1.45, previous.zoom + direction)) }))
    }
  }

  function toggleMode() {
    setCommand(initialCommand)
    setDiagram(initialDiagram)
    setManual2D((previous) => !previous)
  }

  let sceneStatus = showScene ? 'Vista 3D' : 'Vista 2D'
  if (webGL === null) sceneStatus = 'Verificando suporte a WebGL'
  else if (reducedMotion) sceneStatus = 'Vista 2D · movimento reduzido'
  else if (!webGL) sceneStatus = 'Vista 2D · WebGL indisponível'

  return (
    <section className="chip-explorer" aria-label="Explorador de processador">
      <figure className="chip-explorer__figure">
        <div className="chip-explorer__viewport">
          {showScene ? (
            <SceneBoundary onFailure={onSceneFailure}>
              <Suspense fallback={<p className="chip-explorer__loading">Carregando modelo 3D…</p>}>
                <ChipScene
                  selected={selected}
                  command={command}
                  onSelect={setSelected}
                  onFailure={onSceneFailure}
                />
              </Suspense>
            </SceneBoundary>
          ) : (
            <ChipSchematic selected={selected} rotation={diagram.rotation} zoom={diagram.zoom} />
          )}
        </div>
        <figcaption className="chip-explorer__caption">
          <div>
            <strong role="status">{sceneStatus}</strong>
            <span>{showScene ? 'Arraste para girar ou use os controles.' : 'Vista superior esquemática.'}</span>
          </div>
          <div className="chip-explorer__navigation" role="group" aria-label="Controles da vista">
            {viewControls.map(({ action, label, Icon }) => (
              <button type="button" key={action} onClick={() => runViewAction(action)} aria-label={label} title={label}>
                <Icon size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </figcaption>
      </figure>

      <div className="chip-explorer__panel">
        <div>
          <h1>Processador</h1>
          <p>Selecione um componente para entender sua função no conjunto.</p>
        </div>
        <div className="chip-explorer__parts" role="group" aria-label="Componentes do processador">
          {chipPartIds.map((part) => (
            <button
              type="button"
              key={part}
              onClick={() => setSelected(part)}
              aria-pressed={selected === part}
            >
              <span className="chip-explorer__sample" style={{ backgroundColor: chipParts[part].color }} aria-hidden="true" />
              {chipParts[part].name}
            </button>
          ))}
        </div>
        <div className="chip-explorer__detail" aria-live="polite">
          <h2>{chipParts[selected].name}</h2>
          <p>{chipParts[selected].description}</p>
        </div>
        <div className="chip-explorer__notes">
          {canSwitchMode ? (
            <button type="button" className="chip-explorer__mode" onClick={toggleMode}>
              {showScene ? 'Usar vista 2D' : 'Usar vista 3D'}
            </button>
          ) : null}
          <p>Representação didática, fora de escala.</p>
          <a href="https://doi.org/10.1145/3282307">Hennessy e Patterson (2019)</a>
        </div>
      </div>
    </section>
  )
}
