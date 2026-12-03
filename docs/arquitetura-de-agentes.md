# Arquitetura de agentes

O projeto separa contexto, políticas e procedimentos para reduzir repetição e tornar o comportamento dos agentes previsível.

```text
AGENTS.md                         # porta de entrada e roteamento
.agents/
├── rules/                        # políticas canônicas por domínio
│   ├── project.md
│   ├── content-and-safety.md
│   ├── slides.md
│   └── publication.md
└── skills/                       # procedimentos acionáveis
    ├── criar-apresentacao-culto-kids/
    ├── criar-video-culto-kids/
    ├── revisar-apresentacao-culto-kids/
    ├── publicar-apresentacao-culto-kids/
    ├── presentation-design/      # dependência externa de design
    ├── baoyu-slide-deck/         # laboratório de direção visual
    └── canvas-design/            # direção de arte e assets estáticos
CLAUDE.md                         # porta de entrada equivalente para o Claude
.claude/
└── skills/                       # espelhos finos das skills de .agents/skills/, para o Claude descobrir e disparar
    ├── criar-apresentacao-culto-kids/
    ├── criar-video-culto-kids/
    ├── revisar-apresentacao-culto-kids/
    ├── publicar-apresentacao-culto-kids/
    ├── presentation-design/
    ├── baoyu-slide-deck/
    └── canvas-design/
docs/                             # especificações detalhadas para consulta
templates/                        # modelos reutilizáveis de artefatos
```

## Responsabilidade de cada camada

- `AGENTS.md`: dizer o que deve ser lido para cada tipo de tarefa e registrar poucas regras essenciais.
- `.agents/rules/`: definir restrições estáveis e obrigatórias, sem descrever ferramentas passo a passo.
- `.agents/skills/`: descrever como executar uma tarefa recorrente do início ao fim.
- `CLAUDE.md` e `.claude/skills/`: adaptar o mesmo roteamento e as mesmas skills para o Claude, sem duplicar política ou procedimento — só apontar para a fonte canônica e registrar equivalências de ferramentas.
- `docs/`: guardar explicações detalhadas, decisões operacionais e especificações do domínio.
- `templates/`: fornecer a estrutura inicial dos arquivos que serão criados nas apresentações.

## Como ampliar

### Nova regra

Criar um arquivo curto em `.agents/rules/`, escolher uma única fonte canônica e adicionar seu gatilho à tabela de roteamento do `AGENTS.md`. Não copiar a mesma regra para uma skill e para um documento.

### Nova skill

Criar `.agents/skills/<nome-em-kebab-case>/SKILL.md` com somente `name` e `description` no frontmatter. Incluir `agents/openai.yaml`, manter o procedimento conciso e referenciar as regras e os documentos existentes. Validar a skill com o validador oficial antes de entregá-la. Criar (ou atualizar) também o espelho em `.claude/skills/<nome>/SKILL.md`: mesmo `name`/`description`, corpo curto apontando para o `SKILL.md` canônico e, quando fizer diferença, uma seção "Diferenças de execução para o Claude".

Skills externas devem ser instaladas sem modificar seu procedimento. Quando o validador do Codex exigir uma normalização de metadados, preservar os valores originais e registrar a adaptação. Restrições específicas do Culto Kids devem ficar no `AGENTS.md`, nas regras do projeto ou nas skills locais que as coordenam.

### Nova automação determinística

Adicionar um script à skill apenas quando a mesma lógica for repetida ou precisar de execução consistente. Testar o script com um caso real e evitar criar arquivos auxiliares que não façam parte do fluxo.

## Validação local

Executar `scripts/validar-estrutura-agentes.sh` após mudar o roteamento, as regras, as skills ou os espelhos em `.claude/skills/`. Para uma skill nova ou alterada, executar também o `quick_validate.py` oficial do `skill-creator`.

## Princípio de manutenção

Uma informação deve ter uma fonte canônica. O `AGENTS.md` roteia, a regra restringe, a skill executa e a documentação explica.
