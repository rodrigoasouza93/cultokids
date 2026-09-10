# QA — Para Jesus não existe impossível

- Resultado: **aprovado** para entrega local após correção de data e revisão do mural em 10/09/2026.
- Aula: 05/10/2026. Público: 4 a 13 anos. Total: 13 slides.
- Fonte oficial: roteiro.md, gerar-pptx.js e assets registrados. PPTX editável com texto, imagens e faixas separados, 13 blocos de notas do professor.

## Conteúdo e participação

- João 11:1–44 conferido na NVI, conforme link em roteiro.md. Versículo curto literal de João 11:25, identificado como trecho NVI. Sem adaptação apresentada como citação.
- Sequência: amigos, tristeza, encontro com Marta, compaixão, oração, milagre, memorização e aplicação.
- Ressurreição explicada oralmente como voltar à vida. Luto tratado com delicadeza, sem imagens de corpos ou promessa de que o mesmo milagre ocorrerá em cada família.
- Slide 7 ilustra a retirada das faixas após a saída, com explicação nas notas. Imagens são ilustrações didáticas.
- Participação: nomes, perguntas, repetição com gestos, mural, revisão e oração. Compartilhamento pessoal opcional.
- Mural ajustado ao calendário vigente: tempestade, multiplicação, Bartimeu e Lázaro.

## Legibilidade e visual

- Todos os slides finais reimportados e renderizados no build registrado em `ultima-geracao.json`.
- Inspeção individual realizada nos slides 1–13 em 1280 × 720.
- Fonte mínima encontrada no XML: 24 pt. Família: Arial Rounded MT Bold, continuidade da aula anterior.
- Textos principais brancos, destaques em negrito, fundo azul #0078D7 e faixas #003B73.
- Sem cortes de texto, sobreposições indevidas ou referências incompletas na inspeção final. Imagens em todos os slides.
- A capa reaparece como fundo para continuidade. A imagem da pedra é retomada no mural como pista de memória.

## Verificação técnica

- Integridade do pacote: passou, zero achados.
- Geometria, dimensão 16:9 e fonte: passaram, zero achados ou avisos.
- Reimportação pelo Artifact Tool: passou, 13 slides.
- Conferência adicional do XML: 13 slides, texto branco e tamanho mínimo 24 pt.
- Recibo técnico: `validation.json` no build registrado em `ultima-geracao.json`. Evidência vinculada ao hash do PPTX final.
- Renderização: @oai/artifact-tool 2.8.59 do runtime instalado. Inspeção em PowerPoint ou Google Slides não realizada.

## Assets, publicação e pendências

- Sete imagens novas via imagegen integrada, com prompts e origem em assets/gerados/2026-10-05-para-jesus-nao-existe-impossivel/prompts.json.
- Assets existentes: barco, cinco pães e dois peixes, crianças cuidando e Vovó Doçura aprovada. Caminhos em roteiro.md.
- Publicação: concluída em 10/09/2026 na pasta “Prontas para apresentar (PPTX e PDF)”; vínculo e verificação em `publicacao.json`. Não havia artefato remoto anterior nem edição mobile a reconciliar.
- Pendências críticas: nenhuma. Pendências menores: nenhuma que impeça o uso local.
