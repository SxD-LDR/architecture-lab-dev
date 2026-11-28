# M01 — Revisão independente

A branch entrega a fundação React/TypeScript/Vite, Home e introdução em pt-BR, inspeção procedural de CPU com Three.js, React Three Fiber e Drei, fallback 2D e simulação inicial da Lei de Amdahl. O [registro de validação](STATUS.md) contém ambiente, comandos, correções e evidências. A [CI](.github/workflows/ci.yml) executa os gates em PR.

## Critérios de aceitação

| Critério M01 | Estado | Evidência |
|---|---|---|
| Fundação, scripts, lockfile e CI | PASS local · CI hospedada pendente | `npm ci` limpo; lint, typecheck e build aprovados; [workflow](.github/workflows/ci.yml) |
| Home, introdução e laboratório navegáveis · T09 inicial | PASS | Playwright percorre Home → Experiência → CPU → Amdahl → Fontes → Home e verifica foco por teclado. [Home](artifacts/m01-home-1366x768.png) |
| Uma CPU procedural interativa · RF02 no recorte M01 | PASS · WebGL2 por software | Teste Playwright compara quadros após arraste, rotação, zoom, reset e seleção. [CPU 3D com cache](artifacts/m01-cpu-3d-cache.png) |
| Amdahl · T01–T04 | PASS | 13 testes unitários, incluindo limites e 6.464 pares de entradas; Playwright verifica alteração, extremos e reset. [64 núcleos, 80%](artifacts/m01-amdahl-64-nucleos.png) |
| Fallback 2D e preferência por movimento reduzido · T10 parcial | PASS | Troca manual, ausência e perda real de contexto simulada via extensão WebGL; diagrama e cálculo seguem disponíveis. [Cache no fallback](artifacts/m01-cpu-2d-cache.png) |
| Layout e evidência de navegador · T11 parcial | PASS | Home e módulos sem rolagem horizontal em 1366×768, 1920×1080 e 390×844. [1920×1080](artifacts/m01-home-1920x1080.png) · [390×844](artifacts/m01-home-390x844.png) |
| Execução local sem rede externa · RNF01 no recorte M01 | PASS | Build exercitado com requisições externas bloqueadas e zero tentativas de acesso externo |
| Desempenho no equipamento-alvo · T13 | PENDENTE, gate posterior | SwiftShader prova o fluxo funcional; FPS sustentado e estabilidade exigem medição na máquina de apresentação |

## Renderização e movimento

O laboratório cria malhas, materiais, luzes e câmera em código. O [modelo](src/scene/ChipModel.tsx) e a [cena](src/scene/ChipScene.tsx) rodam num canvas WebGL2. O Drei atualiza a órbita em resposta ao arraste; comandos também mudam a câmera e solicitam um novo quadro. Com `frameloop="demand"`, a GPU renderiza conforme as interações e alterações de estado, sem animação automática contínua. A desmontagem é uma composição fixa de malhas, e as transições de botões são CSS. O fallback renderiza um diagrama SVG. A Home exibe uma ilustração estática em WebP. O build foi inspecionado e não contém MP4 ou WebM. Os dois vídeos conceituais ficam na raiz do checkout e são usados para referência artística.

## Avisos e impacto

| Aviso | Gravidade e impacto | Tratamento possível |
|---|---|---|
| `THREE.Clock` deprecado em execução | Baixa para a M01. A criação ocorre internamente no Fiber 9.8.2 com Three.js r187. As interações e o fallback passaram. Uma futura remoção da API pode afetar a inicialização após atualização de dependências. | Acompanhar uma versão do Fiber com substituição pela API de tempo vigente. Atualizar Fiber, Drei e Three como conjunto compatível e repetir os testes de câmera, seleção e contexto. |
| Módulo `ChipScene` excede o limite de aviso do Vite | Moderada para a primeira abertura do 3D. O módulo minificado tem cerca de 940 kB, ou 249 kB em gzip segundo o Vite. Custo de carregamento, análise e compilação pode ser visível em PCs modestos. A Home, Amdahl e a vista 2D automática têm caminho separado do módulo 3D. O aviso de tamanho não fornece uma medida de FPS. | Medir carregamento inicial do 3D, tempo até interação e custo de CPU no equipamento-alvo. Inspecionar a composição do chunk para identificar imports caros; avaliar separação de módulos por uso ou antecipação do download quando houver intenção de abrir o 3D. Preservar o caminho leve do fallback e repetir o teste offline. |

## Autoavaliação visual

| Referência | Comparação com a M01 | Melhoria proposta para marcos posteriores |
|---|---|---|
| `159815.mp4` | Os frames combinam câmera próxima, carcaça metálica, desmontagem em profundidade, trilhas de dados iluminadas e sobreposição de código. A Home preserva as camadas e a paleta, com texto e CTAs em coluna própria. A CPU do laboratório usa formas mais abstratas, grade discreta e explicação fora da cena; o dissipador já aparece deslocado. | Considerar um controle reversível de expansão por camadas e enquadramentos focados por componente, com preferência por movimento reduzido. Associar fluxo de dados a conceitos específicos em vez de replicar os efeitos do vídeo. |
| `159814.mp4` | Os frames contrastam vários chips em uma placa escura e usam densidade de estruturas, escala comparativa e destaques em azul e âmbar. A M01 preserva o contraste grafite/metal e a legenda por componentes, com uma CPU isolada e sem vista comparativa. | Reusar câmera e base visual consistentes na comparação entre arquiteturas. Manter rótulos equivalentes em 3D e 2D e diferenciar as categorias por organização didática, sem sugerir escala física nem ranking de desempenho. |

As propostas ficam para revisão futura. A aprovação visual e acadêmica do grupo continua pendente.
