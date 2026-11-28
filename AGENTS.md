# AGENTS.md — Architecture Lab 3D

## Missão e ordem de leitura
Leia README.md, docs/PRD.md, docs/ACADEMIC_FOUNDATION.md, docs/DESIGN_SYSTEM.md, docs/STORYBOARD.md, docs/ARCHITECTURE.md, docs/ROADMAP.md, docs/TEST_PLAN.md e docs/STATUS.md. A tarefa atual e os critérios da milestone governam o escopo; se documentos conflitarem, preserve precisão acadêmica e segurança, documente o conflito e escolha a menor solução reversível.

## Autonomia autorizada
- Inspecione o repositório e o ambiente, planeje, implemente, execute, revise e corrija sem pedir confirmação para decisões locais e reversíveis: componentes, geometria procedural, layout, testes, refatorações pequenas e dependências justificadas.
- Use ferramentas disponíveis, incluindo browser/Playwright quando possível. Veja a interface em execução; não conclua qualidade visual por inspeção de código apenas. Se WebGL não estiver disponível, teste o fallback e declare a limitação.
- Se um teste falhar, reproduza, diagnostique, aplique correção mínima, rode novamente e registre evidências. Não mascare falhas, desabilite testes, invente logs ou alegue validações não realizadas.
- Se houver agentes auxiliares disponíveis, delegue subtarefas independentes (conteúdo/teste visual/3D) com arquivos e critérios delimitados; integre e verifique os resultados. Não presuma acesso a outros modelos ou capacidade de subagentes.
- Faça melhorias iterativas dentro da milestone. Evite uma sequência de perguntas sobre escolhas triviais; registre decisões e siga. Após duas tentativas sem progresso real em um bloqueio, tente alternativa simples, preserve fallback e reporte.
- Pare para decisão humana somente se houver mudança material de escopo, custo, credenciais, exposição pública, licença duvidosa, alteração de tese científica ou ação irreversível. Nunca publique, faça merge em main, modifique permissões ou use segredos sem autorização.

## Qualidade de engenharia
- TypeScript estrito, componentes pequenos, lógica de simulação pura separada de UI e renderização; mantenha dependências mínimas e lockfile.
- Não adicione backend, banco, autenticação, telemetria, CDN ou chamadas de rede em runtime. Não use assets sem licença ou dependências remotas em runtime.
- Preserve navegação por teclado, contraste, reduced motion, fallback 2D, liberação de recursos WebGL e modo apresentação. Nenhum efeito visual deve ocultar explicação.
- Use nomes e IDs de requisitos nos testes quando possível. Rode npm run lint, npm run typecheck, npm run test e npm run build quando disponíveis; npm run test:e2e para marcos com UI. Em M01 crie esses scripts e testes reais. Não declare sucesso de comandos inexistentes.
- Não confunda ISA com microarquitetura, CPU/GPU com RISC/CISC, simulação com benchmark, ou TPU v1 com um acelerador universal. Toda métrica deve indicar origem, unidade e hipótese. Dados históricos da Figura 7 não são medições da aplicação.

## Fluxo de entrega
1. Confirme milestone e baseline; não comece a seguinte por iniciativa própria.
2. Faça plano breve e teste incremental; mantenha diffs focados.
3. Valide unidade, integração, visual e fallback conforme critérios.
4. Atualize docs/STATUS.md com escopo feito, comandos/saídas resumidas, evidências (caminhos de screenshots), riscos, decisões e pendências. Guarde evidências úteis em artifacts/ (sem segredos; screenshots selecionadas, não dumps gigantes).
5. Entregue resumo, critérios atendidos/não atendidos, como reproduzir, próximos passos e PR para revisão humana quando disponível. Não avance de milestone com bloqueio obrigatório não resolvido.
