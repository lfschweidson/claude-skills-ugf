---
name: peticoes-ugf
description: Elaboração de petições para o contencioso civil estratégico da Unimed Grande Florianópolis (UGF) por Schweidson Advogados. Usa obrigatoriamente o modelo-padrão TIMBRE_UGF.docx (timbre, logos, fontes, margens e espaçamento). Aplica-se a TODAS as peças — contestação, réplica, tréplica, agravo de instrumento, apelação, contrarrazões, embargos de declaração, recurso especial, memoriais, especificação de provas, petições intercorrentes e manifestações em geral. Mantém identidade visual Schweidson/UGF, estrutura formal (endereçamento, autos, qualificação das partes, corpo com tópicos numerados em negrito, "Pede deferimento", localidade/data, bloco de assinaturas). TRIGGERS: petição UGF, contestação Unimed, agravo UGF, apelação UGF, recurso UGF, contrarrazões, embargos UGF, memorial, especificação de provas, réplica, tréplica, manifestação UGF, peça Schweidson, timbre UGF, modelo petição Schweidson, elaborar peça, redigir petição, peça processual Unimed Grande Florianópolis.
---

# Petições UGF — Contencioso Civil Estratégico (Schweidson Advogados)

## Quando usar
Sempre que for elaborar qualquer peça processual para a **Unimed Grande Florianópolis (UGF)** — cliente da Schweidson Advogados. Vale para o 1º grau (TJSC 1ª instância), 2º grau (câmaras de Direito Civil) e tribunais superiores (STJ). Cobre: contestação, réplica, tréplica, impugnação, especificação de provas, alegações finais, memoriais, petições intercorrentes, cumprimento de sentença, agravo de instrumento, apelação, contrarrazões, embargos de declaração, agravo interno, recurso especial, contrarrazões a REsp, etc.

## Regra de ouro
**Toda peça final DEVE ser entregue em .docx gerado a partir do modelo `assets/TIMBRE_UGF.docx`.** Nunca criar um .docx do zero via `docx-js` para peças UGF — isso perderia o timbre (logos do cabeçalho e rodapé), as fontes, margens e espaçamento do padrão Schweidson. O fluxo correto é: **copiar o template → desempacotar → substituir o corpo → reempacotar**.

## Padrões gráficos do modelo (para referência e validação)
- Página: A4 (11906 × 16838 DXA)
- Margens: superior 4 cm (2268), inferior 2 cm (1134), esquerda 3 cm (1701), direita 2,5 cm (1418); cabeçalho 403; rodapé 301
- **Fonte padrão do corpo: Garamond 12pt** (sz=24 em meios-pontos). Aplicar explicitamente em cada `<w:rPr>` com `<w:rFonts w:ascii="Garamond" w:hAnsi="Garamond" w:cs="Garamond"/>` porque o `docDefaults` do template é Calibri — não confiar na herança.
- **Espaçamento do corpo do texto: DUPLO** (`<w:spacing w:line="480" w:lineRule="auto"/>`)
- Alinhamento do corpo: **justificado** (`<w:jc w:val="both"/>`)
- **Citações, transcrições de leis, trechos de documentos e precedentes**: fonte **Garamond 11pt** (sz=22), **espaçamento simples** (`line="240" lineRule="auto"`), **recuo à esquerda de 4 cm** (`<w:ind w:left="2268"/>`), SEM recuo de primeira linha, justificado, **SEM itálico** (texto normal, apenas reproduzido entre aspas curvas). Usar este bloco sempre que reproduzir texto alheio (ementa, acórdão, artigo de lei, cláusula contratual, passagem de prontuário).
- **Títulos de tópicos**: numeração em **algarismos romanos MAIÚSCULOS** (`I.`, `II.`, `III.`, `IV.` ...), texto em **CAIXA ALTA e negrito**, **espaçamento simples**, **borda inferior** (linha horizontal sob o título) que vai do início da numeração romana até a margem direita da página. Em XML: `<w:pPr><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="auto"/></w:pBdr><w:spacing w:line="240" w:lineRule="auto" w:before="240" w:after="120"/></w:pPr> <!-- ATENÇÃO ordem: pBdr ANTES de spacing (schema OOXML) -->` combinado com `<w:rPr><w:rFonts w:ascii="Garamond" w:hAnsi="Garamond" w:cs="Garamond"/><w:b/><w:bCs/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr>`. **Subtítulos (`I.1.`, `I.2.`, `II.1.1.` etc.) recebem o MESMO tratamento gráfico dos títulos** — CAIXA ALTA, negrito, espaçamento simples, sem recuo de primeira linha e com borda inferior (linha horizontal) indo do início do item até a margem direita. A única diferença é a numeração (raiz vs composta).
- **Alinhamento geral**: **TODO o texto da peça é justificado** (`<w:jc w:val="both"/>`). Não usar centralização em nenhuma parte — nem no endereçamento, nem nas assinaturas, nem na data.
- **Recuo de primeira linha de 1,5 cm** (`<w:ind w:firstLine="850"/>`, já que 1 cm ≈ 567 DXA): aplicar em **TODOS os parágrafos do corpo, qualificação, pedidos (i)(ii)(iii), citações, assinaturas, data e fecho**. **Exceções** (sem recuo de primeira linha, `w:firstLine="0"` ou omitir): (a) endereçamento inicial, (b) linha "Autos n.: ...", (c) títulos de tópicos (I., II., III.), (d) subtítulos (I.1., I.2., etc.).
- **Endereçamento inicial**: **NÃO** usar negrito. Texto em caixa alta, justificado, espaçamento simples. Padrão fixo: `AO JUÍZO DA [N]ª VARA CÍVEL DA COMARCA DE [LOCALIDADE] — ESTADO DE SANTA CATARINA` (ou `AO JUÍZO DA [N]ª VARA CÍVEL DA COMARCA DA CAPITAL — ESTADO DE SANTA CATARINA` quando Florianópolis). Para 2º grau: `AO EGRÉGIO TRIBUNAL DE JUSTIÇA DO ESTADO DE SANTA CATARINA` (sem negrito).
- Cabeçalho: logo Schweidson Advogados (image1.png) — já incorporado no template, não mexer
- Rodapé: logo/endereço (image2.png) — já incorporado no template, não mexer
- **Negrito no corpo**: apenas em nomes das partes na qualificação, nome da peça (ex.: "**CONTESTAÇÃO**"), nome dos advogados no fecho. Títulos de tópicos também em negrito (regra acima).
- **Itálico**: termos estrangeiros (*expert*, *fumus boni iuris*, *periculum in mora*, *caput*) e dentro de citações/transcrições de precedentes reproduzidas no bloco recuado.

## Estrutura canônica de uma peça UGF

1. **Endereçamento** (justificado, CAIXA ALTA, **SEM negrito**, espaçamento simples):
   `AO JUÍZO DA [N]ª VARA CÍVEL DA COMARCA DE [LOCALIDADE] — ESTADO DE SANTA CATARINA`
   ou, para Florianópolis: `AO JUÍZO DA [N]ª VARA CÍVEL DA COMARCA DA CAPITAL — ESTADO DE SANTA CATARINA`
   ou, para 2º grau: `AO EGRÉGIO TRIBUNAL DE JUSTIÇA DO ESTADO DE SANTA CATARINA`
2. **Autos n.:** `[CNJ]` (após uma linha em branco)
3. **Qualificação / preâmbulo** (parágrafo único, justificado, espaçamento duplo):
   `**UNIMED GRANDE FLORIANÓPOLIS — COOPERATIVA DE TRABALHO MÉDICO**, já qualificada nos autos da [natureza da ação] que lhe move **[NOME DO AUTOR EM NEGRITO E CAIXA ALTA]**, igualmente qualificado, vem, respeitosamente, perante Vossa Excelência, por seu procurador, [propósito da peça: em atendimento ao despacho de evento X / apresentar CONTESTAÇÃO / interpor AGRAVO DE INSTRUMENTO / etc.].`
4. **Corpo**: títulos **e subtítulos** com **CAIXA ALTA + negrito + linha horizontal embaixo** — títulos raiz `**I. DOS FATOS**`, `**II. DO DIREITO**`, `**III. DOS PEDIDOS**`; subtítulos `**I.1. DA REGULARIDADE DA NEGATIVA ADMINISTRATIVA**`, `**I.2. DA INEXISTÊNCIA DE DANO MORAL**`. Numeração romana minúscula entre parênteses `(i)`, `(ii)`, `(iii)` para enumerações internas do corpo. Citações/transcrições em bloco recuado (4 cm, Garamond 11, espaçamento simples). **Todos os parágrafos de corpo, qualificação, enumerações (i)(ii)(iii), citações, data, fecho e assinaturas começam com recuo de 1ª linha de 1,5 cm** — exceto endereçamento, autos, títulos e subtítulos.
5. **Fecho**: `Pede deferimento.` (linha isolada)
6. **Localidade e data** (linha isolada, por extenso): `Florianópolis, [dia] de [mês por extenso] de [ano].`
7. **Bloco de assinaturas** (centralizado, sem negrito no OAB e cargo):
   ```
   LUIZ FERNANDO SCHWEIDSON
   OAB/SC 44.610
   Advogado da Unimed Grande Florianópolis

   GUSTAVO SILVA CABRAL
   OAB/SC 17.500
   Advogado
   ```
   (Quando a peça for de responsabilidade individual de apenas um dos advogados, manter apenas o respectivo bloco. Luiz Fernando assina como titular; Gustavo Silva Cabral como advogado associado.)

## Fluxo técnico obrigatório

Sempre que o usuário pedir uma peça UGF:

1. **Copiar o template** para a pasta de saída:
   ```bash
   cp "$SKILL_DIR/assets/TIMBRE_UGF.docx" /outputs/<nome_da_peca>.docx
   ```
2. **Desempacotar** com a skill `docx`:
   ```bash
   python scripts/office/unpack.py /outputs/<nome_da_peca>.docx /tmp/peca_unpacked/
   ```
3. **Editar `word/document.xml`**: substituir apenas os parágrafos do corpo (manter `<w:sectPr>`, manter relações com `header1.xml`, `footer1.xml` e `media/`). **Aplicar Garamond explicitamente em TODO `<w:rPr>`** — o `docDefaults` do template é Calibri e a herança não basta. Templates de `<w:rPr>` prontos:
   - **Run do corpo** (Garamond 12): `<w:rPr><w:rFonts w:ascii="Garamond" w:hAnsi="Garamond" w:cs="Garamond"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr>`
   - **Run de citação/transcrição** (Garamond 11): `<w:rPr><w:rFonts w:ascii="Garamond" w:hAnsi="Garamond" w:cs="Garamond"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr>`
   - **Negrito**: adicionar `<w:b/><w:bCs/>` ao rPr
   - **Itálico**: adicionar `<w:i/><w:iCs/>` ao rPr
   Templates de `<w:pPr>`:
   - **Endereçamento e Autos** (justificado, sem negrito, simples, SEM recuo de 1ª linha): `<w:pPr><w:spacing w:line="240" w:lineRule="auto"/><w:ind w:firstLine="0"/><w:jc w:val="both"/></w:pPr>`
   - **Corpo do texto** (justificado, DUPLO, recuo de 1ª linha de 1,5 cm): `<w:pPr><w:spacing w:line="480" w:lineRule="auto"/><w:ind w:firstLine="850"/><w:jc w:val="both"/></w:pPr>`
   - **Título E Subtítulo** (caixa alta, negrito, simples, SEM recuo de 1ª linha, borda inferior **limitada a 15 cm** via recuo direito de ~0,5 cm): `<w:pPr><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="auto"/></w:pBdr><w:spacing w:line="240" w:lineRule="auto" w:before="240" w:after="120"/><w:ind w:firstLine="0" w:right="282"/><w:jc w:val="both"/></w:pPr>` <!-- ORDEM: pBdr → spacing → ind → jc (schema OOXML). A borda inferior acompanha a largura do parágrafo; com `w:right="282"` (0,5 cm) a largura da linha fica em ~15 cm. --> + rPr com `<w:b/><w:bCs/>`. Idêntico para `I.` e para `I.1.`, `I.1.1.` — muda só a numeração.
   - **Citação / transcrição** (recuo esquerdo 4 cm, Garamond 11, simples, justificado, sem recuo de 1ª linha extra): `<w:pPr><w:spacing w:line="240" w:lineRule="auto" w:before="120" w:after="120"/><w:ind w:left="2268" w:firstLine="0"/><w:jc w:val="both"/></w:pPr>` + rPr com sz=22
   - **Assinaturas / data / fecho** (justificado, simples, recuo de 1ª linha 1,5 cm): `<w:pPr><w:spacing w:line="240" w:lineRule="auto"/><w:ind w:firstLine="850"/><w:jc w:val="both"/></w:pPr>`
   - Use aspas curvas (`&#x201C;` `&#x201D;`) e apóstrofos curvos (`&#x2019;`); travessão `—` (`&#x2014;`) no endereçamento.
4. **Reempacotar e validar**:
   ```bash
   python scripts/office/pack.py /tmp/peca_unpacked/ /outputs/<nome_da_peca>.docx --original "$SKILL_DIR/assets/TIMBRE_UGF.docx"
   ```
5. **Verificação visual** (alto valor agregado): converter em PDF e inspecionar a primeira e a última página para confirmar timbre, margens e assinaturas:
   ```bash
   python scripts/office/soffice.py --headless --convert-to pdf /outputs/<nome_da_peca>.docx
   pdftoppm -jpeg -r 120 /outputs/<nome_da_peca>.pdf /tmp/preview
   ```
   Ler `/tmp/preview-1.jpg` e a última página. Se timbre ausente ou formatação quebrada, desempacotar novamente e corrigir.

## Diretrizes redacionais (identidade Schweidson/UGF)
- **Tom**: técnico-formal, assertivo, sem floreios; linguagem de defesa de operadora de saúde suplementar.
- **Tratamento**: "Vossa Excelência" (juiz), "Colendo Tribunal" / "Egrégia Câmara" (2º grau), "Colenda Turma" (STJ). UGF sempre "a Ré" (ou "a Agravante"/"a Apelante" conforme o recurso); beneficiário sempre "o Autor" / "a parte Autora".
- **Invocações recorrentes**: rol da ANS, DUT, RN 465/2021 e sucessoras, Lei 9.656/98, CDC (mitigado pela ADI 7.265/STF), boa-fé objetiva, mutualismo, equilíbrio econômico-financeiro do contrato. **Sempre** cruzar com a base `references/` para identificar o precedente vinculante/persuasivo aderente ao tema.
- **Citações jurisprudenciais**: preferir TJSC (câmaras de Direito Civil), STJ (2ª Seção/3ª e 4ª Turmas), STF quando pertinente à ADI 7.265. Formatar em parágrafo separado, recuado, itálico, tamanho 10 (sz=20), espaçamento simples.
- **Numeração de tópicos**: hierarquia em ROMANOS MAIÚSCULOS no 1º nível (`I.`, `II.`, `III.`) com linha horizontal embaixo; subtópicos como `I.1.`, `I.1.1.` (árabes, sem borda), iniciais maiúsculas apenas. Todos os níveis em negrito.

## Checklist antes de entregar
- [ ] Timbre (logo no cabeçalho) aparece na página 1 e subsequentes — conferir via PDF preview
- [ ] Rodapé com logo/endereço presente em todas as páginas
- [ ] Fonte Garamond 12pt no corpo, espaçamento DUPLO, corpo justificado
- [ ] Endereçamento centralizado em caixa alta, SEM negrito, espaçamento simples
- [ ] Títulos de tópicos com romano maiúsculo + negrito + CAIXA ALTA + linha horizontal embaixo
- [ ] Citações/transcrições: Garamond 11, espaçamento simples, recuo esquerdo de 4 cm
- [ ] Endereçamento, autos, qualificação, corpo, "Pede deferimento", localidade/data, assinaturas — todos presentes e na ordem
- [ ] Bloco de assinaturas correto (Luiz Fernando OAB/SC 44.610 + Gustavo Silva Cabral OAB/SC 17.500 quando aplicável)
- [ ] Nenhuma referência residual ao caso-modelo (DANTE PORTELA, autos 5047517-27.2025.8.24.0023, evento 33) — substituir integralmente pelos dados do caso real
- [ ] Validação `validate.py` passou sem erro
- [ ] PDF preview conferido visualmente
- [ ] `references/` consultada — precedentes vinculantes e frases-chave do tema foram efetivamente citados no corpo da peça

## Base de precedentes (obrigatório consultar)

A pasta `references/` é a **base de munição argumentativa** da skill. Contém compilados de julgados do STJ e TJSC, comentados sob a perspectiva da operadora Unimed GF, com frases-chave prontas para citação, matriz ADI 7.265 de requisitos cumulativos, hierarquização executiva de precedentes, riscos e distinguishing. **Claude deve consultar essa base em TODA peça UGF** — não pode argumentar de memória quando existe material curado disponível.

**Protocolo de uso:**

1. Antes de começar a redigir, ler `references/INDEX.md` para mapear os arquivos disponíveis e escolher os mais pertinentes ao caso.
2. Sempre abrir pelo menos:
   - **O arquivo mais recente** (`Analise_Jurisprudencial_MultiTemas_10042026.docx` é o mais recente e o mais abrangente — inclui Tema 1316/STJ vinculante, 4ª Turma mar/2026, TJSC abr/2026, cobertura dos 14 temas prioritários).
   - **O arquivo cujo tema coincide especificamente com o da causa** (ex.: home care, cirurgia robótica, OPME, off-label, reembolso, terapia ABA, tutela art. 300 CPC, rol ANS/taxatividade, DUT).
3. Em cada arquivo, priorizar a leitura das seções:
   - §3 Matriz Regulatória Obrigatória (10 pontos de controle — verificar conformidade antes de argumentar)
   - §7 Bloco ADI 7.265 — matriz de requisitos cumulativos (rol, prescrição, negativa ANS, ausência de alternativa, evidência científica, aprovação Anvisa)
   - §8 Hierarquização executiva dos precedentes (vinculante → persuasivo → adverso distinguível)
   - §11 Frases-chave extraídas (trechos curtos prontos para citar no corpo)
   - §10 Riscos e distinguishing (para antecipar contra-argumentos)
   - §13 Minuta-base de memorial (fonte para estruturar o raciocínio recursal)
4. **Citar os precedentes** no corpo da peça usando o bloco de citação da skill (Garamond 11, recuo 4 cm, simples, justificado, sem itálico, entre aspas curvas). Sempre indicar: tribunal, órgão fracionário, número do processo/REsp/AREsp, relator, data de julgamento.
5. **Hierarquia argumentativa** (ordem de apresentação no corpo da peça):
   (i) Precedente vinculante (ADI 7.265/STF; Tema 1.316/STJ; outros temas repetitivos aplicáveis)
   (ii) Precedente persuasivo nuclear do STJ (especialmente 3ª e 4ª Turmas, 2ª Seção)
   (iii) Precedentes do TJSC das câmaras de Direito Civil (preferir 1ª, 3ª, 4ª, 6ª e 8ª CDCiv)
   (iv) Distinguishing preventivo de precedentes adversos (Tema 1.295/STJ quando aplicável, AREsp 2445706/SE, REsp 2155675 etc. — conforme mapeados nos arquivos)
6. **NUNCA inventar precedentes**. Se a base de referências não cobrir a matéria, registrar a lacuna explicitamente no rascunho e pedir ao usuário autorização para pesquisa adicional (ou acionar a skill `pesquisa-jurisprudencial-ugf` para atualização).
7. Quando houver **frase-chave** já extraída (§11), reutilizá-la literalmente — mantém a consistência do escritório e economiza tempo.

**Temas-âncora cobertos pela base** (conferir no arquivo específico antes de argumentar): rol da ANS / taxatividade mitigada / ADI 7.265, DUT (Diretrizes de Utilização), OPME e materiais, cirurgia robótica, medicamentos off-label / fora do rol, home care / internação domiciliar, terapias seriadas (ABA, fonoaudiologia, TO), reembolso / livre escolha, ausência de abusividade / exercício regular de direito, improcedência / reforma, tutela provisória (art. 300 CPC), alternativa terapêutica já incorporada, evidência científica de alto nível, aprovação regulatória Anvisa.

**Atualização da base**: o usuário (Luiz Fernando) alimenta a pasta `references/` diariamente com novos compilados produzidos pela skill `pesquisa-jurisprudencial-ugf`. Sempre preferir o arquivo de data mais recente para garantir aderência à jurisprudência atualizada.

## Integração com as demais skills UGF
- **triagem-pdpj-ugf** → fornece CNJ, partes, tutela, documentos; esta skill consome esses dados para gerar a peça.
- **pesquisa-jurisprudencial-ugf** → fornece precedentes que devem ser citados no corpo.
- **pautas-memoriais-ugf** → para memoriais, esta skill entrega apenas o .docx com timbre; a skill de memoriais cuida da estrutura Visual Law e da versão gabinete.
- **performance-exito-ugf** → não interage diretamente; apenas consome o resultado processual das peças.

## Observações finais
- O template `assets/TIMBRE_UGF.docx` foi extraído da peça-modelo "TIMBRE FINAL LF.docx" aprovada pelo escritório. Se o modelo for atualizado (novo endereço, novo logo, mudança de sócios), **substituir o arquivo em `assets/`** — não editar a SKILL.md.
- Em caso de dúvida sobre qualificação da parte Ré, usar a razão social completa: `UNIMED GRANDE FLORIANÓPOLIS — COOPERATIVA DE TRABALHO MÉDICO`, CNPJ 83.350.529/0001-16, com sede na [endereço constante do template/rodapé].
