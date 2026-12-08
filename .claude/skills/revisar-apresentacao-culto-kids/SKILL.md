---
name: revisar-apresentacao-culto-kids
description: Revisar apresentações do Culto Kids em roteiro, JavaScript, PPTX, PDF ou Google Slides, executando QA visual, textual, pedagógico, bíblico e de rastreabilidade. Usar quando o pedido envolver revisar, validar, auditar, aprovar, encontrar problemas, conferir legibilidade ou decidir se uma apresentação infantil está pronta.
---

# Revisar apresentação Culto Kids — espelho para Claude

Skill canônica: [`.agents/skills/revisar-apresentacao-culto-kids/SKILL.md`](../../../.agents/skills/revisar-apresentacao-culto-kids/SKILL.md).
Leia o arquivo inteiro antes de agir.

## Diferenças de execução para o Claude

- Onde o procedimento citar a **skill local `pptx`** para renderizar e
  inspecionar todos os slides: siga os scripts de `.agents/skills/pptx/` ou
  converta o PPTX com LibreOffice —
  `soffice --headless --convert-to png --outdir <pasta-saida> <arquivo.pptx>`
  (ou `--convert-to pdf`) — e leia cada slide gerado com a ferramenta de
  leitura de arquivos antes de dar qualquer veredito de QA.
- Onde citar a **skill local `pdf`**: use a skill `pdf` (espelhada em
  `.claude/skills/pdf/`) quando o entregável for ou envolver um PDF.
- Não aprove uma apresentação sem ter efetivamente olhado a imagem de cada
  slide renderizado — não basta ler `roteiro.md` ou `gerar-pptx.js`.
