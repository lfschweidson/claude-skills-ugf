# Estrutura das Planilhas-Base — Mapeamento de Colunas e Uso

## 1. Premissa: Planilhas como Registro Histórico

As planilhas não representam a verdade definitiva sobre a carteira. São registros históricos da situação processual na data em que foram compiladas.

Portanto:
- Servem como ponto de partida informacional (Camada 1 de Informação)
- Devem ser validadas tecnicamente contra eProc (Camada 2)
- Até validação expressa do escritório (Camada 3), todos os dados são "classificações técnicas propostas"

As planilhas podem conter:
- Informações corretas e atualizadas naquela data
- Informações desatualizadas (processo evoluiu desde então)
- Informações divergentes da realidade técnica no eProc
- Campos sem preenchimento ou preenchimento incompleto

**Nenhuma coluna ou dado deve ser considerado verdade sem confirmação no eProc.**

---

## 2. Base Originária — Processos Conduzidos desde Agosto/2025

### 2.1 Arquivo Principal
`Cópia de 2300 BASE ATIVA CIVEL - SCHWEIDSON FEVEREIRO2026.xlsx`

Data de compilação: **Fevereiro/2026** (mais recente)

### 2.2 Colunas Relevantes para Análise de Êxito

| Coluna | Nome | Tipo | Descrição | Uso |
|--------|------|------|-----------|-----|
| A | Número do Processo | Texto | CNJ completo | Usar para buscar no eProc |
| B | Autor | Texto | Nome da parte autora | Confirmação de identidade |
| C | Comarca | Texto | Comarca de origem | Contexto |
| D | Data Distribuição | Data | Data de entrada na justiça | Contexto |
| E | Resultado | Texto | "Improcedência", "Procedência", "Acordo", etc. | **Validar contra eProc** |
| F | Sentença/Acórdão | Data | Data da decisão | Registrar em base saneada |
| G | Recurso UNIMED | Sim/Não | Houve recurso | Usar como pista, validar |
| H | Data Recurso UNIMED | Data | Data de interposição | Validar contra eProc |
| I | Resultado Recurso UNIMED | Texto | "Provido", "Não Provido", etc. | **Validar contra eProc** |
| J | Recurso Autor | Sim/Não | Houve recurso do autor | Usar como pista |
| K | Data Recurso Autor | Data | Data de interposição | Validar contra eProc |
| L | Resultado Recurso Autor | Texto | "Não Provido", etc. | **Validar contra eProc** |
| M | Trânsito | Sim/Não | Transitou em julgado | Usar como pista, **validar contra eProc** |
| N | Data Trânsito | Data | Data do trânsito | Se marcado "Sim", confirmar data |
| O | Dano Moral | Sim/Não/Valor | Houve condenação em DM | **Relevante para procedência parcial sem DM** |
| P | Observações | Texto | Notas do compilador | Ler com atenção |

### 2.3 Orientações de Uso

**Colunas em Negrito (E, I, L, M):** São as que apresentam maior taxa de divergência com eProc (19% de reforma em P1-P3). Priorizar verificação.

**Coluna O (Dano Moral):** Fundamental para identificar se uma procedência parcial é "sem danos morais". Procurar:
- "Sim" = houve condenação em DM
- "Não" = não houve condenação em DM
- Valor = quantia da condenação
- Em branco = incerto, validar no eProc

**Coluna P (Observações):** Pode conter informações qualitativas importantes. Ler sempre.

---

## 3. Bases Migradas — Processos de Escritório Anterior

### 3.1 Arquivos

| Arquivo | Data Migração | Processos |
|---------|---------------|-----------|
| `2025.08.26 - 1º LOTE_CONSOLIDADO.xlsx` | 26/08/2025 | Processados e classificados |
| `2025.08.26 - 1º LOTE_RESIDUAL.xlsx` | 26/08/2025 | Não consolidados; podem ser duplicatas |
| `2025.09.23 - 2º LOTE_CONSOLIDADO.xlsx` | 23/09/2025 | Processados e classificados |
| `2025.10.20 - 3º LOTE_CONSOLIDADO.xlsx` | 20/10/2025 | Processados e classificados |
| `2025.11.24 - 4º LOTE_CONSOLIDADO v.f.xlsx` | 24/11/2025 | Processados e classificados (versão final) |

### 3.2 Estrutura Similar

Mesmas colunas da base originária, com adições:

| Coluna Adicional | Nome | Tipo | Descrição |
|-----------------|------|------|-----------|
| Q | Lote | Texto | "1º Lote Consolidado", "1º Lote Residual", etc. |
| R | Data Migração | Data | Data formal da migração |
| S | Fase até Migração | Dropdown | "Sem sentença", "Sentença prof.", "Rec. T.O.", "STJ/STF" |
| T | % Contratual | Porcentagem | 8,0%, 4,8%, 5,6%, 6,4% (calculado conforme fase) |

### 3.3 Regra Crítica para Migrados

Para cada processo migrado, registrar qual era a **fase mais avançada alcançada até a data da migração**. Esta é a única data que importa para cálculo do percentual contratual.

**Exemplo:**
- Lote migrado em 26/08/2025
- Processo com sentença de 10/07/2025 e recurso interposto em 15/08/2025
- Status no eProc em 26/08/2025: fase = "Recurso em tribunal de origem"
- Percentual = 5,6% (não 4,8%, que seria só por sentença)

---

## 4. Colunas Críticas para Classificação de Êxito

Ao analisar as planilhas, priorizar verificação no eProc das seguintes colunas:

### 4.1 Resultado (Coluna E / Base Originária)
Registra a conclusão do caso. Categorias observadas:
- "Improcedência" — processos com sentença de rejeição dos pedidos
- "Procedência" — processos com sentença de acolhimento
- "Procedência Parcial" — processos com acolhimento parcial
- "Acordo" — processos encerrados por acordo
- "Sentença Favorável" — descrição genérica (validar qual é a decisão)
- Em branco — processo sem decisão ainda

**Ação:** Para cada um, buscar no eProc e confirmar. Se "Procedência Parcial", verificar coluna O (Dano Moral).

### 4.2 Resultado Recurso UNIMED (Coluna I)
Registra o resultado de eventual recurso interposto pela UNIMED. Categorias:
- "Provido" — tribunal acolheu o recurso
- "Não Provido" — tribunal negou o recurso
- "Não Conhecido" — tribunal não admitiu por questão processual
- Em branco — processo não tem recurso ou recurso ainda não julgado

**Ação:** Se "Provido", registrar como resultado favorável. Se "Não Provido", confirmar se há outro recurso pendente.

### 4.3 Resultado Recurso Autor (Coluna L)
Registra resultado de eventual recurso interposto pela parte autora. Categorias:
- "Não Provido" — tribunal negou o recurso (favorável à UNIMED)
- "Provido" — tribunal acolheu (desfavorável)
- Em branco — sem recurso ou não julgado

**Ação:** Se "Não Provido", e a sentença anterior era favorável à UNIMED (improcedência ou proc. parcial sem DM), registrar como êxito (desprovimento mantém resultado).

### 4.4 Trânsito em Julgado (Colunas M e N)
Registra se o processo transitou e em que data. **Crítico para apuração de honorários.**

**Ação:** Se marcado "Sim", confirmar no eProc se há registro de trânsito. Se "Não", mas há tempo suficiente desde última decisão sem recurso, pode ter transitado (atualização superveniente).

### 4.5 Dano Moral (Coluna O)
Registra se houve condenação em DM.

**Ação:** Fundamental para classificar procedência parcial:
- Se "Não" ou em branco com confirmação: = procedência parcial sem DM (êxito)
- Se "Sim" com valor: = condenação em DM (não é êxito nesse aspecto)
- Se "Sim" parcial ou reduzido: pode ser êxito parcial (validar no eProc o valor exato)

---

## 5. Google Drive — Localização das Planilhas

### 5.1 Pasta Principal
**URL:** https://drive.google.com/drive/folders/1YUx8KR5_FJYqil88CiUXO7ZUODtO8RNM

**Acessar via:**
1. Chrome MCP: navigate para a URL
2. Ou usar mcp__google_drive_search para buscar por nome
3. Ou usar mcp__google_drive_fetch se tiver o Google Sheet ID

### 5.2 Google Sheet IDs

Se precisar acessar as planilhas via Google Sheets API ou Chrome JavaScript, usar estes IDs:

| Arquivo | Google Sheet ID (exemplo) |
|---------|--------------------------|
| Base Originária Fevereiro/2026 | [ID obtido na URL do Google Drive quando abrir a planilha] |
| 1º Lote Consolidado | [ID] |
| 2º Lote Consolidado | [ID] |
| 3º Lote Consolidado | [ID] |
| 4º Lote Consolidado | [ID] |

**Como encontrar o ID:**
- Abrir a planilha no Google Drive
- URL terá formato: `https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit`
- Copiar a parte entre `/d/` e `/edit`

---

## 6. Consolidação e Limpeza de Bases

### 6.1 Duplicatas Conhecidas
O "1º Lote Residual" pode conter duplicatas dos processos do "1º Lote Consolidado". 

**Ação:** Ao consolidar, comparar números de processo e remover duplicatas.

### 6.2 Atualizações Supervenientes
Bases mais novas incorporam atualizações de bases anteriores. Exemplo:
- "Cópia de 2300 BASE ATIVA CIVEL - SCHWEIDSON FEVEREIRO2026.xlsx" é atualização de "Cópia de 1241 BASE ATIVA CIVEL E 5 ENCERRADOS - SCHWEIDSON SETEMBRO25.xlsx"

**Ação:** Usar sempre a base mais recente. Manter bases antigas apenas para rastreabilidade de revisões.

### 6.3 Processos Encerrados
Algumas bases incluem seção de "processos encerrados" (fechados por êxito ou outro motivo). 

**Ação:** Incluir na análise. Registrar data de encerramento.

---

## 7. Campos Recomendados para Extração

Ao ler as planilhas para a primeira etapa (Fase 1 do SOP), extrair minimamente:

1. Número do processo
2. Autor
3. Resultado registrado (coluna E ou equivalente)
4. Data de sentença/acórdão
5. Recurso UNIMED? (sim/não)
6. Resultado Recurso UNIMED (se houver)
7. Recurso Autor? (sim/não)
8. Resultado Recurso Autor (se houver)
9. Trânsito em Julgado? (sim/não, com data)
10. Dano Moral? (sim/não/valor)
11. Observações (coluna P ou equivalente)

---

## 8. Notas Importantes

### 8.1 Histórico é Ponto de Partida, Não Verdade
Cada coluna nas planilhas é um dado histórico que deve ser validado. Não presumir corretude.

### 8.2 Divergências Esperadas
Com taxa de 19% de divergência detectada em P1-P3, é **esperado** encontrar diferenças entre planilha e eProc. Não é indicador de erro na planilha ou no assistente; é indicador de que eProc tem informação mais atual.

### 8.3 Saneamento é Processo Contínuo
A base saneada nunca está "completa". Continuamente, processos evoluem e novos dados surgem. O assistente mantém a base como instrumento vivo de análise.

### 8.4 Rastreabilidade de Todas as Revisões
Cada vez que um dado é atualizado (planilha → eProc → validação interna), registrar:
- Dado anterior
- Dado novo
- Data da revisão
- Fonte e motivo
- Isso permite auditoria completa

---

## 9. Próximas Etapas

Após ler e consolidar as planilhas (Fase 1), proceder para Fase 2 do SOP: verificação no eProc conforme detalhado em `eproc_verificacao.md`.
