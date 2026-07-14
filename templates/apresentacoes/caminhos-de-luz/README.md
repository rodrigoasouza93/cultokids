# Modelo Caminhos de Luz

Modelo visual reutilizável para apresentações infantis do Culto Kids, preservado a partir da V2 de **Amigos de Fé**, de 20/07/2026.

## Arquivos de referência

- `modelo-caminhos-de-luz.pptx`: amostra visual editável com 12 slides e os principais tipos de composição.
- Fonte canônica que originou o modelo: `apresentacoes/2026-07-20-amigos-de-fe-v2/gerar-pptx.js`.
- Roteiro de referência: `apresentacoes/2026-07-20-amigos-de-fe-v2/roteiro.md`.

O PPTX deste diretório é uma referência visual. Para uma nova aula, crie `roteiro.md` e `gerar-pptx.js` próprios; não transforme este arquivo na única fonte da apresentação.

## Identidade visual

| Elemento | Valor recomendado |
| --- | --- |
| Formato | 16:9, 1280 × 720 |
| Fundo principal | Azul `#0078D7` |
| Azul profundo | `#003B73` |
| Azul-marinho | `#082A4A` |
| Amarelo | `#FFC83D` |
| Coral | `#FF6B5F` |
| Verde | `#38B87C` |
| Creme | `#FFF6D9` |
| Texto principal | Branco `#FFFFFF` |
| Fonte | Arial Rounded MT Bold |
| Menor texto visível | 24 pt |

## Famílias de composição

1. **Imagem em tela cheia com faixa de leitura:** ilustração em `cover`, faixa azul semitransparente sobre a área de texto e personagem preservado na área livre.
2. **Divisão imagem e mensagem:** imagem ocupando aproximadamente metade do slide e conteúdo curto, com alto contraste, na outra metade.
3. **Imagem em moldura ampla:** cena completa dentro de moldura arredondada, sem cortar rostos, mãos ou personagens necessários à narrativa.
4. **Slide de participação:** pergunta, repetição ou ação central com poucas palavras e cores de destaque.
5. **Encerramento com personagem:** desafio simples, chamada coletiva e Vovó Doçura como elemento de acolhimento.

## Regras de enquadramento

- Defina antes da geração da imagem onde ficarão o texto e os personagens.
- Use `cover` apenas quando a área que pode ser cortada estiver prevista no prompt e na composição.
- Quando dois personagens forem essenciais, preserve ambos integralmente ou use `contain`/moldura com recorte controlado.
- Não reutilize um recorte produzido para meia tela como fundo de tela cheia sem conferir o ponto focal.
- Renderize e inspecione todos os slides em 16:9 depois de inserir as imagens.
- Compare cenas repetidas entre slides; um personagem não pode desaparecer por causa de um recorte diferente.

## Aplicação em novas aulas

1. Selecione apenas as famílias de composição que ajudam a história.
2. Mantenha uma ideia central e pouco texto por slide.
3. Gere ilustrações já na proporção e com o espaço negativo exigidos pelo layout.
4. Use as cores e a tipografia deste modelo, adaptando os destaques à mensagem.
5. Inclua a Vovó Doçura na abertura ou no encerramento quando ela fizer parte da aula.
6. Execute o fluxo completo de renderização e QA antes de publicar.
