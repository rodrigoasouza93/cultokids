---
name: publicar-apresentacao-culto-kids
description: Publicar apresentações do Culto Kids no Google Drive ou Google Slides, atualizar publicacao.json, verificar o artefato remoto e reconciliar alterações feitas pelo celular com a fonte oficial. Usar quando o pedido mencionar publicar, enviar ao Drive, compartilhar, importar para Google Slides, atualizar uma versão remota, conferir vínculo de publicação ou reconciliar edição mobile.
---

# Publicar apresentação Culto Kids

Publicar somente uma versão validada e manter rastreabilidade entre o repositório, o commit de origem e o artefato remoto.

## Confirmar autorização e contexto

1. Fazer escrita externa somente quando o pedido autorizar publicação, upload, importação ou atualização remota.
2. Ler `../../../AGENTS.md`, `../../rules/publication.md` e `../../../docs/operacao-remota-e-drive.md`.
3. Ler `roteiro.md`, `gerar-pptx.js`, `qa.md`, PPTX e `publicacao.json` da apresentação.
4. Usar as skills locais `gws-drive`, `gws-drive-upload` e `gws-slides` (via CLI `gws`) ou o conector MCP de Google Drive/Google Slides disponível na sessão, adequado ao formato solicitado.

## Verificar antes de publicar

1. Confirmar que o PPTX foi gerado a partir da fonte oficial atual.
2. Confirmar que todos os slides foram renderizados e que o QA não possui bloqueadores.
3. Verificar se há alterações locais não registradas e identificar o commit que realmente originou a versão.
4. Não inventar um hash de origem nem associar um commit que não contenha as fontes publicadas.
5. Interromper a republicação quando o manifesto indicar `edicao-mobile-pendente`, seguindo primeiro a reconciliação.

## Publicar

1. Escolher a pasta remota documentada para o formato de destino.
2. Publicar o PPTX validado ou importar uma cópia nativa para Google Slides quando colaboração ou edição mobile forem necessárias.
3. Ler o arquivo remoto de volta e confirmar título, quantidade de slides, formato e conteúdo essencial.
4. Criar ou atualizar `publicacao.json` a partir de `../../../templates/publicacao.json`.
5. Registrar ID, URL, formato, estado, data e commit de origem comprovado.
6. Manter o estado como `verificacao-pendente` quando não for possível provar a correspondência da versão; usar `publicado` somente após a verificação.

## Reconciliar edição mobile

1. Ler a versão remota e identificar slides e elementos alterados.
2. Comparar com roteiro, gerador e PPTX local.
3. Reproduzir a mudança na fonte oficial, regenerar o PPTX e executar novo QA.
4. Publicar a versão reconciliada e atualizar o manifesto para o estado correto.
5. Nunca tratar a edição direta no Google Slides como única fonte da mudança.

## Entregar

Informar o formato publicado, a URL, o ID, o estado do manifesto, o commit de origem e o resultado da leitura de volta. Explicitar qualquer etapa que permaneça pendente.
