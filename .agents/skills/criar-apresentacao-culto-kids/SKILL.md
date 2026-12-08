---
name: criar-apresentacao-culto-kids
description: Criar ou editar apresentações bíblicas infantis do Culto Kids, incluindo briefing, roteiro, plano de slides, assets, gerar-pptx.js, PPTX editável e registro inicial de QA. Usar quando o pedido envolver uma nova aula, novos slides, alteração de conteúdo ou layout, regeneração de PPTX ou adaptação de uma apresentação existente em apresentacoes/.
---

# Criar apresentação Culto Kids

Produzir a apresentação a partir de fontes versionáveis e terminar com um PPTX editável, renderizado e revisável.

## Preparar o contexto

1. Ler `../../../AGENTS.md` e as regras indicadas para conteúdo e slides.
2. Ler `../../../docs/especificacoes-apresentacoes.md` e `../../../docs/fluxo-desenvolvimento-apresentacoes.md`.
3. Ler o briefing fornecido ou usar `../../../templates/briefing-nova-apresentacao.md` como estrutura.
4. Inspecionar apresentações semelhantes em `../../../apresentacoes/` e modelos em `../../../referencias/` sem alterar as referências.
5. Usar a skill local `pptx` para gerar, editar, renderizar e inspecionar o PPTX, apoiando a direção visual e a composição com `slides` e `presentation-design`. Para gerar imagens quando faltar um asset aprovado, usar a ferramenta ou subagente de geração de imagens do ambiente (por exemplo, `image-generator` no Antigravity).
6. Quando o usuário autorizar um fluxo automático, adotar estilo de ilustração infantil vetorial em `pt-BR`, dispensar revisões intermediárias e retornar somente ao concluir ou diante de um bloqueio real.

## Criar uma apresentação

1. Definir data, slug, tema, objetivo bíblico, faixa etária, texto-base e resultado esperado.
2. Criar `apresentacoes/<data-slug>/` sem sobrescrever uma aula existente.
3. Escrever `roteiro.md` com abertura, desenvolvimento, participação, revisão, aplicação e encerramento.
4. Planejar cada slide antes de codificar: objetivo, texto, referência bíblica, imagem, interação e composição.
5. Reutilizar assets aprovados. Salvar novos assets em `assets/gerados/<data-slug>/` e registrar sua origem.
6. Criar ou atualizar `gerar-pptx.js` e `package.json`, mantendo texto, formas e imagens editáveis.
7. Gerar o PPTX com nome estável dentro da pasta da aula.
8. Renderizar todos os slides e fazer uma inspeção visual completa.
9. Corrigir a fonte oficial e regenerar até eliminar cortes, sobreposições, baixo contraste e texto abaixo de 24 pt.
10. Criar ou atualizar `qa.md` a partir de `../../../templates/qa-apresentacao.md`.

## Editar uma apresentação existente

1. Ler `roteiro.md`, `gerar-pptx.js`, `qa.md`, `publicacao.json` e os assets relacionados antes de alterar.
2. Verificar se `publicacao.json` indica `edicao-mobile-pendente`. Se indicar, reconciliar a edição remota antes de regenerar.
3. Aplicar a mudança em `roteiro.md`, no gerador e nos assets necessários; não editar somente o PPTX.
4. Regenerar, renderizar e revisar todos os slides afetados e os slides vizinhos.
5. Atualizar o QA e registrar qualquer pendência real.

## Portões de qualidade

- Garantir uma ideia central por slide, texto principal branco e fonte mínima de 24 pt.
- Confirmar referências bíblicas e adequação para crianças de 4 a 13 anos.
- Usar imagens e cores em todos ou quase todos os slides sem perder contraste.
- Incluir momentos claros de pergunta, repetição ou participação.
- Manter o PPTX editável; não rasterizar o deck inteiro.
- Não publicar no Drive sem pedido explícito. Para publicação, usar `publicar-apresentacao-culto-kids`.

## Entregar

Informar a pasta criada ou alterada, o PPTX resultante, a quantidade de slides, as validações realizadas e as pendências que impeçam considerar a apresentação pronta.
