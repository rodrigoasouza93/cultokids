---
name: criar-apresentacao-culto-kids
description: Criar ou editar apresentações bíblicas infantis do Culto Kids, incluindo briefing, roteiro, plano de slides, assets, gerar-pptx.js, PPTX editável e registro inicial de QA. Usar quando o pedido envolver uma nova aula, novos slides, alteração de conteúdo ou layout, regeneração de PPTX ou adaptação de uma apresentação existente em apresentacoes/.
---

# Criar apresentação Culto Kids — espelho para Claude

Skill canônica: [`.agents/skills/criar-apresentacao-culto-kids/SKILL.md`](../../../.agents/skills/criar-apresentacao-culto-kids/SKILL.md).
Leia o arquivo inteiro antes de agir — o procedimento completo vive só lá,
para não haver duas fontes divergentes (ver `docs/arquitetura-de-agentes.md`).

## Diferenças de execução para o Claude

- Onde o procedimento citar a **skill local `pptx`**: gere o PPTX com
  `node gerar-pptx.js` na pasta da apresentação e renderize/inspecione os
  slides seguindo a própria skill `.agents/skills/pptx/SKILL.md` (ou convertendo
  com LibreOffice — `soffice --headless --convert-to png --outdir <pasta-saida> <arquivo.pptx>`
  — para depois ler as imagens geradas).
- Onde citar geração de imagem para um asset que falte: use a ferramenta ou
  subagente de geração de imagem disponível na sessão atual; senão, avise o
  usuário e prefira um asset já aprovado em `assets/`.
- Para direção visual e composição antes de codificar, consulte `slides` e
  `presentation-design` mantendo o PPTX final totalmente editável.
- Publicação é uma etapa separada: use a skill `publicar-apresentacao-culto-kids`.
