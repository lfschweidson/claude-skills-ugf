# Projuris ADV — Cadastro Completo, Tarefas e Upload de Documentos

## Visão Geral

O Projuris ADV (`app.projurisadv.com.br`) é o sistema de gestão de processos do escritório
Schweidson Advogados. Cada processo identificado nos e-mails PDPJ deve ser cadastrado com
**TODOS os dados** extraídos do Gmail e do eProc, sem deixar nenhum campo em branco.

## Acesso

- URL: `https://app.projurisadv.com.br`
- Sessão ativa no Chrome (já logado)
- Usar Chrome MCP para navegar e preencher formulários

## Fluxo de Cadastro — TODOS os Dados

### 1. Verificar duplicatas
- Buscar pelo CNJ no Projuris antes de cadastrar
- Se já existir, apenas atualizar dados faltantes

### 2. Criar novo processo — Campos OBRIGATÓRIOS
Preencher absolutamente TODOS os campos disponíveis:

| Campo | Fonte | Exemplo |
|-------|-------|---------|
| Número CNJ | Gmail/PDPJ | 5007773-62.2026.8.24.0064 |
| Classe Processual | eProc | Procedimento Comum Cível |
| Valor da Causa | eProc | R$ 30.000,00 |
| Juízo de Tramitação | eProc | 1ª Vara Cível de Palhoça |
| Comarca | CNJ (código) | Palhoça (0064) |
| Parte Autora | Gmail/eProc | BRUNA APARECIDA TEIXEIRA OLIVATO |
| Parte Ré / Interessada | Gmail/eProc | Unimed Grande Florianópolis |
| Advogados da parte autora | eProc | Nome(s) extraído(s) |
| Data de autuação | eProc | Data extraída |
| Assuntos processuais | eProc | Planos de Saúde; Tratamento Médico-Hospitalar |
| Status da tutela | Gmail/eProc | Deferida / Indeferida / etc. |
| Status do processo | eProc | Ativo |
| Senha eProc | Gmail/PDPJ | 443113352826 |
| Observações | Análise | Notas relevantes |

**REGRA**: Nenhum dado disponível pode ser omitido. Se a informação foi extraída do Gmail ou eProc,
ela DEVE ser preenchida no Projuris.

### 3. Mapeamento de Comarcas
| Código CNJ | Comarca |
|-----------|---------|
| 0009 | Biguaçu |
| 0023 | Florianópolis (Capital) |
| 0033 | Criciúma |
| 0039 | Itajaí |
| 0045 | São José |
| 0064 | Palhoça |
| 0090 | São Bento do Sul |
| 0091 | Tubarão |
| 0167 | Navegantes |

---

## Criação de Tarefas

Após o cadastro do processo, criar **APENAS UMA tarefa**:

### Tarefa — Solicitação de subsídios + cadastro de prazos

| Campo | Valor |
|-------|-------|
| **Tipo** | Solicitação de subsídios + cadastro de prazos |
| **Responsável** | **João** |
| **Prazo previsto** | **1 dia útil** contado da data do cadastro |
| **Prazo fatal** | **1 dia útil** contado da data do cadastro |
| **Prioridade** | Alta (se tutela deferida), Normal (demais) |

### Descrição da tarefa — conteúdo obrigatório:

A descrição da tarefa deve conter **todas** as informações abaixo, para evitar retrabalho
na hora de cadastrar o processo no JMJ:

```
Solicitação de subsídios + cadastro de prazos

Processo CNJ: [número CNJ]
Autor: [nome da parte autora]
Assunto: [assuntos processuais]
Tutela: [status da tutela]

Chave/Senha eProc: [senha de 12 dígitos extraída do e-mail PDPJ]
Data de recebimento no DJE: [data do cabeçalho do e-mail, ex.: 01/04/2026]
Data de abertura do prazo: [data de abertura, ex.: 07/04/2026]

Solicitar subsídios à Unimed Grande Florianópolis para instrução da defesa.
```

A inclusão da chave/senha na descrição é importante porque esses processos são cadastrados
posteriormente no JMJ, e sem a senha seria necessário buscá-la manualmente — gerando retrabalho.
As datas do cabeçalho do e-mail servem como referência para controle de prazos.

Não criar nenhuma outra tarefa além desta. A tarefa de contestação não é mais criada
no momento da triagem.

### Cálculo de dias úteis:
- Excluir sábados e domingos
- Considerar feriados nacionais e estaduais de SC
- O dia do cadastro NÃO conta (começa a contar no dia seguinte)

---

## Upload de Documentos

### Documentos a fazer upload:
1. **Documento do evento 1** (petição inicial / INIC1) — OBRIGATÓRIO
2. **Todos os demais documentos** baixados do eProc (despachos, decisões, petições, etc.)
3. Os PDFs devem ser **reais** (verificar header `%PDF-`, não HTML wrappers)

### Onde anexar:
- Diretamente no processo (pasta de documentos)
- E/ou na tarefa "Solicitação de subsídios + cadastro de prazos"

### Usando Chrome MCP para upload:
```
file_upload → selecionar PDF do diretório PDPJ_-_{cnj}/
```

### Nomenclatura dos arquivos:
```
INIC1_{cnj}.pdf          # Petição inicial
DESP1_{cnj}.pdf          # Despacho
DEC1_{cnj}.pdf           # Decisão
PET1_{cnj}.pdf           # Petição
...
```

---

## VERIFICAÇÃO OBRIGATÓRIA (Checklist)

**Após CADA cadastro de processo**, percorrer esta checklist completa:

### Dados do Processo:
- [ ] Número CNJ preenchido corretamente
- [ ] Classe processual informada
- [ ] Valor da causa preenchido
- [ ] Juízo de tramitação (vara/comarca) preenchido
- [ ] Parte autora cadastrada com nome completo
- [ ] UGF vinculada (como ré ou interessada) com checkbox "Cliente" marcado
- [ ] Advogados cadastrados
- [ ] Data de autuação preenchida
- [ ] Assuntos processuais informados
- [ ] Status da tutela registrado
- [ ] Senha eProc registrada
- [ ] Observações preenchidas (se aplicável)

### Tarefas:
- [ ] Tarefa "Solicitação de subsídios + cadastro de prazos" criada
  - [ ] Responsável: João
  - [ ] Prazo previsto e fatal: 1 dia útil da data do cadastro
  - [ ] Descrição contém: CNJ, autor, assuntos, tutela, chave/senha, datas do cabeçalho

### Documentos:
- [ ] Petição inicial (INIC1) anexada — PDF real
- [ ] Demais documentos do eProc anexados
- [ ] Todos os arquivos são PDFs reais (não HTML wrappers)

### Se algum item falhar:
- **Não prosseguir** para o próximo processo
- Voltar e corrigir/completar o dado faltante
- Só avançar quando TODOS os itens estiverem marcados

---

## Problemas Conhecidos

1. **HTML wrappers**: Usar workflow de fetch com Accept header antes do upload
2. **Timeout do Projuris**: Verificar sessão antes de cada operação
3. **Campos obrigatórios variáveis**: Observar mensagens de erro e preencher
4. **Duplicatas**: Buscar pelo CNJ antes de cadastrar
5. **Upload rejeitado**: Verificar se o arquivo é PDF real e tamanho adequado
