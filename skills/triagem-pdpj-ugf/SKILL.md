---
name: triagem-pdpj-ugf
description: >
  Triagem diária de processos judiciais contra a Unimed Grande Florianópolis (UGF) para Schweidson
  Advogados. Fluxo: (1) Gmail PDPJ → extrai CNJ, parte, senha, tutela, datas do cabeçalho,
  delimitação precisa INÍCIO/FIM de cada processo no e-mail; (2) eProc TJSC → coleta dados,
  baixa e estuda documentos, análise jurídica completa como advogado sênior com PhD;
  (3) Projuris → cadastro completo com TODAS as partes (autora + ré ou interessada/UGF marcada
  como cliente), 1 tarefa (Solicitação de subsídios + cadastro de prazos → João, 1 dia útil,
  com chave eProc e datas na descrição), upload docs, tripla verificação anti-duplicidade;
  (4) Planilha → resumo, tutela, agravo, docs defesa, parecer auditoria.
  TRIGGERS: triagem, PDPJ, DJE, eProc, processos novos, Unimed, UGF, Projuris, intimações,
  citações TJSC, petição inicial, tutela, contestação, agravo, subsídio, auditoria médica.
---

# Triagem PDPJ — Fluxo Diário UGF

Este skill automatiza o fluxo diário de triagem de novos processos judiciais contra a Unimed Grande
Florianópolis (UGF), desde a leitura dos e-mails PDPJ até a alimentação completa da planilha de
controle com análise jurídica especializada.

## Perfil de Atuação

Toda a análise jurídica é realizada sob a perspectiva de um **advogado sênior com mais de 20 anos
de experiência na defesa de operadoras de planos de saúde, com PhD em Direito Civil e Processual
Civil**. A análise deve ser cirúrgica, completa e estrategicamente orientada para a defesa da UGF.

## Visão Geral do Fluxo

```
Gmail (PDPJ) → eProc (Login Advogado UGF) → Projuris ADV → Planilha de Controle
```

1. **Gmail**: Ler e-mails PDPJ, delimitar INÍCIO/FIM de cada processo, extrair CNJ, parte autora, senha eProc, status da tutela, e datas do cabeçalho (recebimento + abertura de prazo)
2. **eProc**: Acessar no login do advogado da UGF, coletar todos os dados, identificar se UGF é ré ou interessada, baixar e estudar todos os documentos, produzir análise jurídica completa
3. **Projuris**: Cadastrar com TODOS os dados, registrar TODAS as partes (autora + ré ou interessada/UGF como cliente), criar 1 tarefa (Solicitação de subsídios + cadastro de prazos → João, 1 dia útil, com chave e datas na descrição), upload de documentos, TRIPLA VERIFICAÇÃO (dados + duplicidade + completude)
4. **Planilha**: Análise completa: resumo, tutela, viabilidade de agravo, documentos para defesa, parecer da auditoria

## Pré-requisitos

- **Gmail**: Conta `luizfernando@schweidsonadv.com` conectada via MCP Gmail
- **Chrome**: eProc logado com credenciais do advogado da UGF + Projuris logado
- **Planilha**: Google Sheets ou arquivo .xlsx na pasta de trabalho
- **Python**: `openpyxl` e `pymupdf` (fitz) instalados

---

## Etapa 1 — Gmail: Extrair Dados dos E-mails PDPJ

Leia `references/gmail_extraction.md` para instruções detalhadas.

### Resumo:
1. Usar `gmail_search_messages` com query: `from:pdpj subject:DJE` (filtrar por data atual)
2. Ler cada e-mail com `gmail_read_message`
3. **Extrair datas do cabeçalho** do e-mail (data de recebimento no DJE + data de abertura dos prazos)
4. **Delimitar INÍCIO e FIM de cada processo** no corpo do e-mail (ver regras de parsing em `references/gmail_extraction.md`)
5. Identificar processos onde UGF é **ré** ou **interessada** (campo `BENEFICIÁRIO UGF: SIM`)
6. Extrair para cada processo:
   - Número CNJ (formato: NNNNNNN-NN.AAAA.8.24.NNNN)
   - Nome da parte autora (beneficiário)
   - Senha/chave do eProc (12 dígitos)
   - **Status da tutela** (deferida, indeferida, requerida, parcialmente deferida, sem tutela)
   - Qualificação da UGF (ré ou interessada)
7. Validar contagem de processos (número de blocos `PROCESSO:` = número de processos extraídos)
8. Separar por data do DJE

### Estrutura de dados esperada:
```python
processo = {
    "num": 1,
    "nome": "NOME DO AUTOR",
    "cnj": "5007773-62.2026.8.24.0064",
    "key": "443113352826",
    "tutela": "Deferida",              # Extraído já do e-mail PDPJ
    "qualificacao_ugf": "Ré",         # "Ré" ou "Interessada"
    "data_recebimento_dje": "01/04/2026",  # Do cabeçalho do e-mail
    "data_abertura_prazo": "07/04/2026",   # Do cabeçalho do e-mail
    "classe": "",                      # Preenchido na Etapa 2
    "valor": "",                       # Preenchido na Etapa 2
    "juizo": "",                       # Preenchido na Etapa 2
    "assuntos": "",                    # Preenchido na Etapa 2
    "status_processo": ""              # Preenchido na Etapa 2
}
```

---

## Etapa 2 — eProc: Consulta via Login do Advogado + Análise Completa

Leia `references/eproc_workflow.md` para código JavaScript e padrões de navegação.

### Acesso:
- **Usar o eProc já logado com as credenciais do advogado da Unimed Grande Florianópolis**
- O advogado deixará o eProc logado no Chrome; a skill acessa diretamente
- Caso a sessão expire, usar a consulta pública (`eprocwebcon.tjsc.jus.br/consulta1g/`) como fallback

### Dados coletados para cada processo:
- **Assuntos** (classificação processual completa)
- **Juízo de tramitação** (vara/comarca)
- **Partes e representantes** (autor, réu, advogados)
- **Valor da causa**
- **Status do processo** (ativo, suspenso, arquivado, etc.)
- **Status da tutela** (confirmar o que veio do PDPJ)

### Documentos — Baixar e Estudar:
1. **Petição inicial (INIC1)** — OBRIGATÓRIO, é o documento principal
2. **Todos os demais documentos** do evento 1 e subsequentes que forem possíveis baixar
3. Usar workflow de fetch com `Accept: application/pdf` para obter PDFs reais
4. Extrair texto com pymupdf (fitz)

### Análise Jurídica (perspectiva do advogado sênior com PhD):
Após estudar a petição inicial e todos os documentos juntados pela parte autora:

1. **Resumo analítico e completo da causa**: Tipo de ação, fatos narrados, fundamentos jurídicos,
   pedidos (inclusive liminares), valores pretendidos, provas apresentadas
2. **Documentos necessários para defesa (cirúrgico)**: Lista precisa e específica dos documentos
   que a Unimed precisa ter para instruir a contestação — não genéricos, mas baseados nos fatos
   concretos da petição inicial estudada
3. **Parecer da auditoria médica**: Resumo do que o parecer da auditoria médica da UGF precisa
   conter especificamente para rechaçar a tese da parte autora, com base nos documentos e
   argumentos apresentados

---

## Etapa 3 — Projuris: Cadastro Completo + Tarefas + Upload

Leia `references/projuris_workflow.md` para instruções detalhadas.

### Cadastro do Processo:
Preencher **TODOS** os campos com dados extraídos dos e-mails PDPJ e do eProc:
- Número CNJ, classe processual, valor da causa
- Juízo de tramitação (vara/comarca)
- Assuntos processuais
- Status do processo e da tutela
- Data de autuação
- **Nenhum campo pode ficar em branco** — se a informação estiver disponível, deve ser preenchida

### Cadastro de Partes e Interessados — OBRIGATÓRIO PARA CADA PROCESSO:
O cadastro de envolvidos é uma etapa crítica e não pode ser pulada ou feita parcialmente.
Para cada processo, cadastrar obrigatoriamente **TODAS** as partes identificadas:

1. **Parte Autora** (beneficiário/requerente):
   - Nome completo conforme consta no eProc
   - Qualificação: Autor / Requerente
   - Cadastrar como envolvido no Projuris

2. **Unimed Grande Florianópolis — como Ré OU Interessada**:
   - Cadastrar como envolvida no processo, na qualificação correta:
     - Se UGF é **ré**: Qualificação = Réu / Requerido
     - Se UGF é **interessada**: Qualificação = Interessado / Terceiro Interessado
   - **Marcar a caixa "Cliente"** (checkbox) — isso é essencial e obrigatório
     **independentemente de a UGF ser ré ou interessada**. Sem essa marcação, o processo
     fica como "incompleto" no Projuris e não aparece vinculado à carteira da UGF.
   - A marcação de cliente é o que conecta o processo ao cliente UGF no sistema — sem ela,
     o cadastro está incompleto mesmo que todos os outros dados estejam corretos.

3. **Demais partes** (litisconsórcio passivo, outros réus, etc.):
   - Cadastrar todos conforme constam no eProc
   - Somente a UGF recebe a marcação de "Cliente"

### Tarefa a Criar (APENAS UMA):

**Tarefa — Solicitação de subsídios + cadastro de prazos:**
- Tipo: **Solicitação de subsídios + cadastro de prazos**
- Responsável: **João**
- Prazo previsto: **1 dia útil** contado da data do cadastro
- Prazo fatal: **1 dia útil** contado da data do cadastro
- Descrição: Deve conter obrigatoriamente: CNJ, autor, assuntos, status da tutela,
  **chave/senha do eProc**, **data de recebimento no DJE** e **data de abertura do prazo**
  (todas extraídas do e-mail PDPJ). A chave evita retrabalho no cadastro do JMJ, e as
  datas servem como referência para controle de prazos.
  Ver template completo em `references/projuris_workflow.md`.

Não criar nenhuma outra tarefa além desta. A tarefa de contestação não é mais criada
no momento da triagem.

### Upload de Documentos:
- Fazer upload do **documento do evento 1** (petição inicial) — PDF real
- Fazer upload de **todos os demais documentos** que forem possíveis baixar do eProc
- Os PDFs devem ser reais (não HTML wrappers)

### TRIPLA VERIFICAÇÃO OBRIGATÓRIA (3 PASSADAS):
Erros de cadastro geram retrabalho e prejudicam prazos. Por isso, cada processo passa por
3 rodadas de verificação antes de prosseguir ao próximo.

**Passada 1 — Completude dos dados:**
- Todos os campos do processo estão preenchidos? (CNJ, classe, valor, juízo, assuntos, data)
- Os dados conferem com o que consta no e-mail PDPJ e no eProc?
- A parte autora e a UGF (como ré ou interessada, com checkbox "Cliente" marcado) estão cadastradas como envolvidas?

**Passada 2 — Anti-duplicidade:**
- Antes de criar o processo, pesquisar no Projuris pelo número CNJ para garantir que
  o processo ainda NÃO existe no sistema
- Antes de criar a tarefa, verificar se já não existe tarefa de "Solicitação de subsídios + cadastro de prazos"
  cadastrada para este processo
- Se houver duplicidade, NÃO criar novo registro — apenas completar o existente se
  estiver incompleto

**Passada 3 — Conferência final:**
- Tarefa "Solicitação de subsídios + cadastro de prazos" criada com responsável (João), prazo previsto e fatal corretos (1 dia útil)?
- Descrição da tarefa contém chave/senha eProc e datas do cabeçalho do e-mail?
- Documentos (petição inicial e demais) foram anexados corretamente?
- Abrir a visão completa do processo no Projuris e verificar visualmente se tudo está OK
- Se qualquer dado estiver faltando ou incorreto, corrigir antes de prosseguir

---

## Etapa 4 — Planilha: Análise Jurídica Especializada

Leia `references/analise_juridica.md` para templates e padrões de formatação.

### Colunas da planilha:
| Coluna | Conteúdo |
|--------|----------|
| A | # (sequencial) |
| B | Pasta Projuris |
| C | Parte (autor/beneficiário) |
| D | CNJ |
| E | Classe processual |
| F | Juízo de tramitação |
| G | Valor da causa |
| H | Senha eProc |
| I | Observação |
| J | Tutela Liminar (com cor) |
| K | Resumo Analítico do Processo |
| L | Viabilidade de Agravo de Instrumento |
| M | Documentos Necessários para Defesa da UGF |
| N | Foco do Parecer da Auditoria Médica da UGF |

### Cores da coluna Tutela (J):
- **Vermelho** (FF4444): Deferida — URGENTE
- **Laranja** (FFA500): Parcialmente Deferida
- **Amarelo** (FFFF00): Requerida (sem decisão)
- **Verde claro** (90EE90): Indeferida
- **Cinza** (D3D3D3): Sem tutela

### Coluna L — Viabilidade de Agravo de Instrumento:
Quando houver decisão interlocutória (tutela deferida ou parcialmente deferida), analisar:
- Viabilidade jurídica de interposição de agravo de instrumento
- Fundamentos para o recurso (error in judicando, error in procedendo)
- Chances de êxito com base na jurisprudência do TJSC
- Recomendação: "Recomendável", "Viável porém com ressalvas", ou "Não recomendável" — com justificativa

### Colunas M e N:
Já elaborados na Etapa 2 (análise jurídica do eProc) — transportar para a planilha.

---

## Organização de Arquivos

### Pasta PDPJ por processo:
```
01_ATOS_JUDICIAIS/
├── PDPJ_-_{cnj}/
│   ├── INIC1_{cnj}.pdf          # Petição inicial
│   ├── DOC2_{cnj}.pdf           # Documento 2 do evento 1
│   ├── DESP1_{cnj}.pdf          # Despacho
│   └── ... (todos os documentos possíveis)
├── processos_eproc_DJE_{data}.xlsx
└── ...
```

---

## Limitações Conhecidas

1. **Chrome batch downloads**: Chrome bloqueia downloads em lote — baixar um por um
2. **eProc HTML wrappers**: Usar fetch com `Accept: application/pdf` para PDFs reais
3. **Chrome MCP security filter**: Retornar apenas strings simples em JS (sem URLs/base64)
4. **pdf.js bloqueado por CSP**: Usar pymupdf no servidor para extração de texto
5. **Sessão expirada**: Se eProc logado expirar, usar consulta pública como fallback
6. **Processos não encontrados**: Registrar e pular, marcar na planilha
