# QA — Pouco nas mãos de Jesus vira muito

## Identificação

- Data da aula: 21/09/2026.
- Revisão: 08/09/2026, Codex.
- Público: crianças de 4 a 13 anos.
- PPTX: `culto-kids-2026-09-21-pouco-nas-maos-de-jesus-vira-muito.pptx`.
- Total: 12 slides widescreen 16:9.
- SHA-256 do PPTX revisado: `3c406ea1817a5bda791118aae800171896f7def77a5e362d7e0a1bc19a8b0dd9`.
- Estado: **aprovado no QA local**, sem pendências bloqueadoras. Aprovação editorial e publicação no Drive autorizadas pelo usuário em 08/09/2026.

## Conteúdo bíblico

- Texto-base: João 6:1–13, conferido na NVI via Bible Gateway.
- Fonte: https://www.biblegateway.com/passage/?search=Jo%C3%A3o%206%3A1-13&version=NVI-PT .
- Memorização: Um menino tinha cinco pães e dois peixinhos. Adaptação curta de João 6:9, identificada no slide 8.
- Roteiro registra o trecho original, a tradução e a adaptação. Referências completas nos slides bíblicos e fontes nas notas.
- Conferidos André, Filipe, cinco pães, dois peixes, gratidão de Jesus, distribuição e doze cestos de sobras. O roteiro distingue cerca de cinco mil homens de uma contagem exata de todas as pessoas.
- Não há fala ou pensamento inventado atribuído ao menino, promessa financeira ou obrigação de doar. A frase Eu entrego a Jesus o que tenho! é aplicação, não citação bíblica.
- Ortografia e linguagem pt-BR revisadas. Explicações maiores reservadas às notas do professor.

## Legibilidade

- Fonte: Arial Rounded MT Bold, escolhida para continuidade com 14/09.
- Menor fonte visível encontrada no XML: **24 pt**.
- Cor dos textos visíveis: **FFFFFF**, todos os destaques em negrito.
- Fundo azul #0078D7, com faixa #003B73 na capa, memorização e revisão.
- Nenhum corte ou sobreposição indevida identificado nas renderizações. Contraste visual adequado para projeção; não houve teste em projetor físico.

## Revisão visual slide a slide

| Slide | Conferência | Resultado |
| --- | --- | --- |
| 1 | Título, data, cinco pães, dois peixes e rostos visíveis | Aprovado após correção da capa |
| 2 | Contagem exata: cinco pães e dois peixes separados | Aprovado |
| 3 | Multidão compreensível e pergunta legível | Aprovado |
| 4 | Menino e André, pouco texto e referência | Aprovado |
| 5 | Gratidão de Jesus, imagem e texto claros | Aprovado |
| 6 | Pessoas recebendo alimento e destaque para Jesus | Aprovado |
| 7 | Doze cestos, três filas de quatro | Aprovado |
| 8 | Adaptação identificada, fundo corrigido e texto legível | Aprovado |
| 9 | Aplicação concreta, imagem inteira preservada | Aprovado |
| 10 | Professora e quatro crianças, instrução de desenho clara | Aprovado após ajuste da imagem |
| 11 | Três perguntas legíveis e fundo corrigido | Aprovado |
| 12 | Vovó Doçura aprovada e desafio da semana | Aprovado |

## Assets e participação

- Imagens presentes em todos os 12 slides. Ilustrações acolhedoras, sem violência ou cenas assustadoras.
- Assets aprovados reutilizados: Vovó Doçura e crianças cuidando umas das outras, caminhos completos no roteiro.
- Novos assets em `assets/gerados/2026-09-21-pouco-nas-maos-de-jesus-vira-muito/`. Ferramenta integrada imagegen, prompts e correções registrados nessa pasta.
- A capa v3 é a versão final, com cinco pães e dois peixes. A atividade usa v2, com professora e crianças.
- Participação: contagem nos slides 2 e 7, gratidão no 5, repetição no 6 e 8, aplicação no 9, desenho/escrita no 10, revisão no 11.
- Atividade Minha cestinha: papel e lápis de cor, professor desenha o contorno, crianças desenham ou escrevem uma forma de ajudar. Compartilhamento opcional. Oração nas notas do slide 12.

## Revisão técnica

- PPTX com caixas de texto, faixas e imagens como objetos separados. Conteúdo textual editável em todos os slides.
- Integridade do pacote: passou sem achados. Geometria e política de fontes: passaram sem avisos.
- Reimportação do arquivo final: passou com 12 slides.
- Todos os 12 slides renderizados a partir do PPTX final. Cada slide inspecionado individualmente.
- Na última versão, slides 1, 8, 10 e 11 reinspecionados. Os oito restantes têm PNGs idênticos, byte a byte, aos já revisados.
- Renderizações: `tmp/2026-09-21-pouco-nas-maos-de-jesus-vira-muito/build-1788903022500/render/`.
- Relatório técnico: `tmp/2026-09-21-pouco-nas-maos-de-jesus-vira-muito/build-1788903022500/validation.json`.
- Ferramentas: @oai/artifact-tool 2.8.59, validadores do runtime fornecido e inspeção visual. A ferramenta load_workspace_dependencies não estava exposta na sessão; usado o runtime existente, identificado por runtime.json, sem instalar substitutos.
- Não foi feita abertura no PowerPoint nem importação no Google Slides.

## Publicação e continuidade

- Publicação no Drive: concluída em 08/09/2026, após aprovação do usuário. PPTX na pasta Prontas para apresentar.
- `publicacao.json`: atualizado, estado publicado, origem Git `be2771eed5649bbdb3470ed1ef4607c6894586dd`. Leitura remota confirmou nome, formato, pasta, tamanho, 12 slides e conteúdo com notas.
- Edição mobile: nenhuma pendente. Artefato remoto preservado como PPTX.
- Fontes oficiais: briefing, roteiro, gerar-pptx.js, package.json e assets. Calendário atualizado para registrar a criação.

## Pendências e correções

- Pendências críticas: nenhuma.
- Correções realizadas: remoção do terceiro peixe da capa, continuidade da roupa do menino e simplificação da imagem da atividade.
- As versões anteriores de imagens permanecem como rascunhos identificados no README de assets. O gerador referencia somente as versões finais.
- Status final: **aprovado no QA local**.
