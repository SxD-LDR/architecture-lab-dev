# Roadmap — execução por milestones

Não há data informada. Ordem por risco: validar renderização e fallback cedo, concluir conteúdo antes de efeitos. P0 primeiro. Cada milestone termina em PR/revisão e atualização de STATUS; não começar próxima com falhas obrigatórias.

| Marco | Escopo | Critério de saída |
|---|---|---|
| M00 | Documentação e referências | Grupo revisa escopo, direção aprovada, pendências registradas. |
| M01 | Fundação + vertical slice | React/TS/Vite, scripts, CI, home e lab mínimo navegáveis, um chip procedural interativo, Amdahl domínio e UI mínima, fallback; evidência browser/build. |
| M02 | Motor 3D + comparação | CPU/GPU/TPU, câmera e seleção, legenda, reset, conteúdo acadêmico, qualidade baixa e fallback equivalente. RF02/RF10. |
| M03 | Laboratórios acadêmicos | Amdahl completo, matriz determinística, gráfico Fig.7, explicações, fonte e testes. RF03–RF05/RF09. |
| M04 | Integração e acabamento | Modo apresentação, seis capítulos compactos, animações P1 se P0 OK, teclado/reduced motion, testes de fluxos e capturas. RF01/RF06–RF08. |
| M05 | Validação e entrega | Teste projetor/PC real, offline, ensaio ≤4min, vídeo reserva funcional, revisão científica pelo grupo, release após autorização. |

## Estratégia de contingência
Se prazo curto: M01–M03 + modo apresentação simples antes de scroll cinematográfico. Priorizar RF02–RF07 com 3D procedural simplificado. Se GPU do projetor falhar, fallback SVG/HTML. Se M04 visual ficar instável, remover efeitos P1, não sacrificar correção. Se Cloud não executar WebGL, Codex valida fallback e solicita evidência local; não inventar sucesso.

## Entregas por PR
Cada PR inclui objetivo, IDs RF/RNF, decisões, comandos e resultados, screenshots para UI, riscos e checklist do TEST_PLAN. Branches sugeridas feat/m01-foundation, feat/m02-architecture, feat/m03-labs, feat/m04-presentation, release/m05. Não sobrepor alterações concorrentes no mesmo módulo; coordenar contratos antes de paralelizar. Merge humano.
