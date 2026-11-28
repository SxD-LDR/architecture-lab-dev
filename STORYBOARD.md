# Storyboard — experiência e apresentação

## Trilha Experience (P1 em animações; narrativa compacta P0)
| Cena | Ação e câmera | Conteúdo | Controle/saída |
|---|---|---|---|
| E01 Abertura | chip ao centro, dolly suave, layers explodem por distância controlada | ISA como contrato entre software e hardware | iniciar, pular, reset |
| E02 Evolução | corte/crossfade para diagrama temporal e comparação single/multicore | S/360, CISC/RISC, lições 432/Itanium, multicore | próximo/anterior |
| E03 Limites | núcleos ativos, tarefas seriais destacadas; sem calor numérico | Dennard, Moore, Amdahl | abrir simulação |
| E04 Especialização | CPU/GPU/TPU dispostas no mesmo plano; orbit individual | flexibilidade, paralelismo e DSA | selecionar e inspecionar |
| E05 Código ao silício | painel de código/algoritmo e dados em matriz; câmera fixa para leitura | loops, localidade, SIMD e array matricial | play/pause/step/reset, gráfico do artigo |
| E06 Síntese | chips e memória integrados, visão ampla | ISA aberta, segurança, desenvolvimento ágil, trade-offs para software | abrir fontes/lab |

Capítulos acessíveis por navegação explícita. Scroll é aprimoramento, não requisito para completar a experiência. A interação no canvas não captura o scroll da página sem intenção clara.

## Trilha Lab — fluxo independente
L1 Arquiteturas: CPU/GPU/TPU, legenda, câmera e selecionar componente. L2 Paralelismo: N/P, curva, tempo e eficiência. L3 Matrizes: A/B/C, algoritmo ilustrativo, estratégias, passos. L4 Otimização: Figura 7, etapas cumulativas, fonte e ressalvas. Cada módulo tem link para fonte e botão reset. Estados persistem durante navegação da sessão apenas se isso não prejudicar demo; reset global sempre disponível.

## Roteiro de demonstração (3min40s, dentro do tempo total de 15–20min)
| Tempo | Ação | Fala sugerida |
|---|---|---|
| 0:00–0:30 | Home e comparar CPU/GPU/TPU | Arquiteturas são adequadas a tipos diferentes de trabalho. |
| 0:30–1:15 | Amdahl 80%, N=1/8/16 | A parcela serial limita o ganho, mesmo com muitos núcleos. |
| 1:15–2:10 | Matriz, escolher CPU e array | O resultado matemático é igual; a organização do processamento muda. |
| 2:10–3:05 | Fig. 7 e etapas | Software, memória e SIMD ajudam a explorar o hardware; números são históricos. |
| 3:05–3:40 | Síntese | Especialização tem vantagens e custos; engenheiro precisa escolher e medir. |

O modo apresentação deve ter próximo/anterior, índice, pausa, reset, fontes e saída. A fala é sugestão, não requisito docente. Integrante de roteiro ajusta com grupo. Plano B: vídeo capturado da aplicação funcional (não os vídeos conceituais) e slides com gráfico e resultados estáticos.
