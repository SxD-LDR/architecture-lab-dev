# Integração GitHub + Codex Cloud

Documentação oficial consultada em 26/11/2026:
- https://help.openai.com/en/articles/20001545-using-codex-cloud
- https://learn.chatgpt.com/docs/environments/cloud-environments
- https://learn.chatgpt.com/docs/agent-configuration/agents-md

## Preparar repositório
Crie um repo privado `architecture-lab-3d` (nome proposto), inicializado ou vazio. Extraia o pacote e coloque README.md, AGENTS.md, docs/ e references/ na raiz. Se usar upload pela interface, confira a árvore e faça commit inicial. Mantenha vídeos apenas como referências de desenvolvimento, não assets públicos/runtime. Não publique material do grupo sem consentimento. Se usar git local, num repo novo vazio:
```
git init -b main
git add .
git commit -m "docs: bootstrap Architecture Lab 3D"
git remote add origin https://github.com/SEU-USUARIO/architecture-lab-3d.git
git push -u origin main
```
Substitua o usuário; se repo já inicializado, clone-o primeiro e copie os arquivos, não force push. Não inserir token na URL.

## Criar ambiente
No Codex, Work in > Cloud > Create environment (ou Settings > Codex Cloud > Environments). Conecte GitHub se solicitado, autorize somente o repo, selecione-o, nomeie `architecture-lab-dev`. Get started, peça para preparar Node LTS compatível e npm. Inicialmente não há package.json: não rodar npm ci antes de M01. Habilite apenas destinos de pacote necessários e browser/downloads de testes se disponíveis; sem variáveis secretas. Revise relatório e Publish. Configuração do ambiente é separada de publicar o código na internet. Depois de M01 integrado, reconfigure install script para `npm ci` e, se necessário, `npx playwright install --with-deps chromium` em ambiente suportado; teste e republique. Start: `npm run dev -- --host 0.0.0.0`. Interfaces e permissões podem variar por conta.

## Primeira tarefa (copiar integralmente)
```
Você é o engenheiro responsável pela M01 — Fundação e vertical slice do Architecture Lab 3D.
Leia AGENTS.md e toda a documentação indicada. Inspecione o repo e o ambiente antes de criar arquivos. Os vídeos em references/ são direção visual, não fonte científica; se puder, extraia frames para referência. Não alegue que os visualizou se o ambiente não permitir.

Implemente somente M01: configure React + TypeScript estrito + Vite, Three.js/R3F/Drei com versões compatíveis, lockfile, scripts npm, CI e testes. Crie home em pt-BR, layout do laboratório, chip procedural 3D interativo com câmera/reset, um controle de Amdahl funcional e fallback 2D que conserva o cálculo. Use tokens do design e fonte local. Prepare navegação e estrutura modular para evolução; não implemente as cenas completas nem o laboratório matricial nesta tarefa.

Você tem autonomia para escolher detalhes reversíveis, executar comandos, investigar falhas, corrigir código, validar browser e iterar visualmente. Não solicite decisões triviais. Não use serviços pagos, credenciais, backend, assets sem licença ou publicação externa. Preserve os limites científicos. Se browser/WebGL indisponível, valide fallback e registre o bloqueio em vez de alegar sucesso.

Execute lint, typecheck, unit tests e build; smoke e screenshots browser quando disponíveis. Teste Amdahl (n=1, p=0 e p=1, n=8 p=0.8 e entradas inválidas). Confira viewport 1366x768, 1920x1080 e 390x844 quando possível. Faça correções e rode novamente. Atualize README e docs/STATUS.md com resultados reais, decisões, critérios e evidências. Entregue um diff/PR para revisão, não faça merge em main. Pare ao final de M01. Não inicie M02.
```

## Rotina após a primeira tarefa
Revisar preview, screenshots, logs e código; executar localmente se necessário. Pedir correções na mesma tarefa antes de aceitar. Após aprovação humana e merge, começar nova tarefa a partir do estado atualizado, citando próxima milestone e seus gates. Paralelizar só tarefas independentes após contratos estabilizados. Não presumir que os agentes compartilham estado entre tarefas; usar Git e documentação como fonte de verdade.
