# Status do projeto — 28/11/2026

## M01 — Fundação e fluxo inicial

- Branch local `m01-foundation`, baseada em `dc7d2bf` de `origin/main`.
- Home em pt-BR com experiência introdutória, acesso ao laboratório e fontes. A navegação funciona por links e transfere o foco para o conteúdo.
- CPU procedural interativa com seleção de substrato, núcleos, cache, interconexão e dissipador. A câmera permite girar, aproximar, afastar e restaurar. O diagrama 2D mantém a seleção e as explicações quando o 3D é desativado ou fica indisponível.
- Lei de Amdahl com 1–64 núcleos, 0–100% de fração paralelizável, curva, aceleração, tempo relativo e eficiência. O cenário inicial é de oito núcleos e 80% de fração paralelizável. O texto identifica hipóteses e fonte.
- CI de PR com instalação pelo lockfile e gates de lint, tipos, testes unitários, build e Playwright. As cenas de comparação, laboratórios de matriz e otimização e o modo apresentação pertencem a marcos posteriores.

## Decisões e ocorrências

- O checkout provisionado estava no commit inicial. A branch de trabalho foi criada da revisão mais recente da `main` remota, onde os documentos e os vídeos estão na raiz. Os arquivos de documentação foram atualizados no local existente.
- A extração de frames dos dois vídeos confirmou a direção de luz, metal, camadas e trilhas. A Home usa uma arte editorial gerada para a M01, convertida para WebP local. O laboratório usa geometria procedural e mantém a renderização 3D em um módulo de carregamento sob demanda.
- O cache padrão do npm em `/home/agent` estava fora da área gravável do sandbox. A instalação no Cloud usou `--cache /tmp/m01-npm`, com as verificações padrão do npm.
- O teste exaustivo encontrou eficiência ligeiramente superior a 100% em alguns estados totalmente paralelizáveis por arredondamento de ponto flutuante. A forma equivalente `1 + (N − 1)(1 − P)` para o tempo escalado preserva esse limite sem arredondar os resultados internamente.
- O Vite emite aviso de tamanho para o módulo da cena, carregado ao abrir a vista 3D. O Fiber usa `THREE.Clock`, que gera aviso de depreciação no Three.js. O teste em SwiftShader verifica o fluxo funcional. A meta de FPS no equipamento da apresentação e a revisão científica e visual pelo grupo continuam pendentes.

## Validação

Ambiente Cloud Debian 13, Node 24.22.3, npm 11.19.1, Chromium 156.0.8078.79 e Playwright 1.65.1. A renderização 3D foi exercitada via ANGLE SwiftShader.

| Comando ou critério | Resultado |
|---|---|
| `npm run lint` | PASS |
| `npm run typecheck` | PASS |
| `npm test` | PASS, 13 testes. T01–T04 e 6.464 combinações de entradas inteiras dos controles |
| `npm run build` | PASS |
| `npm ci` em diretório limpo | PASS, 234 pacotes instalados a partir do lockfile |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium PLAYWRIGHT_CAPTURE_M01=1 npm run test:e2e` | PASS, 9 testes no build de produção, sem testes pulados |
| T09 inicial | PASS, Home → Experiência → CPU → Amdahl → Fontes → Home, incluindo navegação por teclado e foco |
| RF02 parcial / T10 parcial | PASS, renderização da CPU, arraste, rotação e zoom por botão, restauração, seleção de cache, troca manual, perda de contexto, WebGL indisponível e preferência por movimento reduzido. Comparação CPU/GPU/TPU fora da M01 |
| T11 parcial | PASS, Home e módulos sem rolagem horizontal em 1366×768, 1920×1080 e 390×844 |
| RNF01 para o fluxo M01 | PASS, navegação e simulação no build com rede externa bloqueada e zero requisições externas |
| T13 / máquina-alvo | PENDENTE, FPS sustentado e estabilidade serão medidos no equipamento de apresentação |

A primeira rodada de navegador revelou um 404 do favicon, corrigido com um ícone local. A execução simultânea de builds podia remover `dist/` durante o teste. A rodada final foi serializada e usou um servidor Playwright dedicado, em porta estrita. A restauração no 2D passou a verificar a transformação do SVG para evitar comparação de pixels dependente do estado de foco. A reconstrução e o fluxo final passaram após as correções.

## Evidências e inspeção visual

- Home [1366×768](artifacts/m01-home-1366x768.png), [1920×1080](artifacts/m01-home-1920x1080.png) e [390×844](artifacts/m01-home-390x844.png).
- Cache selecionado na [CPU 3D](artifacts/m01-cpu-3d-cache.png) e no [fallback 2D](artifacts/m01-cpu-2d-cache.png).
- [Amdahl com 64 núcleos e 80%](artifacts/m01-amdahl-64-nucleos.png), mostrando 4,71× no modelo idealizado.

Comparei a Home ao conceito visual no tamanho nativo de 1672×941. A hierarquia do título, a ordem e o texto da navegação e dos CTAs, a grade sobre fundo escuro, a composição em duas colunas e a faixa de módulos foram preservadas. A placa ao redor do chip é mais discreta na ilustração final. Ampliei a imagem no desktop e ajustei a largura da descrição para equilibrar o bloco de texto. No mobile, texto, imagem e atalhos são empilhados. O plugin Browser estava indisponível e as capturas foram feitas com Playwright/Chromium.

## Revisão

Diff local preparado para revisão humana. Aprovação científica e visual do grupo, CI hospedada em GitHub e validação física ainda pendentes. A M02 aguarda aprovação humana.
