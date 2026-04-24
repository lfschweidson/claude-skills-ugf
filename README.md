# claude-skills-ugf

Skills customizadas da **Schweidson Advogados** para o Claude Code, focadas no contencioso estratégico da **Unimed Grande Florianópolis (UGF)**.

## Skills incluídas

| Skill | Uso |
|---|---|
| `peticoes-ugf` | Elaboração de peças (contestação, agravo, apelação, memoriais…) no modelo TIMBRE_UGF |
| `triagem-pdpj-ugf` | Triagem diária de processos novos (Gmail PDPJ → eProc → Projuris) |
| `performance-exito-ugf` | Controladoria jurídica semanal, honorários de êxito |
| `pautas-memoriais-ugf` | Pautas de julgamento e memoriais no TJSC 2º grau |
| `pesquisa-jurisprudencial-ugf` | Pesquisa diária de precedentes pró-operadora |
| `assistente-compras` | Otimização de compras com cashback, milhas e pontos |
| `assistente-viagens` | Planejamento de voos e hospedagens |

## Instalação

Clone o repositório e instale como plugin local:

```bash
git clone git@github.com:lfschweidson/claude-skills-ugf.git ~/claude-skills-ugf
```

Dentro do Claude Code:

```
/plugin install ~/claude-skills-ugf
/reload-plugins
```

## Atualizações

Para puxar mudanças feitas em outra máquina:

```bash
cd ~/claude-skills-ugf && git pull
```

Depois, no Claude Code: `/reload-plugins`.
