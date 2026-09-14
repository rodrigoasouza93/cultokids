---
name: baoyu-slide-deck
description: Generates professional slide deck images from content. Creates outlines with style instructions, then generates individual slide images. Use when user asks to "create slides", "make a presentation", "generate deck", "slide deck", or "PPT".
---

# baoyu-slide-deck — espelho para Claude

Dependência externa vendorizada no projeto (laboratório de direção visual —
não gera o PPTX final editável do Culto Kids; use `criar-apresentacao-culto-kids`
para isso). Skill canônica:
[`.agents/skills/baoyu-slide-deck/SKILL.md`](../../../.agents/skills/baoyu-slide-deck/SKILL.md).
Leia o arquivo inteiro (e os arquivos em `references/` que ele indicar) antes
de agir.

## Nota de ambiente

A skill já detecta e se adapta à ferramenta de geração de imagem disponível
em cada runtime (inclusive no Claude). Ela requer o binário `bun` ou `npx`
disponível no `PATH`; neste projeto o Node.js já está instalado, então
`npx` cobre o requisito mesmo sem `bun`.
