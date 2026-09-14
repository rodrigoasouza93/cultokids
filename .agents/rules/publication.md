# Publicação e edição remota

## Fonte oficial

- Manter `roteiro.md`, `gerar-pptx.js` e assets como fonte oficial durante a edição. Se os artefatos pesados forem arquivados após a publicação, registrar no `publicacao.json` o pacote de fontes no Drive e restaurá-lo antes de editar ou regenerar.
- Tratar PPTX, PDF e Google Slides como versões publicadas.
- Não publicar uma nova versão enquanto existir alteração mobile conhecida que ainda não voltou para a fonte oficial.

## Manifesto obrigatório

- Manter `publicacao.json` na pasta de toda apresentação publicada no Drive.
- Partir de `templates/publicacao.json` e registrar ID, URL, formato, estado, data e commit Git de origem.
- Usar apenas os estados documentados em `docs/operacao-remota-e-drive.md`.
- Usar `edicao-mobile-pendente` quando houver mudança direta no Google Slides ainda não reconciliada.

## Fluxo de publicação

1. Gerar o PPTX a partir da fonte oficial.
2. Renderizar todos os slides e concluir o QA.
3. Publicar no local correto do Drive.
4. Ler o artefato remoto de volta e confirmar título, formato e conteúdo essencial.
5. Atualizar o manifesto com o vínculo e o commit correspondente.

## Reconciliação mobile

1. Comparar a versão do Drive, o PPTX local e o roteiro.
2. Reproduzir a alteração em `roteiro.md`, `gerar-pptx.js` e assets, conforme necessário.
3. Regenerar, renderizar e revisar.
4. Publicar a versão reconciliada e atualizar o manifesto.
