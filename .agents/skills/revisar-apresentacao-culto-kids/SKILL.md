---
name: revisar-apresentacao-culto-kids
description: Revisar apresentações do Culto Kids em roteiro, JavaScript, PPTX, PDF ou Google Slides, executando QA visual, textual, pedagógico, bíblico e de rastreabilidade. Usar quando o pedido envolver revisar, validar, auditar, aprovar, encontrar problemas, conferir legibilidade ou decidir se uma apresentação infantil está pronta.
---

# Revisar apresentação Culto Kids

Avaliar o artefato renderizado e sua fonte oficial, registrando evidências e distinguindo falhas bloqueadoras de melhorias opcionais.

## Preparar a revisão

1. Ler `../../../AGENTS.md`, `../../rules/content-and-safety.md` e `../../rules/slides.md`.
2. Ler `../../../docs/especificacoes-apresentacoes.md` e `../../../templates/qa-apresentacao.md`.
3. Identificar `roteiro.md`, `gerar-pptx.js`, PPTX, `qa.md`, assets e `publicacao.json` da aula.
4. Usar a skill global `presentations` para renderizar e inspecionar todos os slides. Usar a skill `pdf` quando um PDF facilitar a conferência ou fizer parte do entregável.

## Executar o QA

1. Confirmar que o PPTX corresponde ao roteiro e ao gerador atuais.
2. Renderizar todos os slides, mesmo quando a mudança declarada for pequena.
3. Verificar slide a slide:
   - texto cortado, sobreposição, margens e alinhamento;
   - fonte mínima de 24 pt e leitura à distância;
   - texto principal branco, contraste e destaques em negrito;
   - uma ideia central, pouco texto e ritmo visual;
   - imagens apropriadas, nítidas e relacionadas ao ensino;
   - ortografia oficial em `pt-BR`;
   - livro, capítulo e versículo de toda referência;
   - fidelidade bíblica, segurança emocional e adequação infantil;
   - perguntas, repetição ou participação.
4. Verificar o conjunto: narrativa, progressão, repetição excessiva, consistência visual e encerramento.
5. Verificar rastreabilidade: assets e fontes registrados, fonte oficial editável e estado coerente em `publicacao.json`.

## Classificar achados

- **Bloqueador:** erro bíblico, conteúdo impróprio, texto ilegível, slide quebrado, falta de fonte oficial ou publicação com edição mobile não reconciliada.
- **Importante:** contraste fraco, excesso de texto, inconsistência de estilo, imagem pouco útil ou ausência de participação.
- **Melhoria:** refinamento que não impede o uso seguro e legível da apresentação.

Apontar o slide, a evidência e a correção esperada. Não marcar como aprovado enquanto existir bloqueador.

## Registrar e corrigir

- Se o pedido for somente revisão, não modificar arquivos; entregar o diagnóstico e o estado de aprovação.
- Se o pedido incluir correção, alterar `roteiro.md`, `gerar-pptx.js` ou assets, regenerar e repetir o QA.
- Atualizar ou criar `qa.md` com base no template, sem declarar como verificado o que não foi realmente inspecionado.

## Entregar

Informar o resultado `aprovado`, `aprovado com ressalvas` ou `reprovado`, seguido dos achados por gravidade, slides afetados, verificações executadas e pendências.
