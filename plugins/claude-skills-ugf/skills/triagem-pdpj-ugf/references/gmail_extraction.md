# Gmail — Extração de Dados dos E-mails PDPJ

## Visão Geral

Os e-mails PDPJ (Plataforma Digital do Poder Judiciário) são enviados pelo sistema do TJSC
contendo intimações/citações de novos processos publicados no DJE (Diário de Justiça Eletrônico).
O escritório Schweidson Advogados recebe esses e-mails na conta `luizfernando@schweidsonadv.com`.

## Busca no Gmail

### Query de busca:
```
from:pdpj subject:DJE
```

Para filtrar por data específica:
```
from:pdpj subject:DJE after:2026/03/18 before:2026/03/20
```

### Usando MCP Gmail:
```
gmail_search_messages(query="from:pdpj subject:DJE", maxResults=20)
```

Depois ler cada mensagem com:
```
gmail_read_message(messageId="<id>")
```

## Estrutura do E-mail PDPJ

Os e-mails PDPJ tipicamente contêm:

1. **Cabeçalho do e-mail**: Contém informações críticas que devem ser extraídas e armazenadas:
   - Data de recebimento das citações/intimações no domicílio judicial eletrônico (ex.: "01/04/26")
   - Data de abertura dos prazos (ex.: "07/04/2026 (data da citação/intimação)")
   - Essas datas devem ser salvas junto com os dados de cada processo e incluídas na descrição
     das tarefas no Projuris (Etapa 3)
2. **Lista de processos**: Para cada processo:
   - Número CNJ completo
   - Classe processual
   - Partes (autor vs réu)
   - Tipo de ato (citação, intimação, etc.)
   - **Status da tutela** (se deferida, indeferida, parcialmente deferida, etc.)
   - Link ou senha para acesso no eProc

## Delimitação de Início e Fim de Cada Processo

Identificar corretamente onde começa e termina cada processo no e-mail é essencial para não
perder processos ou misturar dados entre eles. Os e-mails PDPJ listam múltiplos processos
em sequência, e a falha na delimitação causa cadastros incompletos ou ausentes.

### Padrão de separação:
Cada bloco de processo no e-mail segue um padrão visual com separadores. O formato típico é:

```
PROCESSO: 00807594020258172001 - PJE  Tribunal de Justiça de Pernambuco
AUTOR: ALYSSON RAFAEL DA SILVA
BENEFICIÁRIO UGF: SIM
SENHA: NÃO DISPONIBILIZADA
RESPONSÁVEL: ESCRITÓRIO SCHWEIDSON
OBS. CITAÇÃO/INTIMAÇÃO - PRAZO PARA CONTESTAÇÃO
HABILITAÇÃO: ESCRITÓRIO REALIZAR A HABILITAÇÃO
. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
```

### Regras de parsing:
1. **Início de processo**: Identificar pela linha que começa com `PROCESSO:` seguida do número
2. **Fim de processo**: Identificar pela sequência de pontos separadores (`. . . .` ou `...` ou
   linha pontilhada) que aparece após o último campo do bloco (geralmente `HABILITAÇÃO:`)
3. **Entre dois separadores**: Todo o conteúdo pertence a um único processo
4. **Campos dentro de cada bloco**: Extrair linha a linha — PROCESSO, AUTOR, BENEFICIÁRIO UGF,
   SENHA, RESPONSÁVEL, OBS, HABILITAÇÃO
5. **Processos sem separador claro**: Se não houver linha pontilhada, usar o próximo `PROCESSO:`
   como delimitador de fim do bloco anterior

### Validação de completude:
Após fazer o parsing de todos os processos do e-mail, validar:
- O número de processos encontrados bate com uma contagem manual dos blocos `PROCESSO:`
- Cada processo tem pelo menos: número CNJ/processo, nome do autor, e observação do ato
- Nenhum processo ficou "colado" ao anterior (dados misturados)

Se a contagem não bater ou algum bloco parecer incompleto, refazer o parsing daquele trecho
com mais cuidado antes de prosseguir.

## Dados a Extrair

Para cada processo no e-mail, extrair:

| Campo | Formato | Exemplo |
|-------|---------|---------|
| CNJ | NNNNNNN-DD.AAAA.J.UF.OOOO | 5007773-62.2026.8.24.0064 |
| Parte autora | Texto | BRUNA APARECIDA TEIXEIRA OLIVATO |
| Senha eProc | 12 dígitos | 443113352826 |
| **Tutela** | Status | Deferida / Indeferida / Requerida / Parcialmente / Sem tutela |
| Data DJE | DD/MM/AAAA | 18/03/2026 |

### Extração do Status da Tutela

O status da tutela é uma informação crítica para priorização. Extrair diretamente do e-mail PDPJ:

- **"Deferida"** ou **"Deferida (Liminar)"** → Tutela concedida — URGENTE
- **"Parcialmente Deferida"** → Parte dos pedidos deferida
- **"Indeferida"** → Tutela negada
- **"Requerida (sem decisão)"** → Pedida mas ainda não decidida
- **"Sem tutela"** → Não houve pedido de tutela

Essa informação é essencial para:
1. Priorizar processos com tutela deferida (cumprimento imediato + análise de agravo)
2. Definir urgência das tarefas no Projuris
3. Colorir a coluna de tutela na planilha

## Filtragem: Processos da UGF

Identificar processos onde a **Unimed Grande Florianópolis** é **ré**, **interessada** ou aparece
em qualquer polo passivo (demandada). O campo `BENEFICIÁRIO UGF: SIM` no e-mail é o indicador
mais confiável — todo processo marcado com esse campo deve ser processado.

### Critérios de identificação:
- `BENEFICIÁRIO UGF: SIM` no bloco do processo — indicador principal
- "UNIMED GRANDE FLORIANÓPOLIS" ou "UGF" aparece como ré/demandada
- "UNIMED GRANDE FLORIANÓPOLIS" ou "UGF" aparece como **interessada** — nesses casos a UGF
  não é parte direta, mas tem interesse jurídico no processo e deve ser cadastrada igualmente
- Tipos de ação típicos: Procedimento Comum Cível, Proc. Juizado Especial Cível,
  Cumprimento Provisório de Decisão, etc.
- Assuntos típicos: Planos de Saúde, Tratamento Médico-Hospitalar, Fornecimento de Medicamentos

### Processos a ignorar:
- Processos onde UGF é autora (sem ser ré ou interessada no mesmo processo)
- Processos de outras operadoras sem vínculo com UGF
- Atos que não são citação/intimação inicial

## Organização por Data DJE

Separar os processos por data de publicação do DJE:
```python
processos_por_dje = {
    "18/03/2026": [...],
    "19/03/2026": [...]
}
```

Cada grupo será uma aba na planilha Excel.

## Formato de Saída

```python
processo = {
    "num": 1,
    "nome": "BRUNA APARECIDA TEIXEIRA OLIVATO",
    "cnj": "5007773-62.2026.8.24.0064",
    "key": "443113352826",
    "tutela": "Requerida (sem decisão)",   # Extraído do e-mail PDPJ
    "qualificacao_ugf": "Ré",             # "Ré", "Interessada", etc.
    "data_recebimento_dje": "01/04/2026", # Data do cabeçalho do e-mail
    "data_abertura_prazo": "07/04/2026",  # Data de abertura dos prazos
    "obs_email": "CITAÇÃO/INTIMAÇÃO - PRAZO PARA CONTESTAÇÃO",  # Campo OBS do bloco
    "classe": "",                          # Será preenchido via eProc
    "valor": "",                           # Será preenchido via eProc
    "juizo": "",                           # Será preenchido via eProc
    "assuntos": "",                        # Será preenchido via eProc
    "status_processo": ""                  # Será preenchido via eProc
}
```

## Dicas e Observações

1. **Múltiplos e-mails por dia**: Pode haver mais de um e-mail PDPJ por dia
2. **Processos repetidos**: Verificar duplicatas pelo CNJ
3. **Senhas do eProc**: Essencial para acesso — sem ela, não é possível consultar os autos
4. **Tutela no e-mail**: Nem sempre o status da tutela está explícito no e-mail; quando não estiver,
   marcar como "Verificar no eProc" para confirmação na Etapa 2
5. **Formato CNJ sem pontuação**: Para uso no eProc: `50077736220268240064` (20 dígitos)
