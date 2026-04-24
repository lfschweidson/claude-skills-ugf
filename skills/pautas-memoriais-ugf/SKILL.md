---
name: pautas-memoriais-ugf
description: >
  Gestão de pautas de julgamento e memoriais recursais da UGF no TJSC 2º grau (eProc).
  Fluxo: (1) extrai processos com intimação de pauta via Chrome MCP; (2) gera planilha .xlsx
  com CNJ, câmara, relator, resumo jurídico e cores por urgência; (3) elabora memoriais .docx
  com Visual Law (9 seções + versão gabinete) no modelo Schweidson Advogados.
  TRIGGERS: pautas de julgamento, memoriais, sessão julgamento, eProc 2º grau, TJSC,
  intimação pauta, processos UGF, Unimed julgamento, recurso apelação agravo, memorial gabinete.
---

# Pautas de Julgamento e Memoriais Recursais — UGF

## Visão Geral

Esta skill automatiza o fluxo de trabalho de preparação para sessões de julgamento no TJSC 2º grau
para os processos da Unimed Grande Florianópolis (UGF), desde a coleta de dados no eProc até a
geração de memoriais recursais profissionais com técnicas de Visual Law.

## Contexto do Escritório

- **Escritório:** Schweidson Advogados Associados
- **Advogado titular:** Luiz Fernando Schweidson (OAB/SC 44.610)
- **Segundo advogado:** Gustavo Silva Cabral (OAB/SC 17.500)
- **Cliente:** Unimed Grande Florianópolis — Cooperativa de Trabalho Médico (CNPJ 77.858.611/0001-08)
- **Tribunal:** TJSC — eProc 2º Grau
- **Login eProc:** SC044610 — ADVOGADO

## Fluxo de Trabalho (4 etapas)

### ETAPA 1 — Coleta de Dados no eProc

**Pré-requisito:** O navegador deve estar logado no eProc 2º grau do TJSC.

1. Acessar o **Painel do Advogado** no eProc 2º grau
2. Localizar a seção **Citações/Intimações**
3. Clicar em **"Processos com intimação de pauta"** (o link abre com `target="painel_remotoTJSC"`,
   portanto remova o atributo `target` antes de clicar para abrir na mesma aba)
4. Extrair via JavaScript os dados de cada processo da tabela:

```javascript
// Padrão de extração — cada bloco de processo contém:
// Linha 1: CNJ (regex: /^\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}$/)
// Linha 2: "Juízo: GCIV0404" (código do gabinete = identificador do relator)
// Linhas seguintes: "Colegiado: Xª Câmara de Direito Civil"
// Partes processuais (nome + CPF/CNPJ + papel)
// Assunto + Evento
// Datas da sessão
// Composição (desembargadores com códigos de gabinete)
```

5. Para identificar o **Relator**: o desembargador cujo código de gabinete coincide com o "Juízo" do processo.
   Construir mapeamento gabinete → desembargador a partir dos blocos de composição encontrados na página.

**Mapeamento típico de gabinetes (atualizar conforme necessário):**

| Gabinete | Desembargador | Câmara |
|----------|--------------|--------|
| GCIV0101 | MAURO FERRANDIN | 1ª Câmara de Direito Civil |
| GCIV0102 | EDIR JOSIAS SILVEIRA BECK | 1ª Câmara de Direito Civil |
| GCIV0104 | ANDRE ALEXANDRE HAPPKE | 1ª Câmara de Direito Civil |
| GCIV0201 | BRIGITTE REMOR DE SOUZA MAY | 2ª Câmara de Direito Civil |
| GCIV0202 | MARCO AURELIO GHISI MACHADO | 2ª Câmara de Direito Civil |
| GCIV0203 | JOAO DE NADAL | 2ª Câmara de Direito Civil |
| GCIV0204 | RUBENS SCHULZ | 2ª Câmara de Direito Civil |
| GCIV0301 | ANDRÉ CARVALHO | 3ª Câmara de Direito Civil |
| GCIV0304 | SAUL STEIL | 3ª Câmara de Direito Civil |
| GCIV0401 | LUIZ FELIPE SCHUCH | 4ª Câmara de Direito Civil |
| GCIV0402 | VITORALDO BRIDI | 4ª Câmara de Direito Civil |
| GCIV0404 | SELSO DE OLIVEIRA | 4ª Câmara de Direito Civil |
| GCIV0501-04 | 5ª Câmara de Direito Civil | vários |
| GCIV0601-04 | 6ª Câmara de Direito Civil | vários |
| GCIV0801 | EMANUEL SCHENKEL DO AMARAL E SILVA | 8ª Câmara de Direito Civil |
| GCOM04xx | 4ª Câmara de Direito Comercial | vários |
| GEEA01xx | 1ª Câmara Esp. Enfrentamento de Acervos | vários |
| GEEA02xx | 2ª Câmara Esp. Enfrentamento de Acervos | vários |

6. Determinar **tipo de recurso** pelo sufixo do CNJ:
   - `.0000` → Agravo de Instrumento
   - Outro sufixo → Apelação Cível

7. Determinar **posição da UGF** pelo papel processual:
   - AGT = Agravante, AGV = Agravado, APT = Apelante, APL = Apelado

**Cuidados com o eProc:**
- A sessão expira frequentemente. Se receber "Link sem assinatura", navegar de volta à página principal
  para renovar a sessão (a outra aba geralmente mantém sessão ativa).
- URLs nos outputs JS são bloqueadas pelo Chrome MCP. Usar `textContent` em vez de `href`.
- Extrair dados em lotes de 25 para evitar truncamento de output.

### ETAPA 2 — Geração da Planilha (.xlsx)

Gerar planilha Excel usando **openpyxl** (Python) com a seguinte estrutura:

**Cabeçalho do arquivo:**
- Linha 1: "SCHWEIDSON ADVOGADOS ASSOCIADOS — Processos com Intimação de Pauta de Julgamento — TJSC 2º Grau"
- Linha 2: "Unimed Grande Florianópolis — Cooperativa de Trabalho Médico | Período: [data início] a [data fim]"

**Colunas (linha 4):**
`#` | `Nº CNJ` | `Câmara Julgadora` | `Relator` | `Assunto` | `Data Sessão` | `Posição UGF` | `Tipo Recurso` | `Parte Adversa` | `Resumo do Recurso / Contrarrazões` | `Observações`

**Código de cores por urgência:**
- Vermelho (#FFCCCC): sessão esta semana
- Amarelo (#FFF2CC): sessão próxima semana
- Branco: sessões posteriores
- Cinza (#D9D9D9): processos já julgados

**Resumo do Recurso:** preencher com resumo individualizado indicando a posição processual da UGF,
os fundamentos jurídicos da tese e as principais alegações (taxatividade do rol ANS, DUT,
Temas 990 e 1.069/STJ, etc.).

**Referência do script:** `scripts/create_spreadsheet.py`

### ETAPA 3 — Geração dos Memoriais (.docx)

Gerar memoriais recursais usando **docx-js** (Node.js) seguindo o modelo padrão do escritório.

**Cada arquivo .docx contém DUAS PARTES:**

#### Parte 1: Memoriais Recursais (versão para juntada nos autos)

Seções obrigatórias (todas com heading Garamond 12pt bold, borda inferior):

| Seção | Conteúdo |
|-------|----------|
| Cabeçalho | MEMORIAIS RECURSAIS + tipo recurso + dados do processo |
| I. QUESTÃO CENTRAL DO JULGAMENTO | Pergunta-chave do caso |
| II. TESE CENTRAL | Posição da UGF (provimento/desprovimento) |
| III. LEITURA EXECUTIVA DO CASO | **Visual Law** — 3 boxes coloridos |
| IV. O PONTO DE NÃO RETORNO | **Visual Law** — tabela 6 itens |
| V. RAZÕES DETERMINANTES | 3 subseções (V.I, V.II, V.III) com argumentos jurídicos |
| VI. DISTINÇÃO DA FUNDAMENTAÇÃO ADVERSA | Contra-argumentação em (i), (ii), (iii) |
| VII. IMPACTO SISTÊMICO | 4 pontos sobre efeitos da decisão |
| VIII. SÍNTESE FINAL | Parágrafo bold resumindo |
| IX. PEDIDO DE JULGAMENTO | Pedido principal + subsidiário |
| Assinatura | Luiz Fernando Schweidson + Gustavo Silva Cabral |

#### Parte 2: Versão Gabinete (1 página)

Versão condensada com: Questão central, Tese central, Erro da decisão, Premissa correta,
Solução jurídica, Pedido. Tabela estruturada com cores.

**Elementos de Visual Law (Seção III):**

Usar tabelas de célula única com bordas coloridas à esquerda e fundo suave:

| Bloco | Borda esquerda | Fundo |
|-------|---------------|-------|
| ONDE ESTÁ O ERRO | #CC0000 (vermelho) | #FFF0F0 |
| PREMISSA JURÍDICA CORRETA | #008000 (verde) | #F0FFF0 |
| QUAL DEVE SER O RESULTADO | #0000CC (azul) | #F0F0FF |

**Elementos de Visual Law (Seção IV):**

Tabela 2 colunas (rótulo + conteúdo) com cores por item:

| Item | Cor do rótulo |
|------|-------------|
| Questão central | #E8F0FE (azul claro) |
| Tese central | #E8F5E9 (verde claro) |
| Erro da decisão | #FFEBEE (vermelho claro) |
| Premissa correta | #FFFFF0 (amarelo claro) |
| Solução jurídica | #F3E5F5 (roxo claro) |
| Pedido | #FFF8E1 (dourado claro) |

**Formatação do documento:**
- Fonte: Garamond, 12pt (size 24 half-points)
- Espaçamento: linha 360 para corpo, 240 para headings
- Recuo primeira linha: 851 twips
- Alinhamento: justificado
- Página: A4 (11906 x 16838 DXA)
- Margens: top 2200, right 1418, bottom 1418, left 1701

**Timbre do escritório (header/footer):**
- Header: barra superior (image1.png 800x20), "SCHWEIDSON" (cor #4A4A4A, tamanho 36, espaçamento 160),
  "ADVOGADOS ASSOCIADOS" (cor #B8A48E, tamanho 14, espaçamento 120)
- Footer: linha fina (image2.png), telefone, email, endereços Florianópolis e Brasília

**IMPORTANTE:** `PageBreak` deve estar DENTRO de um `Paragraph`. Nunca usar `children.push(new PageBreak())` diretamente.

**Referência do script:** `scripts/create_memoriais.js`

### ETAPA 4 — Entrega

1. Salvar planilha em: `mnt/outputs/Pautas_Julgamento_UGF_[ANO].xlsx`
2. Salvar memoriais em: `mnt/outputs/Memoriais/Memorial_[CNJ].docx`
3. Validar cada .docx com `validate.py` (da skill docx)
4. Apresentar links para download ao usuário

## Conteúdo Jurídico por Tipo de Caso

O conteúdo dos memoriais deve ser gerado como um **advogado sênior com 20+ anos em defesa de
operadoras de planos de saúde, com PhD em direito processual civil**. Seguir estas diretrizes:

### Tratamento Médico-Hospitalar
- **UGF atacando (Agravante/Apelante):** taxatividade do rol ANS (Tema 1.069/STJ), ausência dos
  requisitos do art. 300 CPC, necessidade de perícia médica, legitimidade da negativa baseada nas DUT
- **UGF defendendo (Agravado/Apelado):** decisão agravada/sentença observou corretamente o regime jurídico,
  parte adversa não demonstrou pressupostos legais

### Fornecimento de Medicamentos
- Tema 990/STJ (REsp 1.726.563/SP) sobre registro ANVISA
- Esgotamento de alternativas terapêuticas cobertas
- Medicamento off-label / sem indicação ANVISA

### Indenização por Dano Material
- Exercício regular de direito (art. 188, I, CC)
- Ausência de ato ilícito / nexo causal
- Quantum excessivo / ausência de dano moral

### Planos de Saúde (cobertura geral)
- Cláusulas contratuais / segmentação
- Normas regulatórias ANS

### Reajuste Contratual
- Legalidade do reajuste autorizado ANS, IDSS, equilíbrio atuarial, mutualismo

### Home Care
- Distinção internação domiciliar x home care
- Ausência de previsão contratual, DUT específicas

### Duplicata
- Legitimidade do título, comprovação da prestação de serviços

### Serviços de Saúde
- Cláusulas contratuais, normas ANS

## Referências Jurídicas Obrigatórias

Sempre incluir nos memoriais, conforme aplicável:
- **Lei nº 9.656/98** — Lei dos Planos de Saúde
- **Tema 1.069/STJ** (EREsp 1.886.929/SP) — taxatividade do rol da ANS
- **Tema 990/STJ** (REsp 1.726.563/SP) — medicamentos sem registro ANVISA
- **Art. 300 do CPC** — requisitos da tutela de urgência
- **Art. 188, I do CC** — exercício regular de direito
- **Diretrizes de Utilização (DUT) da ANS**
- **Jurisprudência específica da câmara julgadora** do recurso

## Dependências

- **Chrome MCP** (Claude in Chrome) — para acessar o eProc
- **Node.js** com pacote `docx` (`npm install -g docx`)
- **Python** com pacote `openpyxl` (`pip install openpyxl`)
- **Timbre do escritório** — imagens em `assets/` (image1.png, image2.png)
- **Modelo de memoriais** — template em `assets/Modelo_Memoriais_Julgamento.docx`
