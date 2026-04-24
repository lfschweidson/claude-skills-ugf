# Guia de Verificação no eProc via Chrome MCP — Aprendizados P1-P3

## 1. Acesso ao eProc

O eProc (Sistema Eletrônico de Processamento de Autos) é o repositório oficial de todos os processos da Justiça estadual de Santa Catarina.

**URL de acesso:** https://eproc.tjsc.jus.br/

**Via Chrome MCP:**
1. Usar mcp__Claude_in_Chrome__navigate para ir para a URL
2. Usar mcp__Claude_in_Chrome__read_page para consultar estrutura
3. Usar mcp__Claude_in_Chrome__find para localizar elementos
4. Usar mcp__Claude_in_Chrome__computer para clicar e navegar

---

## 2. Busca de Processos

### 2.1 Campo de Entrada
Buscar por **número CNJ do processo** (formato: NNNNNNN-DD.AAAA.J.TT.OOOO).

**Passos:**
1. Acessar eProc
2. Localizar campo de busca "Número do Processo"
3. Inserir número completo
4. Clicar em "Pesquisar"

### 2.2 Interpretação de Resultados
O sistema retorna:
- Número do processo
- Partes (autor, réu, etc.)
- Data de distribuição
- Status atual
- Link para visualização completa

---

## 3. Consulta de Andamentos e Decisões

Após localizar o processo, navegar para as seções:

### 3.1 Aba "Andamentos"
Mostra cronologia completa de movimentações:
- Data
- Tipo (sentença, despacho, recurso interposto, acórdão, etc.)
- Resumo do andamento

**Importante:** Procurar especificamente por:
- Datas de sentença
- Datas de interposição de recurso
- Resultado de recurso (provido, não provido, etc.)
- Movimentação de trânsito em julgado

### 3.2 Aba "Decisões"
Mostra as decisões proferidas (sentenças, acórdãos) com acesso ao inteiro teor.

**Para análise de êxito, buscar:**
- Improcedência expressa
- Procedência parcial (verificar se há condenação em danos morais)
- Rejeição de danos morais
- Dispositivo final

### 3.3 Aba "Recursos"
Mostra todos os recursos vinculados ao processo principal:
- Apelações
- Agravos de instrumento
- Recursos especiais (STJ)
- Recursos extraordinários (STF)

---

## 4. Extração de Dados Relevantes para Classificação

Ao navegar no eProc, coletar especificamente:

| Campo | Tipo de dado | Onde encontrar | Exemplo |
|-------|-------------|---------------|---------|
| Processo principal | Número CNJ | Topo da página | 0000123-45.2024.8.24.0001 |
| Data sentença | Data | Aba Andamentos, tipo "Sentença" | 15/03/2024 |
| Resultado 1º grau | Improcedência/Procedência/Parcial | Aba Decisões, dispositivo | "Improcede a ação" |
| Condenação DM | Sim/Não/Valor | Aba Decisões, capítulo de DM | "Rejeita-se o pedido de DM" |
| Recurso interposto | Tipo | Aba Recursos | "Apelação" |
| Data recurso | Data | Aba Andamentos, tipo "Recurso Interposto" | 20/04/2024 |
| Resultado recurso | Provido/Não Provido | Aba Andamentos, movimentação "Acórdão" | "Negado Provimento" |
| Trânsito | Data | Aba Andamentos, tipo "Trânsito em Julgado" | 10/05/2024 |

---

## 5. Aprendizados das Verificações P1-P3

### 5.1 Taxa de Reforma

Nos 3 primeiros ciclos de verificação (P1, P2, P3), foram analisados aproximadamente 150 processos. Taxa de reforma entre planilhas e eProc: **19%**.

Isso significa que 1 em cada 5 classificações nas planilhas divergiu da realidade técnica no eProc. Exemplo de divergências comuns:

- Planilha dizia "improcedência" mas eProc mostra "procedência parcial"
- Planilha dizia "recurso não provido" mas eProc mostra "recurso não julgado" (aguardando)
- Planilha não registrava danos morais, mas eProc mostra condenação clara

### 5.2 Erros de Classificação Frequentes

**a) Confusão entre status processual e resultado substantivo**
- Erro comum: marcar "transitado" quando o processo apenas saiu do tribunal de origem para STJ/STF
- Correto: "transitado" = nenhum recurso pendente em nenhuma instância

**b) Presumir resultado de danos morais sem confirmação**
- Erro: Ler sentença que condena em obrigação de fazer e presumir que DM foi rejeitado (sem verificar capítulo próprio)
- Correto: Ler expressamente o capítulo de DM e registrar se foi acolhido, rejeitado ou parcialmente acolhido

**c) Confundir "não provido" com "não conhecido"**
- "Não provido" = tribunal julgou e negou o recurso (resultado final)
- "Não conhecido" = tribunal não admitiu o recurso por questão processual (ex: intempestividade), mas efeito é similar (mantém sentença)
- Ambos são favoráveis à UNIMED, mas com nuances

**d) Não distinguir "provimento integral" de "provimento parcial"**
- Provimento integral = tribunal reforma integralmente a sentença (inverte resultado)
- Provimento parcial = tribunal reforma apenas parte (ex: afasta condenação em DM, mantém condenação em cobertura)
- Ambos devem ser registrados, mas com clareza da extensão

### 5.3 Categorias de Status Processual Identificadas

Na prática, os processos se distribuem em estas categorias observadas no eProc:

| Status | Definição | O que fazer |
|--------|-----------|-----------|
| Em 1º Grau | Processo ainda pendente de sentença em primeiro grau | Não classificar como êxito ainda; anotar "pendente" |
| Sentença Proferida, Aguardando Recurso | Há sentença mas prazo para recurso não venceu ou recurso em análise inicial | Capturar resultado da sentença, mas marcar "sem trânsito"; anotar "recurso em andamento" |
| Recurso Interposto e Aguardando Julgamento | Recurso já foi interposto e está em pauta | Registrar tipo e data do recurso; marcar "aguardando julgamento" |
| Recurso Julgado | Tribunal já julgou o recurso | Registrar resultado (provido/não provido); verificar se há novo recurso pendente |
| Trânsito em Julgado | Não há mais recursos pendentes em instância alguma | Anotar data de trânsito; confirmar resultado final |

---

## 6. Regras de Extração para Campos Específicos

### 6.1 Campo: "Resultado Favorável para Performance"
Marcar "SIM" quando houver QUALQUER uma das 5 categorias, independentemente de trânsito:
- Sentença de improcedência total (mesmo pendente de recurso)
- Sentença de procedência parcial que rejeita DM (mesmo pendente de recurso)
- Acordo homologado (considerar como êxito imediato)
- Recurso da UNIMED provido (mesmo não transitado, se resultado favorável)
- Recurso da parte autora desprovido (mesmo não transitado)

### 6.2 Campo: "Resultado Elegível para Honorários"
Marcar "SIM" SOMENTE quando houver:
- Resultado favorável (uma das 5 categorias) + Trânsito em julgado

### 6.3 Campo: "Procedência Parcial sem Danos Morais"
Requer leitura cuidadosa do capítulo de DM na decisão. Procurar por:
- Acolhimento parcial dos pedidos (ex: cobertura, internação)
- E expressamente: "rejeita-se o pedido de indenização por danos morais"

Não é procedência parcial sem DM se:
- Há condenação em DM
- A sentença não aborda DM (neste caso, anotar como "incerto" e marcar pendente validação)

### 6.4 Campo: "Provido para Afastar Danos Morais"
Ao analisar provimento de recurso da UNIMED, verificar se o provimento abrangeu especificamente:
- Afastamento da condenação em DM (mesmo que mantenha condenação em cobertura)
- Reformulação do valor de DM para menor (redução significativa)

Registrar: "Provido para afastar DM" (SIM) + resumo do que o acórdão mudou.

### 6.5 Campo: "Mantém Rejeição de Danos Morais"
Ao analisar desprovimento de recurso da parte autora, verificar se:
- A sentença havia rejeitado DM
- O recurso da parte autora pedia a reforma desse ponto
- O tribunal negou o recurso (não provido), mantendo a rejeição de DM

Registrar: "Mantém Rejeição de DM" (SIM) + clareza de que não houve condenação em DM.

---

## 7. JSON Schema para Registro Estruturado

Ao extrair dados do eProc, usar este schema para registrar:

```json
{
  "processo_principal": "NNNNNNN-DD.AAAA.J.TT.OOOO",
  "autor": "Nome Completo",
  "comarca": "Nome da Comarca",
  "data_distribuicao": "YYYY-MM-DD",
  
  "primeira_instancia": {
    "status": "Sentença Proferida | Aguardando Sentença | Em Andamento",
    "data_sentenca": "YYYY-MM-DD",
    "resultado": "Improcedência | Procedência Parcial | Procedência Total",
    "procedencia_parcial_sem_dm": true|false,
    "resumo_danos_morais": "Texto descritivo",
    "condenacao_dm": true|false,
    "valor_dm": "Valor ou vazio"
  },
  
  "recurso_unimed": {
    "interposto": true|false,
    "tipo": "Apelação | Agravo | Especial | Extraordinário",
    "data_interposicao": "YYYY-MM-DD",
    "status": "Julgado | Aguardando | Não Admitido",
    "resultado": "Provido | Não Provido | Não Conhecido",
    "provido_para_afastar_dm": true|false,
    "data_julgamento": "YYYY-MM-DD"
  },
  
  "recurso_autor": {
    "interposto": true|false,
    "tipo": "Apelação | Agravo | Especial | Extraordinário",
    "data_interposicao": "YYYY-MM-DD",
    "status": "Julgado | Aguardando | Não Admitido",
    "resultado": "Provido | Não Provido | Não Conhecido",
    "mantem_rejeicao_dm": true|false,
    "data_julgamento": "YYYY-MM-DD"
  },
  
  "recurso_stj_stf": {
    "interposto": true|false,
    "tipo": "Especial | Extraordinário",
    "data_interposicao": "YYYY-MM-DD",
    "status": "Julgado | Aguardando | Não Admitido"
  },
  
  "transito_em_julgado": {
    "transitado": true|false,
    "data_transito": "YYYY-MM-DD"
  },
  
  "classificacao": {
    "resultado_performance": true|false,
    "categoria": "Improcedência Total | Proc. Parcial sem DM | Acordo | Recurso UNIMED Provido | Recurso Autor Desprovido",
    "resultado_honorarios": true|false
  },
  
  "rastreabilidade": {
    "data_conferencia": "YYYY-MM-DD",
    "fonte": "eProc",
    "divergencia_planilha": true|false,
    "descricao_divergencia": "Texto"
  }
}
```

---

## 8. Recomendações Práticas

### 8.1 Frequência de Verificação
- Processos sentenciados e em 1º grau com prazo para recurso vigente: verificar semanalmente
- Processos com recurso pendente de julgamento: verificar quinzenalmente
- Processos transitados: verificar mensalmente (para confirmar dados)

### 8.2 Sinais de Alerta no eProc
- Movimentação recente (menos de 15 dias) = grande probabilidade de mudança
- Recurso aguardando há mais de 6 meses = possível ganho de prioridade ou risco de prescrição
- Trânsito declarado = resultado final consolidado (libera apuração de honorários)

### 8.3 Dúvidas Frequentes
**P: Se há sentença de proc. parcial, como saber se houve condenação em DM?**
R: Ler o capítulo próprio de DM no inteiro teor. Procurar por "danos morais" ou "dano extrapatrimonial". Se não houver capítulo específico, marcar "não abordado" e pendente validação.

**P: Recurso "não conhecido" conta como êxito?**
R: Sim, para fins de performance (a sentença original se mantém). Mas registrar claramente que não foi "provido" (julgamento de mérito), e sim "não conhecido" (questão processual).

**P: Como diferenciar "não provido" de "improvido"?**
R: Semanticamente são sinônimos no contexto do eProc. Ambos significam que o tribunal negou o recurso.

**P: Pode haver múltiplas decisões (acórdão + sentença) no mesmo processo?**
R: Sim. O processo pode ter sentença em 1º grau + acórdão em tribunal de origem + decisão em STJ/STF. Registrar todas separadamente.

---

## 9. Limitações e Pendências Conhecidas

1. **Disponibilidade do eProc:** Ocasionalmente o sistema fica indisponível para manutenção (notificado previamente). Neste caso, usar última consulta registrada.

2. **Processos antigos:** Processos distribuídos antes de 2009 podem não estar digitalizados no eProc. Para estes, confiar na informação da planilha e marcar como "não verificável no eProc".

3. **Recurso STJ/STF:** eProc TJSC pode não ter acesso integral a decisões do STJ/STF. Usar como complemento, não como única fonte.

4. **Inteiro teor:** Nem sempre o inteiro teor da decisão está acessível imediatamente. Se bloqueado por sigilo, anotar "acesso restrito por sigilo" e usar resumo disponível.

---

## 10. Próximos Passos após Verificação

Após verificar no eProc, atualizar imediatamente os campos relevantes na base saneada:
- Resultado Confirmado eProc
- Divergência S/N
- Descrição Divergência (se houver)
- Data Última Conferência
- Status de Validação: "Pendente de Validação"

Não marcar como "Validado" até que o escritório revise expressamente.
