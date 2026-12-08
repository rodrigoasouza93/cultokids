---
name: criar-video-culto-kids
description: Criar ou revisar vídeos narrados do Culto Kids para o telão. Usar para adaptar histórias em vídeo, planejar mais planos e cortes, melhorar locução em português brasileiro ou gerar legendas sincronizadas.
---

# Criar vídeo Culto Kids

Leia as regras de [projeto e áudio](../../rules/project.md) e de [conteúdo infantil](../../rules/content-and-safety.md). Consulte as apresentações que o usuário indicou para recuperar a identidade visual. Use [A Árvore Generosa](../../../videos/a-arvore-generosa/montagem.md) como exemplo de montagem.

## Roteiro e áudio

- Registre a fonte da história, o texto da locução, as cenas, os tempos e a aplicação para o culto. Quando o usuário já tiver aprovado parte do vídeo, use a versão aprovada como referência da revisão.
- Grave ou sintetize em **pt-BR** de acordo com a regra de áudio. Confirme o locale no catálogo do provedor e a pronúncia numa amostra. Separe a locução da trilha e mantenha a fala em primeiro plano.
- Feche a locução antes de definir os cortes. Guarde os tempos de palavras ou frases, quando disponíveis, para sincronizar a montagem e a legenda. Se a revisão for só visual, copie a faixa de áudio aprovada do MP4, sem recodificá-la.

## Planos e montagem

- Use as skills locais `video-design` (direção visual, paleta por ato, escala tipográfica e revisão em folha de contato) e `ffmpeg` (cortes, mixagem de voz/trilha, legendas SRT/embutidas e exportação MP4 H.264/AAC). Quando o vídeo exigir animação programática em React, combine com `remotion-best-practices` e `remotion-captions`.
- Planeje cortes por acontecimentos da fala. Alterne planos abertos para situar a ação, planos médios para mostrar o que acontece e closes para destacar objetos ou reações. Dê mais tempo às cenas que pedem pausa. A quantidade de planos depende do roteiro.
- Use as imagens aprovadas como referências de continuidade. Gere novos ângulos ou faça reenquadramentos fixos para detalhes. Confira personagens, figurinos, cenário e o estado dos objetos de uma imagem para a seguinte.
- Para a montagem ilustrada, prefira cortes entre quadros estáveis. Se houver movimento de câmera, confira a reprodução em tamanho de projeção. Quando houver saltos no zoom ou tremulação nos detalhes, volte ao quadro fixo ou ajuste a interpolação.
- Use 1920 × 1080, 16:9, e MP4 com H.264/AAC como padrão para o telão. Preserve o formato solicitado quando for diferente.

## Legendas sob demanda

- Faça a legenda em pt-BR a partir do **áudio final**. Aproveite marcas temporais da gravação, da síntese ou do alinhamento, conferindo as pausas, os ajustes de velocidade, os nomes e a pontuação diretamente com a locução.
- Exporte um SRT UTF-8 com o mesmo nome-base do MP4. Quebre as falas em unidades curtas, com até duas linhas por entrada como referência. Evite separar artigos dos substantivos e preposições de seus complementos. Deixe tempo para crianças lerem sem pressa.
- Confira a primeira e a última legenda, as transições e as pausas. Os tempos devem ser crescentes, sem sobreposição e dentro da duração do vídeo. Para telões que precisem exibir o texto sem um arquivo acompanhante, entregue uma versão adicional com a legenda incorporada à imagem. Revise tamanho, contraste e distância das bordas em relação às cartelas e aos personagens.

## Entrega

- Guarde roteiro, fontes e mapa dos cortes em `videos/<slug>/`, imagens em `assets/gerados/<slug>/` e exportações locais em `output/<slug>/`.
- Antes da entrega, valide a decodificação do MP4, a duração, a sincronia e a estabilidade das imagens. Confira os quadros da sequência quanto à continuidade e compare a faixa de áudio se ela deveria permanecer igual.
- Na revisão de um vídeo aprovado, exporte a nova versão com nome próprio e indique qual arquivo usar no culto.
