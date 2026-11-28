# Arquitetura técnica — decisões iniciais

Frontend estático: React + TypeScript + Vite, Three.js + React Three Fiber + Drei. CSS via tokens e CSS modules ou Tailwind se justificado; preferir solução simples. Zustand apenas se estado compartilhado realmente exigir; animação por R3F e CSS inicialmente, GSAP/ScrollTrigger opcional para P1; gráfico SVG autoral (ou biblioteca justificada). Escolher versões compatíveis e suportadas no ambiente; fixar lockfile e versão Node LTS compatível no M01. Não fixar versões fictícias nesta fase.

## Organização proposta
```
src/
  app/              # navegação, providers, layout, rotas ou estado
  features/
    experience/     # capítulos e câmera guiada
    architecture/   # comparação e descrições
    amdahl/         # controles, gráfico, estado
    matrix/         # visualização e passos
    optimization/   # dados da Figura 7
    presentation/  # trilha curta e reset
  domain/           # funções puras, tipos e dados verificáveis
  scene/            # modelos, iluminação, câmera, recursos reutilizáveis
  ui/               # controles, acessibilidade, painéis e legenda
  content/          # textos pt-BR e fontes
  styles/           # tokens e responsividade
  tests/            # testes de unidade e integração
public/             # assets locais licenciados
tests/e2e/          # fluxos Playwright
```
A estrutura pode mudar com justificativa; dependência unidirecional: UI/scene consomem domain, domain não importa React/Three. Estado de playback separado do cálculo; renderização é projeção do estado, não fonte de verdade.

## Contratos de domínio
- `amdahl(n, p)` recebe n inteiro 1–64, p finito 0–1; retorna tempo relativo, speedup e eficiência. Inputs inválidos rejeitados ou normalizados no UI de forma explícita; domínio rejeita inválidos. Sem arredondar internamente.
- `multiply(A,B)` valida dimensões, retorna matriz; MVP usa fixture 2×2 da fundamentação. `buildSteps(A,B,mode)` cria sequência determinística de eventos didáticos (input, MAC, output), com estados por célula e resultado final. Modos não representam latência física. Caso implementar array sistólico, validar propagação e resultado; se não, nomear visualização conceitual de MAC.
- `optimizationStages`: dado estático com ids estáveis, label, fator, unidade, referência, nota. Sem chamadas remotas.
- `ArchitectureSpec`: id cpu/gpu/tpu, descrição, componentes, limites, fontes, geometrias abstratas; separação entre conteúdo e renderer.
- Playback: idle/running/paused/complete, step/reset; controle por usuário e cancelamento na troca de módulo.

## Renderização e qualidade
Um canvas ativo por tela; instancing/reuso para PEs e partículas, poucos materiais, DPR limitado, iluminação econômica; dispose de recursos criados manualmente. Use detecção de WebGL e error boundary para fallback. Fallback preserva o domínio e navegação; reduced motion desativa movimento automático. Não exigir WebGPU. Testar WebGL em máquina real além do cloud. Não usar physics engine, backend, Docker ou Blender como pré-requisito.

## Build e execução
M01 cria scripts `dev`, `lint`, `typecheck`, `test` (não watch), `build`, `preview`, `test:e2e`; npm ci com lockfile. Playwright opcional para browser manual, obrigatório como teste repetível para M04; Vitest para funções puras. Servir build via `npm run preview -- --host 0.0.0.0` no ambiente cloud; apresentação local pode usar servidor estático já instalado. Offline em runtime significa servidor local e assets locais, não abrir dist/index.html por file://. Antes da apresentação, preparar dependências e build com internet, desligar rede externa, validar. No GitHub, PRs revisadas; CI lint/typecheck/unit/build. E2E e screenshots se ambiente permitir; nenhum segredo.
