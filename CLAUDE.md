# Claude no projeto Culto Kids

Este arquivo é a porta de entrada para o Claude (Claude Code, Claude no app,
Cowork) neste repositório. É o equivalente a `AGENTS.md`, usado por outros
agentes (Codex e afins) — as regras e a arquitetura são as mesmas; aqui só
ficam o roteamento e as notas de como executar cada etapa com as
ferramentas do Claude.

## Ordem de trabalho

1. Respeitar primeiro as instruções de sistema, do usuário e do ambiente.
2. Ler `.agents/rules/project.md` em qualquer tarefa neste repositório.
3. Carregar somente as regras e skills relacionadas à tarefa atual, usando a
   ferramenta `Skill` para disparar as skills locais listadas abaixo.
4. Preservar alterações existentes que não pertençam à tarefa.
5. Validar o resultado antes de considerá-lo concluído (renderizar e revisar
   slides sempre que a tarefa envolver uma apresentação).

## Roteamento de regras

As regras são as mesmas de `AGENTS.md` — não foram duplicadas:

| Tarefa | Leitura obrigatória |
| --- | --- |
| Qualquer alteração no repositório | `.agents/rules/project.md` |
| Criar, editar ou revisar conteúdo infantil | `.agents/rules/content-and-safety.md` |
| Criar, editar ou revisar slides | `.agents/rules/slides.md`, `docs/especificacoes-apresentacoes.md` e `docs/fluxo-desenvolvimento-apresentacoes.md` |
| Publicar, compartilhar ou reconciliar edição mobile | `.agents/rules/publication.md` e `docs/operacao-remota-e-drive.md` |

Use `referencias/` somente para consulta. Nunca altere os originais. Use os
assets aprovados em `assets/`, especialmente `assets/personagens/vovo-docura.png`
quando a aula pedir a personagem.

## Skills locais (via ferramenta `Skill`)

As skills reais vivem em `.agents/skills/`; `.claude/skills/` guarda apenas um
espelho fino (mesmo `name`/`description`, para a descoberta funcionar) que
aponta de volta para o `SKILL.md` canônico e registra as diferenças de
execução para o Claude. Leia sempre o `SKILL.md` canônico completo antes de
agir — o espelho existe só para o Claude encontrar a skill certa.

- `criar-apresentacao-culto-kids`: criar ou alterar roteiro, assets, gerador e PPTX.
- `direcao-de-arte-culto-kids`: usar ao planejar ou revisar cenas ilustradas e continuidade visual.
- `participacao-culto-kids`: usar ao escrever ou revisar perguntas e atividades para turmas de idades variadas.
- `criar-video-culto-kids`: criar ou revisar vídeos narrados, montar planos e cortes e preparar legendas.
- `revisar-apresentacao-culto-kids`: executar QA visual, pedagógico, textual e bíblico.
- `publicar-apresentacao-culto-kids`: publicar no Drive, manter `publicacao.json` e reconciliar edições mobile.
- `pptx`: gerar, editar, validar e renderizar apresentações `.pptx` editáveis.
- `pdf`: extrair, montar, validar e manipular arquivos `.pdf`.
- `slides`: apoiar direção visual, estratégias de composição e layout de slides; não substituir o gerador oficial PPTX editável.
- `presentation-design`: planejar hierarquia, composição, narrativa e carga cognitiva antes de gerar os slides; não substituir o gerador oficial PPTX editável.
- `canvas-design`: criar conceitos de direção de arte e assets estáticos; não substituir o gerador oficial da apresentação.
- `video-design`: definir direção visual, paleta e escala tipográfica para vídeos 16:9.
- `ffmpeg`: cortar, mixar áudio, aplicar legendas e exportar MP4 H.264/AAC.
- `remotion-best-practices`: orientar vídeos programáticos em React/Remotion quando aplicável.
- `remotion-captions`: transcrever, sincronizar e animar legendas em projetos Remotion.
- `gws-drive`: gerenciar arquivos e pastas no Google Drive via CLI `gws`.
- `gws-drive-upload`: enviar PPTX, PDF e pacotes de fontes ao Google Drive via CLI `gws`.
- `gws-slides`: ler e conferir apresentações no Google Slides via CLI `gws`.
- `skill-creator`: criar, melhorar e validar skills (incluindo `quick_validate.py`).

`find-skills` (em `.agents/skills/find-skills/`) não tem espelho: é um
instalador de CLI para o ecossistema `skills.sh`. No Claude, use `npx skills`
ou as ferramentas nativas de descoberta de skills da sessão para o mesmo fim.

## Equivalências de ferramentas para o Claude

As skills locais já cobrem a maior parte do fluxo; observe apenas estas
adaptações quando o procedimento depender de ferramenta de ambiente:

- **skill local `pptx`** (gerar, editar, renderizar e inspecionar o PPTX): gere
  com `node gerar-pptx.js` dentro da pasta da apresentação (usa `pptxgenjs`);
  para renderizar e inspecionar cada slide, use os scripts de
  `.agents/skills/pptx/scripts/` ou converta com o LibreOffice —
  `soffice --headless --convert-to png --outdir <pasta-saida> <arquivo.pptx>`
  (ou `--convert-to pdf` e revisar página a página) — e leia as imagens
  geradas com a ferramenta de leitura de arquivos.
- **geração de imagem** (quando faltar um asset aprovado): use a ferramenta ou
  subagente de geração de imagem disponível nesta sessão, se houver; sem uma
  ferramenta assim, avise o usuário e prefira reaproveitar um asset já
  aprovado em `assets/` ou pedir a imagem a ele.
- **skill local `pdf`**: use a skill `pdf` instalada no projeto (espelhada em
  `.claude/skills/pdf/`) quando o entregável for ou envolver um PDF.
- **Google Drive / Google Slides** (publicação): se o CLI `gws` estiver
  configurado, use `gws-drive`, `gws-drive-upload` e `gws-slides`. Caso
  contrário, procure um conector adequado no registro de MCP da sessão antes de
  publicar; se nenhum estiver disponível, avise o usuário e peça para
  configurar/conectar um, em vez de simular a publicação.

## Orquestração no T3 Code (Opus 5.5 + Astra 6.3)

Neste projeto o T3 Code roda com o **Claude Opus 5.5, esforço `medium`**,
como orquestrador (padrão do projeto), e delega a execução ao **Astra 6.3,
esforço `medium`**, pelo provedor Codex. Esta instrução vale como pedido
permanente do usuário para usar delegados neste repositório.

- **Como delegar:** `delegate_task` com
  `target: { providerInstanceId: "codex", model: "gpt-6.3-astra",
  options: { reasoningEffort: "medium" } }`. Chame
  `orchestrator_capabilities` uma vez por thread antes do primeiro
  `delegate_task`. Se o Astra 6.3 não estiver disponível, avise o usuário;
  não troque de modelo nem faça o trabalho sozinho sem perguntar.
- **O que fica com o Opus (orquestrador):** entender o pedido, ler regras e
  skills, montar o briefing (tema, passagem bíblica, faixa etária, número de
  slides, assets aprovados), dividir o trabalho, revisar o resultado do
  Astra, conduzir o QA final (`revisar-apresentacao-culto-kids`) e decidir
  sobre publicação (`publicar-apresentacao-culto-kids`), que sempre exige
  confirmação do usuário.
- **O que vai para o Astra (executor):** escrever `roteiro.md`, implementar
  ou alterar `gerar-pptx.js`, preparar assets, gerar o PPTX com
  `node gerar-pptx.js` e renderizar os slides para revisão.
- **Briefing do delegado:** sempre inclua no `task` o caminho da pasta em
  `apresentacoes/`, as skills canônicas a ler em `.agents/skills/` (o
  Astra lê `AGENTS.md`, não o espelho `.claude/skills/`), as regras de
  `.agents/rules/` pertinentes e o critério de pronto (PPTX gerado e
  slides renderizados sem erro).
- **Revisão:** achados pequenos o Opus corrige direto; ajustes maiores voltam
  ao Astra em um novo `delegate_task` com os achados. Nada é dado como pronto
  sem o QA visual de todos os slides feito pelo Opus.

## Manter isso em dia

Ao criar ou alterar uma skill em `.agents/skills/`, atualize também o
espelho correspondente em `.claude/skills/<nome>/SKILL.md` (mesmo
`name`/`description`) — veja `docs/arquitetura-de-agentes.md`. Rode
`scripts/validar-estrutura-agentes.sh` depois: ele confere os dois lados.

## Regras essenciais

- Público: crianças de 4 a 13 anos.
- Idioma final: português do Brasil (`pt-BR`) com ortografia oficial.
- Apresentações: widescreen 16:9, fonte visível mínima de 24 pt, texto principal branco e alto contraste.
- Conteúdo: linguagem simples, respeitosa, segura e biblicamente fiel.
- Fonte oficial durante a edição: `roteiro.md`, `gerar-pptx.js` e assets locais; após a publicação, o manifesto e o pacote de fontes no Drive preservam a rastreabilidade, enquanto PPTX e Google Slides permanecem como artefatos publicados.
- Uma apresentação só está pronta após renderização e QA visual de todos os slides.
- Uma publicação no Drive exige `publicacao.json` atualizado e sem edição mobile pendente não reconciliada.
