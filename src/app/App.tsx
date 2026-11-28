import { lazy, Suspense, useEffect, useRef, useSyncExternalStore } from 'react'
import { ArrowRight, Cpu, ExternalLink } from 'lucide-react'
import Home from './Home'

const ChipExplorer = lazy(() => import('../features/architecture/ChipExplorer'))
const AmdahlLab = lazy(() => import('../features/amdahl/AmdahlLab'))

const routes = ['inicio', 'experiencia', 'laboratorio', 'amdahl', 'fontes'] as const
type Route = typeof routes[number]

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function readRoute() {
  const hash = window.location.hash.slice(1)
  return routes.find((route) => route === hash) ?? 'inicio'
}

const article = 'https://doi.org/10.1145/3282307'

function Experience() {
  return (
    <section className="reading">
      <h1>Do código ao silício</h1>
      <p>A arquitetura do conjunto de instruções (ISA) define a interface que o software usa para controlar o processador. A microarquitetura define como o hardware implementa essa interface. Processadores com a mesma ISA podem organizar seus núcleos e caches de maneiras diferentes.</p>
      <p>Comece pela anatomia de uma CPU e depois explore como a parcela serial de um programa limita os ganhos de paralelismo.</p>
      <div className="actions">
        <a className="button primary" href="#laboratorio">Explorar a CPU <ArrowRight size={18} aria-hidden="true" /></a>
        <a className="button" href="#inicio">Voltar ao início</a>
      </div>
      <p className="source-note">Hennessy e Patterson, 2019, pp. 48–53. <a href="#fontes">Ver referência</a>.</p>
    </section>
  )
}

function Sources() {
  return (
    <section className="reading">
      <h1>Fontes</h1>
      <p>HENNESSY, John L. e PATTERSON, David A. <cite>A New Golden Age for Computer Architecture.</cite> Communications of the ACM, v. 62, n. 2, pp. 48–60, 2019.</p>
      <p><a className="source-link" href={article}>Ler o artigo oficial <ExternalLink size={16} aria-hidden="true" /></a></p>
      <p>A Lei de Amdahl é discutida na Figura 5 e nas pp. 53–54. Os valores do simulador são calculados pelo modelo idealizado. As ilustrações e o modelo da CPU são representações didáticas, fora de escala.</p>
      <p>Os vídeos fornecidos pelo desenvolvedor e a arte gerada para a Home serviram à direção visual.</p>
    </section>
  )
}

function Lab({ route }: { route: 'laboratorio' | 'amdahl' }) {
  return (
    <section className="lab">
      <nav className="module-nav" aria-label="Módulos do laboratório">
        <a href="#laboratorio" aria-current={route === 'laboratorio' ? 'page' : undefined}>Processador</a>
        <a href="#amdahl" aria-current={route === 'amdahl' ? 'page' : undefined}>Lei de Amdahl</a>
      </nav>
      <Suspense fallback={<p role="status">Carregando módulo…</p>}>
        {route === 'laboratorio' ? <ChipExplorer /> : <AmdahlLab />}
      </Suspense>
    </section>
  )
}

export default function App() {
  const route: Route = useSyncExternalStore(subscribe, readRoute)
  const main = useRef<HTMLElement>(null)
  const previousRoute = useRef(route)
  useEffect(() => {
    if (previousRoute.current === route) return
    previousRoute.current = route
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [route])

  return (
    <>
      <a className="skip-link" href="#conteudo" onClick={(event) => {
        event.preventDefault()
        main.current?.focus()
      }}>Ir para o conteúdo</a>
      <header className="site-header">
        <div className="site-bar">
          <a className="brand" href="#inicio" aria-current={route === 'inicio' ? 'page' : undefined}>
            <Cpu aria-hidden="true" /> Architecture Lab 3D
          </a>
          <nav aria-label="Navegação principal">
            <a href="#experiencia" aria-current={route === 'experiencia' ? 'page' : undefined}>Experiência</a>
            <a href="#laboratorio" aria-current={route === 'laboratorio' || route === 'amdahl' ? 'page' : undefined}>Laboratório</a>
            <a href="#fontes" aria-current={route === 'fontes' ? 'page' : undefined}>Fontes</a>
          </nav>
        </div>
      </header>
      <main id="conteudo" ref={main} tabIndex={-1} className={route === 'inicio' ? 'home' : 'page'}>
        {route === 'inicio' && <Home />}
        {route === 'experiencia' && <Experience />}
        {(route === 'laboratorio' || route === 'amdahl') && <Lab route={route} />}
        {route === 'fontes' && <Sources />}
      </main>
    </>
  )
}
