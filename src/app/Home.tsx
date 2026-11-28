import { ArrowRight } from 'lucide-react'

const modules = [
  { route: '#laboratorio', title: 'Processador', description: 'Conheça os componentes e o funcionamento de um processador.' },
  { route: '#amdahl', title: 'Lei de Amdahl', description: 'Entenda o impacto do paralelismo no desempenho.' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Do código ao silício</p>
            <h1>Uma nova era<br className="desktop-break" /> da <em>computação</em></h1>
            <p className="hero-description">Explore a arquitetura dos processadores e descubra como o paralelismo influencia o desempenho.</p>
            <div className="actions">
              <a className="button primary" href="#experiencia">Iniciar experiência</a>
              <a className="button" href="#laboratorio">Abrir laboratório</a>
            </div>
          </div>
          <img className="hero-image" src={import.meta.env.BASE_URL + 'chip-hero.webp'} width="1200" height="800" alt="Ilustração de um processador desmontado com tampa metálica, chip e substrato sobre uma placa de circuito." fetchPriority="high" />
        </div>
      </section>
      <nav className="home-modules" aria-label="Acesso rápido aos módulos">
        {modules.map(({ route, title, description }) => (
          <a key={route} href={route}>
            <span><strong>{title}</strong><span>{description}</span></span>
            <ArrowRight aria-hidden="true" />
          </a>
        ))}
      </nav>
    </>
  )
}
