# Architecture Lab 3D

Laboratório educacional em português sobre arquitetura de computadores. A M01 oferece uma introdução à relação entre software e hardware, um modelo procedural de CPU com alternativa 2D e uma simulação da Lei de Amdahl.

## Executar

Use a versão LTS do Node em `.nvmrc`.

```bash
npm ci
npm run dev
```

Abra o endereço informado pelo Vite. Na Home, escolha **Iniciar experiência** para ler a introdução ou **Abrir laboratório** para inspecionar a CPU. No laboratório, abra **Lei de Amdahl** para variar o número de núcleos e a fração paralelizável. Os controles permitem operar o modelo pelo teclado. A vista 2D também fica disponível no laboratório.

Para usar em uma máquina sem internet, instale as dependências e gere o build antes de desconectar. Depois sirva `dist/` localmente com `npm run preview`. A aplicação e as simulações usam recursos locais. Os links de referência bibliográfica abrem páginas externas quando acionados.

## Verificar

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

O Playwright testa o build servido localmente. Use `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` para apontar para um Chromium já instalado e `PLAYWRIGHT_CAPTURE_M01=1` para gerar as capturas em `artifacts/`.

## Conteúdo e referências

O modelo de CPU e a imagem da Home são representações didáticas, fora de escala. O cálculo de Amdahl assume carga fixa e paralelismo ideal, com tempo normalizado para um núcleo. Descrevemos as hipóteses e os limites em [ACADEMIC_FOUNDATION.md](ACADEMIC_FOUNDATION.md). Fonte principal [Hennessy e Patterson (2019)](https://doi.org/10.1145/3282307).

A ilustração local da Home foi gerada para a M01. Os vídeos conceituais `159815.mp4` e `159814.mp4`, fornecidos pelo desenvolvedor, orientaram a composição, o uso de metal e o destaque dos caminhos de dados. O primeiro inspirou a vista desmontada e o segundo, a direção visual de comparação entre chips. Os vídeos ficam na raiz deste checkout e não entram no build. Confirme permissões antes de publicar o repositório.

Consulte [ROADMAP.md](ROADMAP.md), [TEST_PLAN.md](TEST_PLAN.md) e [STATUS.md](STATUS.md) para escopo, critérios e evidências.
