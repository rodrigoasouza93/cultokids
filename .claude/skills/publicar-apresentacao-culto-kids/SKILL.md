---
name: publicar-apresentacao-culto-kids
description: Publicar apresentações do Culto Kids no Google Drive ou Google Slides, atualizar publicacao.json, verificar o artefato remoto e reconciliar alterações feitas pelo celular com a fonte oficial. Usar quando o pedido mencionar publicar, enviar ao Drive, compartilhar, importar para Google Slides, atualizar uma versão remota, conferir vínculo de publicação ou reconciliar edição mobile.
---

# Publicar apresentação Culto Kids — espelho para Claude

Skill canônica: [`.agents/skills/publicar-apresentacao-culto-kids/SKILL.md`](../../../.agents/skills/publicar-apresentacao-culto-kids/SKILL.md).
Leia o arquivo inteiro antes de agir.

## Diferenças de execução para o Claude

- Se o CLI `gws` estiver configurado na máquina, utilize as skills locais
  `gws-drive`, `gws-drive-upload` e `gws-slides`. Caso contrário, procure um
  conector de Google Drive/Slides no registro de MCP da sessão antes de
  publicar; se nenhum estiver disponível, avise o usuário e peça para
  configurar/conectar um em vez de simular a publicação ou pular a etapa de
  leitura de volta do artefato remoto.
- Mantenha a leitura de conferência do artefato publicado (título,
  quantidade de slides, formato) como parte obrigatória, mesmo usando um
  conector diferente do previsto originalmente no procedimento.
