# Especificacoes Para Apresentacoes do Culto Kids

## Objetivo

Criar apresentacoes infantis para aulas biblicas do Culto Kids, com visual alegre, leitura facil em projetor e linguagem adequada para criancas de 4 a 13 anos.

## Fluxo oficial

Antes de criar, editar ou revisar uma apresentacao, siga tambem `docs/fluxo-desenvolvimento-apresentacoes.md`.

Quando houver publicacao no Google Drive, compartilhamento ou possibilidade de edicao pelo celular, siga tambem `docs/operacao-remota-e-drive.md`. O repositorio (`roteiro.md`, `gerar-pptx.js` e assets) e a fonte oficial; o PPTX e o Google Slides sao versoes publicadas.

O entregavel padrao deve ser um PPTX editavel, com texto, formas, imagens e outros elementos mantidos como objetos editaveis sempre que possivel. A apresentacao deve ser renderizada e revisada visualmente antes de ser considerada pronta. Depois da publicação verificada, o PPTX e os assets visuais podem ser arquivados fora do checkout, desde que o pacote de fontes e seu hash estejam registrados em `publicacao.json`.

## Analise da apresentacao modelo

Arquivos analisados:

- `referencias/apresentacoes/01-historia-da-biblia.pptx`
- `referencias/apresentacoes/02-versiculos-pentateuco.pptx`
- `referencias/apresentacoes/03-versiculos-livros-historicos.pptx`

Principais observacoes tecnicas:

- Quantidade observada: 11 a 20 slides.
- Formato: widescreen 16:9 em todos os modelos.
- Fontes predominantes: Comfortaa e Quicksand, ambas com aparencia amigavel para criancas.
- Paletas recorrentes: preto, branco, amarelo, azul, azul claro, rosa, coral, verde e lilas.
- Fundo padrao para novos testes: azul estilo tela do Windows (`#0078D7`), com texto branco em negrito nos destaques.
- Estrutura recorrente: capa, apresentacao da Vovo Docura, contextualizacao, conteudo principal, revisao ou memorizacao e encerramento.
- Padrao dos slides de conteudo: titulo, explicacao breve, pistas visuais, palavras-chave, versiculo e referencia.
- Uso de imagens: presenca forte de imagens, muitas vezes em todos ou quase todos os slides.
- Uso de cores: os modelos usam cores vivas em formas, fundos, etiquetas, molduras e elementos de apoio para manter a atencao infantil.

Ponto de melhoria identificado:

- O modelo contem alguns textos menores que 20 pt. Para novas apresentacoes, isso deve ser corrigido com o novo padrao: nenhum texto visivel deve ficar abaixo de 24 pt.
- Cores e imagens devem ser mantidas como parte essencial do estilo, mas sem reduzir contraste ou competir com o texto.

## Publico-alvo

- Criancas de 4 a 13 anos.
- Turmas com diferentes niveis de leitura.
- Ambiente de igreja, aula ou culto infantil.
- Visualizacao por projetor, o que exige alto contraste e letras grandes.

## Configuracao padrao dos slides

- Tamanho: 16:9.
- Orientacao: paisagem.
- Fundo: azul estilo tela do Windows (`#0078D7`) como padrao para novos testes.
- Areas de texto: usar o texto branco diretamente sobre o fundo azul quando houver bom contraste; se houver imagem ou detalhe competindo, usar faixa azul mais escura ou sombra discreta para preservar a leitura.
- Cores: usar elementos coloridos em todos ou quase todos os slides.
- Imagens: usar pelo menos uma imagem, personagem, icone ilustrativo ou cena biblica na maioria dos slides.
- Texto principal: branco.
- Fonte minima: 24 pt.
- Titulos: 28 pt ou maior sempre que possivel.
- Versiculos: 24 pt ou maior.
- Palavras-chave: 24 pt ou maior, em negrito.
- Rodapes e referencias biblicas: minimo 24 pt.

## Tipografia

Fonte recomendada:

- Comfortaa, por ja aparecer no modelo e ter aparencia amigavel para criancas.

Regras:

- Usar negrito em titulos, palavras-chave, versiculos curtos e comandos de participacao.
- Evitar itálico em textos importantes, pois pode perder leitura no projetor.
- Evitar letras muito finas.
- Evitar texto todo em caixa alta em frases longas. Caixa alta funciona melhor para palavras-chave curtas.

## Cores

Regras obrigatorias:

- Texto principal em branco.
- Destaques principais em branco e negrito.
- Evitar texto colorido como informacao essencial, especialmente em amarelo, rosa claro, azul claro ou lilas.

Paleta recomendada para fundos, formas e detalhes:

- Preto: `#000000`
- Branco: `#FFFFFF`
- Azul Windows para fundo padrao: `#0078D7`
- Amarelo quente: `#EDC458`
- Azul claro: `#48A6D6`
- Azul muito claro: `#E1F3FC`
- Rosa: `#E95C74`
- Rosa claro: `#FDECF3`
- Lilas claro: `#F3EDFF`
- Creme claro: `#FFF8DB`
- Azul forte: `#0369A1`
- Azul medio: `#0284C7`
- Coral: `#FF6B6B`
- Laranja: `#FF9933`
- Amarelo vivo: `#FFD23B`
- Verde: `#27C468`
- Roxo: `#8043E6`

## Imagens e atratividade visual

As apresentacoes do Culto Kids devem ser coloridas e visualmente atrativas. A imagem nao deve ser tratada como detalhe opcional: ela ajuda a crianca a lembrar da historia, do versiculo e da aplicacao.

Diretrizes:

- Usar imagens grandes, limpas e faceis de entender.
- Preferir ilustracoes infantis, cenas biblicas amigaveis, objetos simbolicos e personagens.
- Em slides de conteudo, usar a imagem como pista visual da ideia principal.
- Em slides de revisao, usar imagens para perguntas, associacoes e memoria.
- Manter o texto sempre legivel sobre ou perto da imagem.
- Se a imagem ou detalhes do fundo competirem com o texto, colocar o texto em area azul mais escura, sombra discreta ou faixa de apoio, com bom espaco e contraste.
- Evitar imagens meramente decorativas quando uma imagem explicativa puder ser usada.
- Evitar imagens escuras, assustadoras, violentas ou com muitos detalhes pequenos.

Regra pratica:

- Um slide sem imagem ou cor forte deve ser excecao, usado apenas quando houver motivo pedagogico claro.

## Estrutura recomendada de uma aula

1. Capa: tema da aula, subtitulo e personagem ou imagem principal.
2. Boas-vindas: apresentacao da Vovo Docura ou do professor/personagem.
3. Contexto: explicar onde a aula se encaixa na Biblia.
4. Conteudo principal: sequencia de slides com uma ideia por slide.
5. Revisao: perguntas simples, associacao com imagens ou repeticao das palavras-chave.
6. Aplicacao: o que a crianca pode praticar durante a semana.
7. Encerramento: mensagem final, incentivo e despedida.

## Modelo para slides de conteudo biblico

Cada slide de conteudo deve conter:

- Titulo claro: numero, livro/tema e ideia principal.
- Explicacao curta: 1 ou 2 frases.
- Palavras-chave: 2 ou 3 termos memoraveis.
- Versiculo: trecho curto e legivel.
- Referencia biblica: livro, capitulo e versiculo.
- Imagem de apoio: imagem grande, clara e relacionada ao ensino.

Exemplo de organizacao:

- Titulo: `03 - Rute: abrigo sob as asas de Deus`
- Explicacao: `Rute confiou em Deus e demonstrou lealdade a Noemi.`
- Palavras-chave: `LEALDADE`, `REFUGIO`, `RECOMPENSA`
- Versiculo: trecho principal.
- Referencia: `Rute 2:12`

## Linguagem

Use:

- Frases curtas.
- Verbos simples.
- Perguntas diretas.
- Aplicacoes concretas para a vida da crianca.

Evite:

- Termos teologicos sem explicacao.
- Paragrafos longos.
- Humor que dependa de ironia.
- Imagens ou frases que possam assustar criancas pequenas.

## Uso da Vovo Docura

Arquivo aprovado: `assets/personagens/vovo-docura.png`

Diretrizes:

- Usar a Vovo Docura como personagem acolhedora, professora e guia da aula.
- Ela pode aparecer na capa, boas-vindas, transicoes, revisao e encerramento.
- Evitar cobrir seu rosto com texto.
- Deixar espaco respiravel ao redor da personagem.
- Associar sua fala a mensagens curtas, doces e instrutivas.

## Checklist de qualidade

Antes de finalizar uma apresentacao, verificar:

- Todos os textos tem 24 pt ou mais.
- Textos essenciais estao em branco.
- Titulos, versiculos e palavras-chave estao em negrito.
- O slide nao depende de texto pequeno no rodape.
- Cada slide tem uma ideia principal.
- A maioria dos slides tem imagem ou elemento visual relevante.
- A apresentacao usa cores alegres sem prejudicar contraste.
- O fundo azul padrao foi usado ou a excecao foi justificada por legibilidade ou necessidade pedagogica.
- O versiculo esta correto e com referencia.
- As imagens sao apropriadas para criancas.
- O contraste funciona em projetor.
- Ha momentos de participacao infantil.
- O PPTX final e editavel.
- Todos os slides foram renderizados e revisados visualmente.
- Fontes, versiculos e assets usados foram registrados no roteiro ou QA.
- Quando publicada, a apresentacao tem `publicacao.json` com ID/URL do Drive, formato, estado e commit Git de origem.
- Nenhuma edicao mobile pendente ficou fora do roteiro e do gerador.
