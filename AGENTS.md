# Agentes do projeto — Culto Kids

Este arquivo é a porta de entrada para agentes de IA. As políticas detalhadas ficam em `.agents/rules/` e os procedimentos reutilizáveis em `.agents/skills/`.

> Se o agente for o Claude (Claude Code, Claude no app, Cowork), use também `CLAUDE.md` — porta de entrada equivalente, com as mesmas regras e um espelho das skills em `.claude/skills/` já com notas de execução para as ferramentas do Claude.

## Orquestração no T3 Code

No T3 Code, o Claude Opus 5.5 orquestra e delega a execução ao Astra 6.3
(provedor Codex, esforço `medium`); veja a seção de orquestração em
`CLAUDE.md`. Quando você receber uma tarefa delegada: faça o trabalho você
mesmo, sem abrir subagentes; leia as regras e o `SKILL.md` canônico em
`.agents/skills/` indicados no briefing; não publique no Drive (a publicação
fica com o orquestrador); e termine relatando os arquivos alterados, os
comandos executados e onde estão os slides renderizados.

## Ordem de trabalho

1. Respeitar primeiro as instruções de sistema, do usuário e do ambiente.
2. Ler `.agents/rules/project.md` em qualquer tarefa neste repositório.
3. Carregar somente as regras e skills relacionadas à tarefa atual.
4. Preservar alterações existentes que não pertençam à tarefa.
5. Validar o resultado antes de considerá-lo concluído.

## Roteamento de regras

| Tarefa | Leitura obrigatória |
| --- | --- |
| Qualquer alteração no repositório | `.agents/rules/project.md` |
| Criar, editar ou revisar conteúdo infantil | `.agents/rules/content-and-safety.md` |
| Criar, editar ou revisar slides | `.agents/rules/slides.md`, `docs/especificacoes-apresentacoes.md` e `docs/fluxo-desenvolvimento-apresentacoes.md` |
| Publicar, compartilhar ou reconciliar edição mobile | `.agents/rules/publication.md` e `docs/operacao-remota-e-drive.md` |

Use `referencias/` somente para consulta. Nunca altere os originais. Use os assets aprovados em `assets/`, especialmente `assets/personagens/vovo-docura.png` quando a aula pedir a personagem.

## Skills locais

### Fluxos do Culto Kids

- `.agents/skills/criar-apresentacao-culto-kids/`: criar ou alterar roteiro, assets, gerador e PPTX.
- `.agents/skills/direcao-de-arte-culto-kids/`: usar ao planejar ou revisar cenas ilustradas e continuidade visual.
- `.agents/skills/participacao-culto-kids/`: usar ao escrever ou revisar perguntas e atividades para turmas de idades variadas.
- `.agents/skills/criar-video-culto-kids/`: criar ou revisar vídeos narrados, montar planos e cortes e preparar legendas.
- `.agents/skills/revisar-apresentacao-culto-kids/`: executar QA visual, pedagógico, textual e bíblico.
- `.agents/skills/publicar-apresentacao-culto-kids/`: publicar no Drive, manter `publicacao.json` e reconciliar edições mobile.

### Apresentações, documentos e design

- `.agents/skills/pptx/`: gerar, editar, validar e renderizar apresentações `.pptx` editáveis.
- `.agents/skills/pdf/`: extrair, montar, validar e manipular arquivos `.pdf`.
- `.agents/skills/slides/`: apoiar direção visual, estratégias de composição e layout de slides; não substituir o gerador oficial PPTX editável.
- `.agents/skills/presentation-design/`: planejar hierarquia, composição, narrativa e carga cognitiva antes de gerar os slides; não substituir o gerador oficial PPTX editável.
- `.agents/skills/canvas-design/`: criar conceitos de direção de arte e assets estáticos; não substituir o gerador oficial PPTX editável.

### Vídeo e legendas

- `.agents/skills/video-design/`: definir direção visual, paleta, escala tipográfica e revisão por folha de contato para vídeos 16:9.
- `.agents/skills/ffmpeg/`: cortar, mixar áudio, gerar ou queimar legendas e exportar MP4 H.264/AAC.
- `.agents/skills/remotion-best-practices/`: orientar vídeos programáticos em React/Remotion quando aplicável.
- `.agents/skills/remotion-captions/`: transcrever, sincronizar e animar legendas em projetos Remotion.

### Google Workspace e manutenção de skills

- `.agents/skills/gws-drive/`: gerenciar arquivos e pastas no Google Drive via CLI `gws`.
- `.agents/skills/gws-drive-upload/`: enviar PPTX, PDF e pacotes de fontes ao Google Drive via CLI `gws`.
- `.agents/skills/gws-slides/`: ler e conferir apresentações no Google Slides via CLI `gws`.
- `.agents/skills/skill-creator/`: criar, melhorar, avaliar e validar skills (incluindo `quick_validate.py`).
- `.agents/skills/find-skills/`: descobrir e instalar novas skills pelo registro `skills.sh`.

Quando uma tarefa corresponder a uma skill, leia o `SKILL.md` completo antes de agir. Combine skills quando o pedido cobrir mais de uma etapa do ciclo de vida.

## Regras essenciais

- Público: crianças de 4 a 13 anos.
- Idioma final: português do Brasil (`pt-BR`) com ortografia oficial.
- Apresentações: widescreen 16:9, fonte visível mínima de 24 pt, texto principal branco e alto contraste.
- Conteúdo: linguagem simples, respeitosa, segura e biblicamente fiel.
- Fonte oficial durante a edição: `roteiro.md`, `gerar-pptx.js` e assets locais; após a publicação, o manifesto e o pacote de fontes no Drive preservam a rastreabilidade, enquanto PPTX e Google Slides permanecem como artefatos publicados.
- Uma apresentação só está pronta após renderização e QA visual de todos os slides.
- Uma publicação no Drive exige `publicacao.json` atualizado e sem edição mobile pendente não reconciliada.
