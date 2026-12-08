#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

required_files=(
  "AGENTS.md"
  ".agents/rules/project.md"
  ".agents/rules/content-and-safety.md"
  ".agents/rules/slides.md"
  ".agents/rules/publication.md"
  "docs/arquitetura-de-agentes.md"
)

project_skills=(
  "criar-apresentacao-culto-kids"
  "criar-video-culto-kids"
  "revisar-apresentacao-culto-kids"
  "publicar-apresentacao-culto-kids"
)

external_skills=(
  "find-skills"
  "presentation-design"
  "canvas-design"
  "pptx"
  "pdf"
  "skill-creator"
  "slides"
  "ffmpeg"
  "video-design"
  "gws-drive"
  "gws-drive-upload"
  "gws-slides"
  "remotion-best-practices"
  "remotion-captions"
)

for file in "${required_files[@]}"; do
  if [[ ! -f "$ROOT_DIR/$file" ]]; then
    echo "Arquivo obrigatório ausente: $file" >&2
    exit 1
  fi
done

for skill in "${project_skills[@]}"; do
  skill_dir="$ROOT_DIR/.agents/skills/$skill"
  skill_file="$skill_dir/SKILL.md"
  metadata_file="$skill_dir/agents/openai.yaml"

  if [[ ! -f "$skill_file" || ! -f "$metadata_file" ]]; then
    echo "Skill incompleta: $skill" >&2
    exit 1
  fi

  if ! grep -q "^name: $skill\$" <(tr -d '\r' < "$skill_file"); then
    echo "Nome inconsistente em: $skill_file" >&2
    exit 1
  fi

  if grep -qE '\[?TODO[:\]]' "$skill_file"; then
    echo "TODO pendente em: $skill_file" >&2
    exit 1
  fi
done

for skill in "${external_skills[@]}"; do
  skill_file="$ROOT_DIR/.agents/skills/$skill/SKILL.md"

  if [[ ! -f "$skill_file" ]]; then
    echo "Skill externa ausente: $skill" >&2
    exit 1
  fi

  if ! grep -Eq "^name:[[:space:]]*[\"']?$skill[\"']?\$" <(tr -d '\r' < "$skill_file"); then
    echo "Nome inconsistente em: $skill_file" >&2
    exit 1
  fi
done

if [[ ! -f "$ROOT_DIR/CLAUDE.md" ]]; then
  echo "Arquivo obrigatório ausente: CLAUDE.md" >&2
  exit 1
fi

claude_mirrored_skills=(
  "criar-apresentacao-culto-kids"
  "criar-video-culto-kids"
  "revisar-apresentacao-culto-kids"
  "publicar-apresentacao-culto-kids"
  "presentation-design"
  "canvas-design"
  "pptx"
  "pdf"
  "skill-creator"
  "slides"
  "ffmpeg"
  "video-design"
  "gws-drive"
  "gws-drive-upload"
  "gws-slides"
  "remotion-best-practices"
  "remotion-captions"
)

for skill in "${claude_mirrored_skills[@]}"; do
  mirror_file="$ROOT_DIR/.claude/skills/$skill/SKILL.md"

  if [[ ! -f "$mirror_file" ]]; then
    echo "Espelho ausente em .claude/skills: $skill" >&2
    exit 1
  fi

  if ! grep -Eq "^name:[[:space:]]*[\"']?$skill[\"']?\$" <(tr -d '\r' < "$mirror_file"); then
    echo "Nome inconsistente no espelho: $mirror_file" >&2
    exit 1
  fi
done

echo "Estrutura de agentes válida."
