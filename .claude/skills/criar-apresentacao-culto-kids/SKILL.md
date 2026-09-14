---
name: criar-apresentacao-culto-kids
description: Criar ou editar apresentações bíblicas infantis do Culto Kids, incluindo briefing, roteiro, plano de slides, assets, gerar-pptx.js, PPTX editável e registro inicial de QA. Usar quando o pedido envolver uma nova aula, novos slides, alteração de conteúdo ou layout, regeneração de PPTX ou adaptação de uma apresentação existente em apresentacoes/.
---

# Criar apresentação Culto Kids — espelho para Claude

Skill canônica: [`.agents/skills/criar-apresentacao-culto-kids/SKILL.md`](../../../.agents/skills/criar-apresentacao-culto-kids/SKILL.md).
Leia o arquivo inteiro antes de agir — o procedimento completo vive só lá,
para não haver duas fontes divergentes (ver `docs/arquitetura-de-agentes.md`).

## Diferenças de execução para o Claude

- Onde o procedimento citar a **skill global `presentations`**: gere o PPTX
  com `node gerar-pptx.js` na pasta da apresentação e renderize/inspecione
  os slides convertendo com LibreOffice —
  `soffice --headless --convert-to png --outdir <pasta-saida> <arquivo.pptx>`
  — depois leia as imagens geradas.
- Onde citar **`imagegen`** para um asset que falte: use a ferramenta de
  geração de imagem disponível na sessão atual, se houver; senão, avise o
  usuário e prefira um asset já aprovado em `assets/`.
- O fluxo automático com `.baoyu-skills/baoyu-slide-deck/EXTEND.md` usa a
  skill `baoyu-slide-deck` (espelhada em `.claude/skills/baoyu-slide-deck/`)
  só para explorar direção visual — nunca como gerador do PPTX final.
- Publicação é uma etapa separada: use a skill `publicar-apresentacao-culto-kids`.
