# Fundamentação acadêmica e rastreabilidade

## Fonte principal
HENNESSY, John L.; PATTERSON, David A. A New Golden Age for Computer Architecture. *Communications of the ACM*, v. 62, n. 2, p. 48–60, fev. 2019. DOI 10.1145/3282307. PDF indicado pelo professor: https://www.doc.ic.ac.uk/~wl/teachlocal/arch/papers/cacm19golden-age.pdf . DOI: https://doi.org/10.1145/3282307. Consultado em 26/11/2026. Artigo de síntese histórica e prospectiva baseado em estudos e exemplos; não descrevê-lo como um único experimento.

## Mapa de conteúdo
| Módulo | Âncora no artigo | Mensagem |
|---|---|---|
| História | pp. 48–53; conclusão p. 60 | ISA conecta software e hardware; sucessos S/360 e x86/ARM, apostas malsucedidas iAPX-432 e Itanium; tecnologia, compiladores e ecossistema importam. |
| Limites | pp. 52–55, Figs. 2–6 | Fim do escalonamento de Dennard, desaceleração de Moore, limites de paralelismo e energia. Não afirmar que Moore literalmente acabou em data específica. |
| Amdahl | Fig. 5, p. 53, discussão p. 54 | Fração serial limita speedup ideal; sincronização real piora o cenário. |
| Software | Fig. 7, p. 54; discussão p. 56 | Exemplo de multiplicação de matrizes: linguagem, paralelismo, cache e SIMD, cumulativamente. |
| DSA | pp. 56–58, Fig. 8 | Paralelismo ajustado ao domínio, hierarquia de memória e precisão apropriada; TPU v1 é exemplo para inferência. |
| Futuro | pp. 55, 58–60; Fig. 9 p. 57 | Segurança, ISA aberta/RISC-V, prototipação ágil e ecossistemas; previsões são de 2019. |

Conexões com aulas: Semana 9 (ISA), Semana 12 (cache/localidade), Semana 15 (RISC/CISC), Semana 16 (Amdahl), Semana 18 (síntese). A apresentação deve enfatizar pelo menos uma conexão adicional; as quatro acima são propostas para o grupo.

## Modelo Amdahl (elaboração didática)
P = fração do tempo original paralelizável (0–1), N = núcleos inteiros positivos.
T(N)/T(1)=(1−P)+P/N; S(N)=1/T(N) relativo; eficiência=S(N)/N.
Casos: P=0, N=16 → 1×; P=1, N=16 → 16×; P=0,8 e N=8 → 3,333...×; P=0,99 e N=64 → 39,26× aproximadamente pelo modelo clássico (não rotular como reprodução numérica exata da Fig. 5). Sem overhead, desequilíbrio, memória ou energia modelados. Não afirmar que cada núcleo é igualmente rápido no hardware real.

## Dados publicados (Figura 7, p. 54)
| Etapa cumulativa | Speedup vs Python nativo |
|---|---:|
| Python original | 1 |
| C | 47 |
| + laços paralelos | 366 |
| + otimização de memória | 6727 |
| + SIMD | 62806 |

Gráfico autoral em escala logarítmica com números exibidos; exemplo específico em processador Intel multicore, reportado pelos autores com base no trabalho citado como ref. 24. Não é benchmark do navegador, não mede GPU/TPU, não promete ganho típico de C sobre Python. O próprio artigo ressalva o caráter extremo do caso e a disponibilidade de bibliotecas otimizadas. Não atribuir cada multiplicador acumulado isoladamente à última técnica.

## Simulação matricial (elaboração própria)
A=[[1,2],[3,4]], B=[[5,6],[7,8]], C=[[19,22],[43,50]]. Cij = soma de Aik×Bkj. CPU sequencial: células uma a uma; CPU paralela: células independentes distribuídas; array matricial: visualização de operações multiply-accumulate com propagação didática entre elementos. GPU: paralelismo de dados; não rotular GPU como TPU. Se mostrar pipeline sistólico, deslocar entradas de linhas/colunas coerentemente e acumular por PE; não alegar simulação cycle-accurate. Todos modos geram o mesmo C. Código ilustrativo pode ser pseudocódigo rotulado; não prometer que o editor executa Python/C ou código de GPU.

## Limites e revisão crítica
CPU flexível, GPU paralela e TPU especializada representam categorias, não um ranking universal. Desempenho depende de workload, transferência de dados, precisão, biblioteca/compilador e hardware. ISA aberta não significa implementação aberta. Não dizer que toda arquitetura moderna usa RISC-V ou que RISC é sempre melhor que CISC. Segurança e desempenho têm compromissos. A revisão contemporânea (2026) deve ser validada pelo integrante de pesquisa com fontes atuais antes de publicar afirmações sobre adoção recente; até lá mostrar perguntas críticas, não números atuais. Exemplos propostos para discussão: custo de portar código, suporte de ferramentas, dependência de fornecedor, eficiência e precisão.

## Regra de atribuição
Mostrar a fonte por módulo (autor, ano, figura/página quando aplicável); diagramas originais devem dizer 'representação didática, fora de escala'. Vídeos conceituais feitos por IA são referência estética, não evidência acadêmica. Não republicar figuras integrais do artigo sem verificar permissões; recriar gráfico dos dados com crédito. Pesquisa complementar fica em seção distinta com data e URL.
