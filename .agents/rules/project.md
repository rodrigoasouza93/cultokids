# Governança do projeto

## Escopo e idioma

- Produzir conteúdo para o Culto Kids em português do Brasil (`pt-BR`).
- Usar ortografia oficial, acentuação, cedilha e nomes bíblicos completos em todo texto visível, roteiro, template, PDF, slide e metadado.
- Manter linguagem clara para colaboradores não técnicos e registrar decisões relevantes nos artefatos do projeto.

## Fontes e precedência

- Tratar `AGENTS.md` como roteador, estas regras como políticas e `docs/` como especificação detalhada.
- Não duplicar regras em novos arquivos; apontar para a fonte canônica.
- Tratar `referencias/` como somente leitura.
- Reutilizar `templates/` e assets aprovados antes de criar equivalentes.
- Guardar imagens geradas em `assets/gerados/<data-ou-slug>/`.

## Integridade das apresentações

- Tratar `roteiro.md`, `gerar-pptx.js` e assets locais como fonte oficial durante o desenvolvimento. Após a publicação e o arquivamento dos artefatos pesados, usar `publicacao.json` e o pacote de fontes registrado no Drive para restaurar a fonte quando necessário.
- Tratar PPTX, PDF e Google Slides como artefatos derivados ou publicados.
- Fazer a mudança na fonte oficial antes de regenerar um artefato.
- Não substituir arquivos ou alterações do usuário fora do escopo da tarefa.

## Execução e verificação

- Usar `rtk` como prefixo dos comandos de terminal quando disponível, conforme a instrução global do ambiente.
- Manter arquivos temporários em `tmp/` e saídas derivadas nos diretórios já previstos pelo projeto.
- Verificar somente o escopo alterado, mas aumentar o rigor quando houver risco visual, bíblico, de publicação ou de perda de dados.
- Informar arquivos alterados, validações realizadas e pendências reais na entrega.
