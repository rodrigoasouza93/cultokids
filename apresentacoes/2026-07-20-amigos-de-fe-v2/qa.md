# QA — Culto Kids 20/07/2026 — versão comparativa

Apresentação: `culto-kids-2026-07-20-amigos-de-fe-v2.pptx`

## Resultado

- Total de slides: 12.
- Formato: widescreen 16:9.
- Público: crianças de 4 a 13 anos.
- Fundo principal: azul `#0078D7` com alto contraste.
- Texto principal: branco; destaques em negrito.
- Menor fonte visível configurada: 32 px, equivalente a aproximadamente 24 pt.
- Texto e metadados revisados em português do Brasil.
- Cada slide mantém uma ideia central e uma ação pedagógica clara.

## Verificação bíblica e pedagógica

- Filipenses 2:20: referência e síntese conferidas.
- Atos 16:1-5: Paulo e Timóteo servindo juntos.
- 2 Timóteo 1:5: fé aprendida desde pequeno.
- Filipenses 2:19-22: cuidado sincero de Timóteo.
- Há perguntas, repetição, atividade manual, revisão e desafio semanal.
- Imagens adequadas ao público infantil; sem violência, medo ou excesso de detalhes.

## Verificação visual e técnica

- Todos os 12 slides foram renderizados pelo `@oai/artifact-tool`.
- O PPTX exportado foi renderizado novamente pelo LibreOffice em 1600 × 900 px.
- Todos os slides renderizados foram inspecionados em tamanho integral.
- Ajustes efetuados após QA: remoção física das bordas brancas e divisórias residuais dos quatro recortes do storyboard; enquadramento da família de Timóteo; largura das etiquetas do slide 4; moldura da Vovó Doçura; limite da seta final.
- Revisão de encaixe repetida em 14/07/2026 após evidência visual do PowerPoint: slides 2, 3, 4, 5, 7, 8, 9, 10 e 11 conferidos quanto a bordas, preenchimento e preservação dos personagens.
- Segunda revisão de enquadramento em 14/07/2026: slides 2, 8 e 10 recompostos com a cena de amizade em proporção integral, preservando os dois personagens como no slide 11.
- `slides_test.py`: aprovado; nenhum conteúdo fora do canvas.
- PPTX editável: aprovado; textos, formas e imagens permanecem objetos separados.
- Pendências críticas: nenhuma.

## Assets usados

- Cinco ilustrações em `assets/gerados/2026-07-20-amigos-de-fe-v2/`.
- Personagem aprovada `assets/personagens/vovo-docura.png` no slide final.

## Publicação

- Google Drive: V2 publicada como PPTX separado na pasta `Prontas para apresentar` em 14/07/2026.
- Leitura remota: nome, formato, pasta, conteúdo essencial e sequência de 12 slides conferidos.
- `publicacao.json`: criado com o vínculo remoto.
- Estado: `verificacao-pendente`, pois as fontes da V2 ainda não pertencem a um commit Git comprovável.
- Edição mobile pendente: não há.
