# PRD — v1.0

## Contexto e público
Seminário universitário, quatro integrantes; o desenvolvedor produz a aplicação e os demais colaboram com pesquisa, slides e roteiro. Professor exige artigo técnico, explicação própria, articulação com outra semana, análise crítica, participação dos quatro, 15–20 min + 5 min de perguntas, entrega de slides no AVA 24 h antes. Software é apoio, não substituição dos slides. Não há requisito docente de software ou de quantidade de slides. Fonte: enunciado N2, seções 1–4, Semana 18.

## Problema e resultado esperado
O aluno frequentemente vê processadores como caixas pretas. Ao final, deve explicar (1) limites da melhoria de hardware genérico, (2) por que especializar para um domínio, (3) como algoritmo, paralelismo, memória e compilação afetam desempenho, (4) o custo em flexibilidade/portabilidade. Deve distinguir observação histórica, modelo idealizado e resultado de experimento publicado.

## Requisitos funcionais
| ID | Prioridade | Entrega e aceite |
|---|---|---|
| RF01 | P0 | Home com iniciar experiência, ir ao laboratório e modo apresentação; teclado e botões funcionam. |
| RF02 | P0 | Modelo 3D procedural de CPU, GPU e acelerador matricial inspirado na TPU v1; selecionar, girar, aproximar e restaurar câmera. Identificar abstração, unidades e memória; sem escala física falsa. |
| RF03 | P0 | Amdahl: 1–64 núcleos e 0–100% paralelizável; calcular speedup, tempo relativo, eficiência e gráfico; atualizar sem recarregar. |
| RF04 | P0 | Matriz 2×2: visualizar A, B, C e passos de multiplicar/acumular; trocar estratégias conceituais CPU sequencial, paralela e array matricial; resultado matemático idêntico. |
| RF05 | P0 | Figura 7: gráfico autoral logarítmico com 1, 47, 366, 6727, 62806; etapas cumulativas e fonte; não confundir com desempenho do RF04 ou GPU/TPU. |
| RF06 | P0 | Modo apresentação com trilha de 3–4 min, avançar/voltar, pausar, reset; saída ao laboratório e fonte acessível. |
| RF07 | P0 | Fallback 2D equivalente para ausência de WebGL/reduced motion; todas simulações e valores permanecem disponíveis. |
| RF08 | P1 | Experiência guiada por seis capítulos; abertura 3D com chip desmontável, transições controladas por scroll, opção de pular. |
| RF09 | P0 | Contextualização textual compacta de histórico, ISA aberta, segurança e desenvolvimento ágil de chips, com separação entre análise de 2019 e comentário contemporâneo. |
| RF10 | P1 | Destaques de fluxo de dados e componentes selecionáveis, painel de explicação e legenda persistente. |
| RF11 | P2 | Simulação térmica apenas qualitativa, sem temperatura/consumo fabricados; exploração mais profunda de RISC-V. |

P0 = obrigatório para a apresentação; P1 = acabamento condicionado aos P0; P2 = expansão posterior. Para RF08, a abertura simples e navegação textual já devem existir em P0 via RF01 e RF09; animação elaborada é P1.

## Não funcionais
- RNF01: execução offline após build, via servidor local; sem fontes, bibliotecas ou assets carregados de CDN.
- RNF02: desktop projetor 1366×768 e 1920×1080; layout utilizável a 390 px. UI em pt-BR, texto legível a distância.
- RNF03: objetivo de 30 FPS estáveis na máquina de apresentação em qualidade padrão; medir, não prometer. Qualidade baixa, limite de DPR e fallback disponíveis.
- RNF04: teclado, foco visível, controles com rótulos, explicação alternativa ao canvas e prefers-reduced-motion.
- RNF05: fontes para afirmações e créditos de figuras/assets, sem dados de performance fictícios.
- RNF06: sem login, API paga, coleta de dados, backend ou segredos; Git e lockfile.

## Critério de sucesso
Demonstração ensaiada em até quatro minutos, offline, com resultado determinístico e retorno ao estado inicial. Um aluno deve ser capaz de responder por que 16 núcleos não significam 16×, por que especialização ajuda e por que otimizar software importa. Avaliação final humana pelo grupo, não pelo agente.

## Pendências
Data da apresentação, hardware do projetor, aprovação dos recortes da pesquisa, nomes dos responsáveis restantes e autorização para tornar repositório público. Não bloquear M01 por essas pendências, mas confirmar antes de M05.
