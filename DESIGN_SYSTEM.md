# Design System — From Code to Silicon

Direção aprovada pelo grupo: unir a imersão/código do 159815 com comparação de arquiteturas do 159814. Os arquivos originais estão em references/. São inspiração; não reconstruir interfaces ilegíveis ou geometrias inventadas pelo vídeo.

## Tokens
| Token | Hex | Uso |
|---|---|---|
| bg | #0B1018 | fundo |
| surface | #1B242E | painéis |
| metal | #BCC5CE | materiais físicos |
| data | #40B6FF | fluxo de dados |
| accelerator | #D8A35B | especialização |
| text | #F1F5F9 | texto principal |
| muted | #AAB9CD | texto secundário |
| success | #49C99A | conclusão |
| thermal | #F87171 | calor qualitativo/alerta |

Contraste verificável; nunca usar somente cor para significado. Tipografia system sans + monospace local, opcional Inter/Space Grotesk/JetBrains Mono somente com licença e arquivos locais. Grid 12 col desktop; 8px de unidade espacial; cards discretos, bordas finas. Evitar neon excessivo e HUD aleatório. UI em português; marca em inglês opcional.

## Layout
Home: marca pequena, navegação Experiência/Laboratório/Fontes; título 'Uma nova era da computação', CTA iniciar e CTA laboratório; chip ocupa centro sem ocultar texto. Lab: seletor de módulos no topo, canvas à esquerda (60–65%), painel de controles e explicações à direita (35–40%), fontes e legenda em região visível; em mobile empilhar. Modo apresentação: texto curto e maior (alvo 24px corpo), controles mínimos sempre visíveis, sem rolagem compulsória. Fallback SVG/HTML com a mesma nomenclatura e controles.

## 3D e movimento
Materiais PBR simples, metal grafite e prata, luz de área/hemisférica, plano escuro, sombras econômicas. Geometria procedural em vez de assets pesados. Chip: substrato, die, dissipador simplificados; não sugerir que caches são placas fisicamente separadas. CPU: poucas unidades conceituais, caches e interconexão; GPU: grupos de unidades paralelas; TPU: matriz de PEs, buffer e acumuladores conceituais. Sem marcas. Sem números aleatórios no modelo.

Movimentos: transições 250–500ms UI, câmera 0,8–1,5s conforme conforto; evitar cortes agressivos, partículas excessivas e scroll sequestrado. OrbitControls só quando interação explícita; pause ao ocultar aba, reduzir movimento quando preferência ativa; animações de cálculo com play/pause/step/reset. Sem áudio obrigatório.

## Aceite visual
Capturas 1366×768 e 1920×1080 (e 390×844). Conferir que não há texto cortado, sobreposição, contraste insuficiente, canvas vazio, controles fora da tela, scroll preso ou fontes remotas. Comparar estilo com os dois vídeos (composição, legibilidade, iluminação e coerência), não pixel-match nem prometer realismo offline equivalente a vídeo IA. Capturar estados iniciais e ativos de cada módulo. Grupo aprova aparência final.
