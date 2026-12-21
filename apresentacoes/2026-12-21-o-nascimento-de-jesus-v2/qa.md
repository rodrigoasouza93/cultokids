# O nascimento de Jesus · aprovado na revisão local

Culto Kids · Astra · 21/12/2026 · 4 a 13 anos · 20 slides · cerca de 23 minutos. [PPTX](culto-kids-2026-12-21-o-nascimento-de-jesus-v2.pptx) · [Roteiro, leituras e fontes](roteiro.md) · [Revisão visual](../../tmp/2026-12-21-o-nascimento-de-jesus-v2/check.jpg)

## Ajuste da abertura · 21/12/2026

Aprovado na revisão local. A capa permanece na tela 1. A estrofe e o coro de Porque Ele Vive, Harpa Cristã nº 545, ocupam as telas 2 e 3. Letra enviada pela igreja, quatro linhas por tela em 34 pt. A imagem da cruz ao amanhecer e do túmulo vazio, sem violência, foi copiada de `assets/gerados/2026-08-24-jesus-cuida-de-mim/04-cruz-e-tumulo-vazio.png`.

As telas 4 e 5 trazem [Isaías 9:6 na NVI-PT](https://www.biblegateway.com/passage/?search=Isa%C3%ADas+9%3A6&version=NVI-PT) integral em 32 pt, referência em 26 pt e imagens locais `01-bebe` e `12-maria`. Conferido com o Bible Gateway, sem hífen em “Poderoso”. A faixa foi ampliada para manter a primeira frase até “nasceu,” na mesma linha. A condução prevê leitura em voz alta, repetição por partes e gestos para os quatro nomes, com retomada na revisão (18). Na tela 15, Lucas 2:11 é a notícia do anjo. Os cinco minutos adicionais preservam a história.

O gerador usa as chaves do plano para recortes, layouts e cartões. Após npm run build e renderização com LibreOffice e pdftoppm, conferi visualmente as 20 telas, sem cortes ou sobreposições indevidas. Os PNGs da capa e das telas 6 a 20 têm hashes SHA-256 idênticos aos das 16 telas aprovadas, incluindo o percurso em 11–13. Conferi com python-pptx o texto, as 20 notas, os limites e o mínimo de 24 pt em negrito. pdffonts confirmou Comfortaa Bold. slide_text.py e validate.py concluídos sem erros.

Sem teste em projetor físico ou PowerPoint. Sem publicação ou commit. O manifesto de rascunho permanece com os dados da versão anterior.

## Histórico da versão de 16 slides

A numeração abaixo é a original, anterior à inclusão das quatro telas.

### Conteúdo e condução

Conferi Gênesis 3:21, Atos 13:23, Lucas 1:26–35 e 2:1–18, Mateus 1:20–23 e 2:1–2, 11 e João 3:16 na NVI-PT do Bible Gateway. A promessa em Atos complementa o cuidado no Éden. Adaptações identificadas nas telas 2–9, 12 e 13. Na 11, o coro “Nasceu o Salvador!” é trecho de Lucas 2:11. A tela 10 explica, a 15 aplica e a 16 é oração. A visita dos magos acontece na casa em momento posterior.

Simulação sem telão e sem resposta oral, com pistas faladas, gestos e alternativas. A pergunta sobre o bebê recebe respostas nas telas 3, 4, 6, 9 e 11. Braços abertos, caminhada com os dedos, ninar, coro, quatro pistas e escolha silenciosa. Sem teste com crianças.

### Origem das imagens

Cópias locais em [assets/gerados/2026-12-21-o-nascimento-de-jesus-v2](../../assets/gerados/2026-12-21-o-nascimento-de-jesus-v2/). Nomes preservados, extensão PNG.

- assets/gerados/2026-12-21-o-nascimento-de-jesus/ — 01-bebe (1 e 10), 02-viagem (7), 03-manjedoura (9 e cartão), 05-anjo (11 e cartão), 10-visita (12), 12-maria (6 e cartão).
- assets/gerados/2026-12-21-os-magos-visitam-jesus/ — 11-adoracao (13), 16-desenho (15).
- assets/gerados/2026-08-24-jesus-cuida-de-mim/ — 06-criancas-oram (16).
- ImageGen com referência 02-viagem.png, quadrantes separados com Sharp em ordem de leitura — jardim (2), anuncio (3, detalhe na 4 e cartão), sonho (5), belem (8). A porta e a luz são escolhas de ilustração. Nenhuma fala atribuída a moradores.

> Prancha quadrada 2x2, quatro pinturas quadradas independentes exatamente iguais em tamanho, unidas sem borda ou margem ou linhas, sem texto. Mesmo guache infantil artesanal, azul profundo e dourado, luz quente da esquerda, mesmos rostos e roupas da referência, anatomia natural, rostos centrais, lado esquerdo calmo. Superior esquerda: jardim exuberante com caminho, luz dourada do amanhecer entre árvores, sem pessoas. Superior direita: em casa simples de Nazaré, anjo Gabriel adulto de branco luminoso e amigável com asas brancas à esquerda anuncia a notícia a Maria de manto azul e vestido terracota à direita, ainda sem barriga, plano médio. Inferior esquerda: José sozinho de túnica ocre e barba curta escura dormindo de olhos fechados em travesseiro, sonha com uma luz dourada suave, noite azul, close lateral. Inferior direita: Belém cheia à noite, o mesmo José pedindo lugar com gesto da mão diante de porta iluminada, Maria grávida ao seu lado, alguns viajantes ao fundo, acolhedor. Sem animais ou bebê.

### Verificação

npm install (0 vulnerabilidades relatadas), npm run build, LibreOffice headless, pdftoppm, pdffonts, slide_text.py, validate.py e python-pptx. Estrutura aprovada. Conferidos limites, texto do roteiro, notas com leitura e transição, mapa só em 7–9, negrito e mínimo de 24 pt. Comfortaa Bold branca, narrativa a partir de 30 pt, 16:9, fundo #0078D7. Textos, imagens, cartões e percurso em objetos separados.

Inspeção visual das 16 telas renderizadas. Conferidos rostos, mãos, continuidade das roupas e manjedoura. Ajustados o recorte de Maria na 4, destaque do nascimento na 9 e quebra da escolha na 15. Nova renderização sem cortes de texto ou colisões visíveis. Sem bloqueadores. PowerPoint e projetor físico não testados. Disponibilizar Comfortaa Bold no computador. Sem publicação, edição mobile ou commit.

### Revisão do orquestrador (Opus)

21/12/2026. QA visual das 16 telas. Correção: a imagem `03-manjedoura` tinha uma margem creme de cerca de 126 px à esquerda, visível nas telas 9 e 14. O gerador passou a recortá-la em quadrado (`extract` left 140, 1114 × 1114). O PPTX foi regenerado e as telas 9 e 14 foram renderizadas e conferidas novamente. Sem outras pendências além das já registradas.

A pedido do usuário, foram retiradas as faixas "Quem é esse bebê? → …" das telas 3, 4, 6, 9 e 11, que poluíam os slides. A alteração foi feita no plano de slides do `roteiro.md`, e o gerador as omite automaticamente. A pergunta continua na capa (tela 1), na fala do professor e na revisão da tela 14. Após a nova renderização, as telas afetadas foram conferidas: sem cortes, com texto de 24 pt ou mais e com notas presentes.

## Ordem do versículo e do hino (Opus, 21/12/2026)

A pedido do usuário, o versículo para aprender (Isaías 9:6, telas 2–3) passou a vir antes do hino (telas 4–5), seguindo a ordem da mensagem da pastora Raimunda. Pesquisa: "Porque Ele Vive" é de fato o hino nº 545 da Harpa Cristã (Letras: https://www.letras.com.br/harpa-crista/porque-ele-vive), com a estrofe iniciada por "Deus enviou seu Filho amado". Isaías 9:6 confere com a NVI-PT. A troca foi feita no plano e nas notas do `roteiro.md`, com as transições ajustadas. O PPTX foi regenerado e as telas 1–6 renderizadas e conferidas.
