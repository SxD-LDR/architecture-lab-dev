# Plano de testes — critérios de aceitação

Todos os testes abaixo são planejados, ainda não executados. Registrar PASS/FAIL/BLOCKED, ambiente, comando e evidência em STATUS. Não considerar screenshot isolado como teste funcional.

| ID | Requisito | Procedimento | Esperado |
|---|---|---|---|
| T01 | RF03 | n=1, p=0.8 | speedup=1, tempo=1, eficiência=1 |
| T02 | RF03 | n=16, p=0; n=16, p=1 | speedups 1 e 16, respectivamente |
| T03 | RF03 | n=8, p=0.8 | speedup≈3.3333, eficiência≈0.4167 |
| T04 | RF03 | n=0, p=1.1, NaN | domínio rejeita valores; UI não gera Infinity/NaN |
| T05 | RF04 | fixture 2×2 em todos os modos | [[19,22],[43,50]], 8 MACs úteis; nenhum número divergente |
| T06 | RF04 | play/pause/step/reset e troca de modo | sem duplicar passos, reset inicial, sem timer órfão |
| T07 | RF05 | verificar sequência e gráfico | 1,47,366,6727,62806; escala log, fonte p.54, ressalva, sem ranking GPU |
| T08 | RF02 | selecionar CPU/GPU/TPU, girar, reset | modelo, texto e legenda coerentes; câmera resetada |
| T09 | RF01/RF06 | entrar, avançar, voltar, reset e sair | todos estados navegáveis, sem travas, demo retorna ao início |
| T10 | RF07/RNF04 | forçar WebGL indisponível e reduced motion | fallback funcional; valores iguais, texto e teclado disponíveis |
| T11 | RNF02 | 1366×768, 1920×1080 e 390×844 | texto e controles sem sobreposição/corte, foco visível |
| T12 | RNF01 | bloquear internet externa após build, servir local | todas funcionalidades P0 carregam; nenhuma dependência de rede externa |
| T13 | RNF03 | navegar módulos em loop, medir FPS e estabilidade | alvo 30 FPS na máquina alvo ou qualidade baixa/fallback documentados; sem crescimento anormal |
| T14 | RNF05 | revisar conteúdo com pesquisa | fontes acessíveis, diferenças ISA/microarquitetura e simulação/medição claras |
| T15 | RNF06 | inspeção de build/repo | sem segredos, CDN, dados pessoais ou tracking |
| T16 | M05 | ensaio cronometrado com grupo | demo ≤4 min e seminário total 15–20 min; vídeo reserva disponível |
| T17 | RF08 | navegar capítulos por botões e scroll, pular | sem prender usuário; leitura preservada; reduced motion |

## Gates
M01: lint/typecheck/unit/build e smoke de navegação/3D ou fallback (T01–T04 parciais, T09 inicial). M02: T08, T10, T11. M03: T01–T07, T14 preliminar. M04: T09–T12, T15, T17 se P1. M05: T12–T16 em máquina alvo + revisão de pendências. Se ambiente cloud headless não suportar WebGL, teste fallback automaticamente, registre T08/T13 como BLOCKED até teste local; não alegue sucesso visual.

## Evidências
Armazenar screenshots identificáveis por milestone e viewport, logs resumidos, versões Node/npm, browser e SO; não incluir dumps de credenciais. Para visual, comparar estados de abertura, chip selecionado, Amdahl modificado, matriz em execução e modo apresentação com DESIGN_SYSTEM. CI automática deve rodar em PR; e2e quando browser instalado. Revisão humana da semântica científica e da clareza é obrigatória antes de entrega.
