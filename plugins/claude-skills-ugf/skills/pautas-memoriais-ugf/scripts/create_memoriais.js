const { Document, Packer, Paragraph, TextRun, ImageRun, Header, Footer, AlignmentType, TabStopType, TabStopPosition, PageBreak, BorderStyle, Table, TableRow, TableCell, WidthType, ShadingType, UnderlineType } = require('docx');
const fs = require('fs');
const path = require('path');

const topBar = fs.readFileSync('/sessions/optimistic-practical-pascal/timbre_unpacked/word/media/image1.png');
const footerLine = fs.readFileSync('/sessions/optimistic-practical-pascal/timbre_unpacked/word/media/image2.png');

const outputDir = '/sessions/optimistic-practical-pascal/mnt/outputs/Memoriais';
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const FONT = "Garamond";
const FONT_SIZE = 24;

function makeHeader() {
    return new Header({
        children: [
            new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { line: 240 },
                children: [new ImageRun({ type: "png", data: topBar, transformation: { width: 595, height: 15 }, altText: { title: "TopBar", description: "Top bar", name: "topbar" } })]
            }),
            new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 200, line: 240 },
                children: [new TextRun({ text: "SCHWEIDSON", font: FONT, size: 36, color: "4A4A4A", characterSpacing: 160 })]
            }),
            new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 20, line: 240 },
                children: [new TextRun({ text: "ADVOGADOS   ASSOCIADOS", font: FONT, size: 14, color: "B8A48E", characterSpacing: 120 })]
            }),
            new Paragraph({ spacing: { line: 240 } })
        ]
    });
}

function makeFooter() {
    return new Footer({
        children: [
            new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 60, line: 240 },
                children: [new ImageRun({ type: "png", data: footerLine, transformation: { width: 360, height: 1 }, altText: { title: "Line", description: "Footer line", name: "line" } })]
            }),
            new Paragraph({
                tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
                spacing: { line: 200 },
                children: [
                    new TextRun({ text: "\u2706 ", font: FONT, size: 13, color: "C4A67A" }),
                    new TextRun({ text: "+55 (48) 9 9985-4466", font: FONT, size: 13, color: "8A8070" }),
                    new TextRun({ text: "\t", size: 13 }),
                    new TextRun({ text: "\u2709 ", font: FONT, size: 13, color: "C4A67A" }),
                    new TextRun({ text: "contato@schweidsonadv.com", font: FONT, size: 13, color: "8A8070" })
                ]
            }),
            new Paragraph({
                tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
                spacing: { before: 20, line: 200 },
                children: [
                    new TextRun({ text: "\u25CF ", font: FONT, size: 11, color: "C4A67A" }),
                    new TextRun({ text: "Av. Prof. Othon Gama D\u2019E\u00E7a, 677, Ed The Office, sala 603, Florian\u00F3polis/SC", font: FONT, size: 12, color: "8A8070" }),
                    new TextRun({ text: "\t", size: 12 }),
                    new TextRun({ text: "\u25CF ", font: FONT, size: 11, color: "C4A67A" }),
                    new TextRun({ text: "SBS Quadra 1 Bloco K Lote 29, 1\u00BA andar, Bras\u00EDlia/DF", font: FONT, size: 12, color: "8A8070" })
                ]
            })
        ]
    });
}

function p(text, opts = {}) {
    const runs = [];
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    parts.forEach(part => {
        if (part.startsWith('**') && part.endsWith('**')) {
            runs.push(new TextRun({ text: part.slice(2, -2), font: FONT, size: opts.size || FONT_SIZE, bold: true }));
        } else {
            runs.push(new TextRun({ text: part, font: FONT, size: opts.size || FONT_SIZE, bold: opts.bold, italics: opts.italic }));
        }
    });
    return new Paragraph({
        alignment: opts.center ? AlignmentType.CENTER : AlignmentType.JUSTIFIED,
        indent: opts.noIndent ? {} : { firstLine: 851 },
        spacing: { after: opts.after || 120, before: opts.before || 0, line: opts.line || 360 },
        children: runs
    });
}

function pEmpty() {
    return new Paragraph({ spacing: { after: 120 } });
}

function h1(text) {
    return new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 120, after: 240, line: 360 },
        children: [new TextRun({ text: text, font: FONT, size: FONT_SIZE, bold: true })]
    });
}

function h2(text) {
    return new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: { before: 240, after: 120, line: 360 },
        border: { bottom: { color: "000000", space: 1, style: BorderStyle.SINGLE, size: 8 } },
        children: [new TextRun({ text: text, font: FONT, size: FONT_SIZE, bold: true })]
    });
}

function h3(text) {
    return new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: { before: 180, after: 100, line: 360 },
        children: [new TextRun({ text: text, font: FONT, size: FONT_SIZE, bold: true })]
    });
}

function visualLawBox(question, answer, bgColor, borderColor) {
    return new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [9026],
        rows: [new TableRow({
            children: [new TableCell({
                borders: {
                    left: { style: BorderStyle.SINGLE, size: 24, color: borderColor },
                    top: { style: BorderStyle.NONE },
                    bottom: { style: BorderStyle.NONE },
                    right: { style: BorderStyle.NONE }
                },
                shading: { fill: bgColor, type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 200, right: 200 },
                width: { size: 9026, type: WidthType.DXA },
                children: [
                    new Paragraph({
                        alignment: AlignmentType.JUSTIFIED,
                        spacing: { after: 120, line: 360 },
                        children: [new TextRun({ text: question, font: FONT, size: FONT_SIZE, bold: true })]
                    }),
                    new Paragraph({
                        alignment: AlignmentType.JUSTIFIED,
                        indent: { firstLine: 851 },
                        spacing: { after: 120, line: 360 },
                        children: [new TextRun({ text: answer, font: FONT, size: FONT_SIZE })]
                    })
                ]
            })]
        })]
    });
}

function createItemTable(items) {
    const rows = items.map(item => {
        const labelBg = {
            "Questão central": "CCE5FF",
            "Tese central": "E5F5E5",
            "Erro da decisão": "FFE5E5",
            "Premissa correta": "FFFFF0",
            "Solução jurídica": "F5E5FF",
            "Pedido": "FFF8E1"
        }[item.label] || "F5F5F5";

        return new TableRow({
            children: [
                new TableCell({
                    shading: { fill: labelBg, type: ShadingType.CLEAR },
                    width: { size: 2200, type: WidthType.DXA },
                    margins: { top: 80, bottom: 80, left: 120, right: 120 },
                    children: [
                        new Paragraph({
                            alignment: AlignmentType.CENTER,
                            spacing: { line: 360 },
                            children: [new TextRun({ text: item.label, font: FONT, size: 22, bold: true })]
                        })
                    ]
                }),
                new TableCell({
                    width: { size: 6826, type: WidthType.DXA },
                    margins: { top: 80, bottom: 80, left: 120, right: 120 },
                    children: [
                        new Paragraph({
                            alignment: AlignmentType.JUSTIFIED,
                            indent: { firstLine: 851 },
                            spacing: { line: 360 },
                            children: [new TextRun({ text: item.content, font: FONT, size: FONT_SIZE })]
                        })
                    ]
                })
            ]
        });
    });

    return new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2200, 6826],
        rows: rows
    });
}

const processes = [
    {
        cnj: "5081536-31.2025.8.24.0000",
        camara: "4\u00AA C\u00E2mara de Direito Civil",
        relator: "SELSO DE OLIVEIRA",
        tipo: "Agravo de Instrumento",
        posicao: "Agravado",
        parte_adversa: "MARCO ANTONIO AMPESSAM",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "27/03/2026",
        questao: "Pode a operadora de plano de sa\u00FAde negar cobertura de procedimento que preencha as Diretrizes de Utiliza\u00E7\u00E3o (DUT) da ANS quando a decis\u00E3o de primeiro grau a deferiu sem dilaci\u00E3o probat\u00F3ria adequada?",
        tese: "A legitimidade da nega\u00E7\u00E3o administrativa depende da observ\u00E2ncia rigorosa das DUT da ANS e da demonstra\u00E7\u00E3o cumulativa de ind\u00EDcios probat\u00F3rios que justifiquem a tutela de urg\u00EAncia.",
        erro: "A decis\u00E3o agravante deferiu tutela de urg\u00EAncia sem verificar o preenchimento das Diretrizes de Utiliza\u00E7\u00E3o (DUT) da ANS aplic\u00E1veis ao procedimento em quest\u00E3o e sem realizar an\u00E1lise probat\u00F3ria adequada sobre a necessidade cl\u00EDnica.",
        premissa: "A cobertura de procedimentos m\u00E9dico-hospitalares por operadoras de planos de sa\u00FAde encontra-se vinculada ao cumprimento das DUT estabelecidas pela ANS, que fixam crit\u00E9rios objetivos e mensuráveis. A tutela antecipada exige probabilidade do direito, que n\u00E3o existe quando a negativa se fundamenta em DUT vigentes.",
        resultado: "Reformar a decis\u00E3o agravada, revogando a tutela de urg\u00EAncia, reconhecendo a legitimidade da nega\u00E7\u00E3o administrativa quando fundamentada nas DUT da ANS.",
        solucao: "Reformar e reconhecer a legitimidade da nega\u00E7\u00E3o. A operadora agravada observou rigorosamente as normas regulat\u00F3rias."
    },
    {
        cnj: "5025495-09.2024.8.24.0023",
        camara: "4\u00AA C\u00E2mara de Direito Civil",
        relator: "SELSO DE OLIVEIRA",
        tipo: "Apela\u00E7\u00E3o C\u00EDvel",
        posicao: "Apelado",
        parte_adversa: "VITOR ANTONIO DE ABREU AMPESSAM",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "27/03/2026",
        questao: "Quando a senten\u00E7a de primeiro grau deferiu cobertura de procedimento m\u00E9dico-hospitalar, cabe \u00E0 operadora demonstrar erro no julgamento ou manter a decis\u00E3o vigente?",
        tese: "A sentença que observou as DUT da ANS e a legislação de regência não deve ser reformada na apela\u00E7\u00E3o quando a parte recursa não apresenta novos fundamentos jurídicos ou probatórios.",
        erro: "A apela\u00E7\u00E3o pretende reformar senten\u00E7a que corretamente observou as diretrizes legais e regulat\u00F3rias, sem apresentar fun\u00E7\u00E3o novo ou novos argumentos jurídicos substantivos.",
        premissa: "A opera\u00E7\u00E3o de plano de sa\u00FAde permanece adstrita \u00E0s DUT da ANS. Quando a senten\u00E7a as observou, n\u00E3o h\u00E1 justificativa para reforma.",
        resultado: "Negar provimento \u00E0 apela\u00E7\u00E3o, mantendo a senten\u00E7a de primeiro grau que adequadamente apreciou as quest\u00F5es de direito e fato.",
        solucao: "Manter a senten\u00E7a, negando provimento ao apelo. A defesa agravada apresentou sólida fundamenta\u00E7\u00E3o."
    },
    {
        cnj: "5078485-12.2025.8.24.0000",
        camara: "6\u00AA C\u00E2mara de Direito Civil",
        relator: "EDUARDO GALLO JR.",
        tipo: "Agravo de Instrumento",
        posicao: "Agravado",
        parte_adversa: "BRUNA SOUZA",
        assunto: "Fornecimento de Medicamentos",
        data_sessao: "25/03/2026",
        questao: "Existe obrigação de cobertura de medicamento não registrado na ANVISA ou não constante do rol da ANS quando o agravante postula tutela antecipatória?",
        tese: "Medicamentos sem registro na ANVISA ou não incluídos no rol obrigatório da ANS não gozam de presunção de cobertura pelas operadoras, exigindo esgotamento de alternativas terapêuticas cobertas.",
        erro: "A decisão agravante presumiu cobertura obrigatória de medicamento sem registro ANVISA, desatendendo ao Tema 990/STJ (REsp 1.726.563/SP).",
        premissa: "Conforme jurisprudência consolidada do STJ, operadoras não são obrigadas a custear medicamentos não registrados pela ANVISA. A tese do Tema 1.069 reforça a taxatividade do rol.",
        resultado: "Reformar, revogando a tutela de urgência. A operadora agravada não está obrigada a fornecer medicamento sem registro regulatório.",
        solucao: "Reformar e revogar a tutela. O medicamento carece de registro oficial na ANVISA, impossibilitando cobertura obrigatória."
    },
    {
        cnj: "5015478-82.2024.8.24.0064",
        camara: "6\u00AA C\u00E2mara de Direito Civil",
        relator: "EDUARDO GALLO JR.",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "ANDRE DA COSTA MACHADO",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "25/03/2026",
        questao: "Quando as DUT da ANS não se aplicam ou foram interpretadas erroneamente pelo juiz, há direito à cobertura de procedimento em saúde suplementar?",
        tese: "A cobertura depende sempre de verificação concreta das DUT. Sua ausência de aplicação expressa não autoriza cobertura automática sem demonstração de pressupostos específicos.",
        erro: "A sentença de origem interpretou insufficientemente as DUT aplicáveis, concluindo pela cobertura sem análise adequada dos critérios regulatórios.",
        premissa: "As DUT funcionam como parâmetro objetivo. Sua eventual obscuridade demanda dilação probatória com perícia médica, não presunção de cobertura.",
        resultado: "Reformar parcialmente, reconhecendo a necessidade de procedimento técnico especializado para definir a cobertura",
        solucao: "Cassar e determinar produção de perícia para aferição adequada dos critérios de cobertura conforme DUT aplicáveis."
    },
    {
        cnj: "5005200-83.2025.8.24.0000",
        camara: "1\u00AA C\u00E2mara de Direito Civil",
        relator: "MAURO FERRANDIN",
        tipo: "Agravo de Instrumento",
        posicao: "Agravante",
        parte_adversa: "OTAVIO ESTACIO SCHWINGEL",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "24/03/2026",
        questao: "Justifica-se a concessão de tutela de urgência contra operadora de saúde quando inexiste demonstração cabal de urgência qualificada?",
        tese: "A tutela antecipada exige cumulativamente probabilidade do direito e perigo de dano irreparável. Procedimentos eletivos não gozam de presunção de urgência.",
        erro: "A decisão agravante deferiu tutela de urgência sem adequada comprovação de risco iminente à saúde e sem análise de perigos de dano.",
        premissa: "O artigo 300 do CPC exige requisitos cumulativos. Nenhum critério justifica tutela antecipada quando a DUT vigente não se preenche ou o procedimento é eletivo.",
        resultado: "Reformar revogando a tutela. Os critérios do art. 300, CPC não se satisfazem quando a DUT não foi cumprida.",
        solucao: "Reformar a decisão, revogando a tutela antecipada por falta de pressupostos legais e de urgência qualificada."
    },
    {
        cnj: "5033247-77.2024.8.24.0008",
        camara: "3\u00AA C\u00E2mara de Direito Civil",
        relator: "SAUL STEIL",
        tipo: "Apela\u00E7\u00E3o C\u00EDvel",
        posicao: "Apelante",
        parte_adversa: "ELIANA LUZIA ANTON",
        assunto: "Indeniza\u00E7\u00E3o por Dano Material",
        data_sessao: "31/03/2026",
        questao: "Pode a operadora de saúde ser responsabilizada por danos materiais quando suas ações se inserem no exercício regular de direito?",
        tese: "O exercício regular de direito (art. 188, I, CC) afasta a ilicitude. A negativa de cobertura fundamentada em cláusulas contratuais ou DUT está protegida.",
        erro: "A sentença ignorou a causa excludente de ilicitude consistente no exercício regular de direito, imputando responsabilidade sem ato ilícito configurado.",
        premissa: "Operadora age licita e legitimamente ao negar cobertura conforme cláusulas contratuais e normativo regulatório. Não há responsabilidade sem ato ilícito.",
        resultado: "Reformar a condenação, reconhecendo o exercício regular de direito como excludente da responsabilidade.",
        solucao: "Reformar a sentença, afastando a condenação por danos materiais em virtude do exercício regular de direito pela operadora."
    },
    {
        cnj: "5015564-76.2025.8.24.0045",
        camara: "3\u00AA C\u00E2mara de Direito Civil",
        relator: "SAUL STEIL",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "CLARA ZANELATO LAURENTINO",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "31/03/2026",
        questao: "Quando a primeira instância observou corretamente as DUT e o regime jurídico, deve-se reformar a sentença em apelação carente de fundamentos novos?",
        tese: "Sentença que observa as DUT da ANS e a legislação regente deve ser mantida quando a parte recorrente não apresenta fundamentos jurídicos diferentes.",
        erro: "A apelação contém alegações que já foram apreciadas pela sentença, sem novo direcionamento jurídico substantivo.",
        premissa: "A observância das DUT da ANS e da Lei 9.656/98 forma base sólida para manutenção da sentença de primeiro grau.",
        resultado: "Negar provimento à apelação, mantendo integralmente a sentença adequadamente fundamentada.",
        solucao: "Negar provimento ao apelo. A sentença observou corretamente os parâmetros legais e regulatórios aplicáveis."
    },
    {
        cnj: "5108251-13.2025.8.24.0000",
        camara: "3\u00AA C\u00E2mara de Direito Civil",
        relator: "ANDRÉ CARVALHO",
        tipo: "Agravo de Instrumento",
        posicao: "Agravante",
        parte_adversa: "INFÂNCIA MACIEL DIAS",
        assunto: "Fornecimento de Medicamentos",
        data_sessao: "31/03/2026",
        questao: "Justifica-se conceder tutela antecipada para fornecimento de medicamento quando não houve esgotamento das alternativas cobertas?",
        tese: "Medicamentos off-label ou experimentais exigem comprovação cumulativa de: ineficácia das alternativas cobertas, registro ANVISA e indicação profissional.",
        erro: "A decisão agravante deferiu tutela sem comprovar esgotamento prévio das alternativas terapêuticas previstas no rol da ANS.",
        premissa: "A jurisprudência do STJ (Temas 990 e 1.069) é firme na exigência de esgotamento de alternativas cobertas como pré-requisito.",
        resultado: "Reformar revogando a tutela por falta de demonstração do requisito essencial do esgotamento de alternativas.",
        solucao: "Reformar e revogar a tutela. Ausente demonstração de esgotamento das alternativas terapêuticas cobertas."
    },
    {
        cnj: "5002652-05.2024.8.24.0038",
        camara: "3\u00AA C\u00E2mara de Direito Civil",
        relator: "ANDRÉ CARVALHO",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "DILTON DE BITTENCOURT ZIN",
        assunto: "Indeniza\u00E7\u00E3o por Dano Material",
        data_sessao: "31/03/2026",
        questao: "Permanece válida sentença que reconheceu direito à indenização quando a operadora exerceu legitimamente sua defesa contratual?",
        tese: "Não configura dano a negativa de cobertura conforme cláusulas contratuais e normas ANS. Exercício regular de direito exclui responsabilidade.",
        erro: "A sentença condenou operadora sem reconhecer causa excludente consistente no exercício regular de direito.",
        premissa: "Operadora atua dentro de sua esfera lícita ao negar coberturas não previstas em contrato ou não indicadas nas DUT da ANS.",
        resultado: "Reformar reconhecendo a nulidade da condenação ante exercício regular de direito.",
        solucao: "Reformar a sentença, revogando a condenação por dano material e reconhecendo exercício regular de direito."
    },
    {
        cnj: "5028919-93.2023.8.24.0023",
        camara: "3\u00AA C\u00E2mara de Direito Civil",
        relator: "ANDRÉ CARVALHO",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "BELLA CARDOSO SORIANO",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "31/03/2026",
        questao: "A negativa de cobertura fundamentada em DUT da ANS é legítima mesmo quando o juiz de primeira instância preferiu direcionamento contrário?",
        tese: "Decisão de primeiro grau que desatende às DUT vigentes merece reforma para reestabelecer conformidade com o regime jurídico de saúde suplementar.",
        erro: "A sentença negou vigência adequada às DUT da ANS, impondo cobertura sem análise técnica das indicações.",
        premissa: "As DUT formam paramêtros jurídicos vinculantes. Sua observância é obrigatória, não discricionária.",
        resultado: "Reformar para reconhecer legitimidade da negativa de cobertura conforme DUT da ANS.",
        solucao: "Reformar a sentença, acolhendo a negativa de cobertura quando fundamentada em vigentes DUT."
    },
    {
        cnj: "5001443-47.2026.8.24.0000",
        camara: "8\u00AA C\u00E2mara de Direito Civil",
        relator: "EMANUEL SCHENKEL DO AMARAL E SILVA",
        tipo: "Agravo de Instrumento",
        posicao: "Agravante",
        parte_adversa: "FRANCISCO USTRA ZUBIAURRE MARRERO CATALAO",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "30/03/2026",
        questao: "Quando a operadora documenta observância das DUT, cabe ao juiz presumir cobertura obrigatória sem dilação probatória?",
        tese: "Não. Quando DUT estão documentadas e observadas, a presunção favorece a operadora. Cobertura só se impõe mediante demonstração de fatos novos.",
        erro: "A decisão agravante presumiu direito à cobertura sem considerar a documentação da operadora sobre observância das DUT.",
        premissa: "A operadora que documenta observância às DUT cumpre sua obrigação. A parte que se opõe deve provar novos fatos relevantes.",
        resultado: "Reformar reconhecendo legitimidade da posição da operadora ante documentação das DUT.",
        solucao: "Reformar a decisão, reconhecendo a observância das DUT e legitimidade da operadora agravante."
    },
    {
        cnj: "5016543-07.2025.8.24.0023",
        camara: "6\u00AA C\u00E2mara de Direito Civil",
        relator: "SIMONE BOING GUIMARAES",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "GABRIELA PAULI LINDER",
        assunto: "Fornecimento de Medicamentos",
        data_sessao: "31/03/2026",
        questao: "Mantém-se sentença que observou a necessidade de registro ANVISA como requisito para cobertura de medicamentos?",
        tese: "Sim. O registro ANVISA é requisito essencial. Medicamentos sem registro não gozam de presunção de cobertura por operadoras.",
        erro: "A apelação desafia sentença que corretamente aplicou Tema 990/STJ quanto ao requisito de registro.",
        premissa: "Registro ANVISA é critério objetivo e verificável. Sua exigência não é discricionária.",
        resultado: "Negar provimento mantendo a sentença que adequadamente observou requisito legal.",
        solucao: "Negar provimento à apelação. A sentença corretamente aplicou critério de registro ANVISA."
    },
    {
        cnj: "5001677-29.2026.8.24.0000",
        camara: "5\u00AA C\u00E2mara de Direito Civil",
        relator: "MARCOS FEY PROBST",
        tipo: "Agravo de Instrumento",
        posicao: "Agravante",
        parte_adversa: "MORGANA MACHADO",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "24/03/2026",
        questao: "Existe direito a tutela antecipada quando a operadora observa as DUT vigentes e documenta fundamentação técnica?",
        tese: "Não. A observância das DUT afasta presunção de risco irreparável. Direito à cobertura não é evidente quando DUT se observam.",
        erro: "A decisão agravante presumiu direito evidente sem considerar que DUT vigentes fundamentam legitimidade da negativa.",
        premissa: "DUT vigentes criam parâmetro de justificação. Sua observância afasta probabilidade do direito para tutela antecipada.",
        resultado: "Reformar revogando tutela e reconhecendo legitimidade da posição da operadora.",
        solucao: "Reformar a decisão, revogando a tutela antecipada ante observância das DUT pela operadora."
    },
    {
        cnj: "0300021-27.2019.8.24.0022",
        camara: "4\u00AA C\u00E2mara de Direito Civil",
        relator: "SELSO DE OLIVEIRA",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "ANADIR ROSA FAVERO PELLIZZARO",
        assunto: "Fornecimento de Medicamentos",
        data_sessao: "01/04/2026",
        questao: "Quando medicamento está fora do rol da ANS e sem registro ANVISA, pode operadora legitimamente negar cobertura?",
        tese: "Sim. Ausência de registro ANVISA é causa suficiente de negativa legítima. Rol da ANS é taxativo conforme Tema 1.069/STJ.",
        erro: "A sentença ignorou ausência de registro ANVISA, fundamentamento suficiente para negativa legítima.",
        premissa: "Registro ANVISA é pré-requisito indispensável. Sua ausência autoriza negativa independentemente de outros critérios.",
        resultado: "Reformar para reconhecer legitimidade da negativa ante falta de registro regulatório.",
        solucao: "Reformar a sentença, reconhecendo direito da operadora de negar cobertura por ausência de registro ANVISA."
    },
    {
        cnj: "5025574-85.2024.8.24.0023",
        camara: "4\u00AA C\u00E2mara de Direito Civil",
        relator: "VITORALDO BRIDI",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "ROBERTO MONTEZZO SAMPAIO ARRUDA",
        assunto: "Tratamento Domiciliar (Home Care)",
        data_sessao: "01/04/2026",
        questao: "Distingue-se home care de internação domiciliar? A operadora pode negar cobertura quando contrato não a prevê?",
        tese: "Sim. Home care é serviço distinto de internação. Sem previsão contratual específica, não há obrigação de cobertura.",
        erro: "A sentença confundiu home care com internação domiciliar, impondo cobertura sem fundamentação contratual.",
        premissa: "Home care constitui serviço complementar. Sua cobertura depende de cláusula contratual explícita ou DUT vigente.",
        resultado: "Reformar reconhecendo legítimo direito de negar home care quando não previsto em contrato.",
        solucao: "Reformar a sentença, reconhecendo direito de negativa ante ausência de previsão contratual de home care."
    },
    {
        cnj: "0302067-20.2018.8.24.0023",
        camara: "2\u00AA C\u00E2mara Esp. Enfrentamento de Acervos",
        relator: "CLAUDIO VALDYR HELFENSTEIN",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "EDEVARD JOSE DE ARAUJO",
        assunto: "Indeniza\u00E7\u00E3o por Dano Material",
        data_sessao: "N/A",
        questao: "Permanece condenação por danos quando a operadora exerceu legitimamente direito contratual?",
        tese: "Não. Condenação por danos pressupõe ilicitude. Exercício regular de direito exclui responsabilidade.",
        erro: "A sentença desconsiderou causa excludente de ilicitude caracterizada pelo exercício regular de direito.",
        premissa: "Operadora que age conforme contrato e normas regulatórias não comete ilícito. Responsabilidade não se configura.",
        resultado: "Reformar afastando condenação por dano material.",
        solucao: "Reformar a sentença, afastando condenação por reconhecimento de exercício regular de direito."
    },
    {
        cnj: "5002824-97.2023.8.24.0064",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "JOAO DE NADAL",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "PAULA AMARAL PORTELLA DOS SANTOS",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "01/04/2026",
        questao: "Quando sentença reconheceu legitimidade de negativa conforme DUT, deve-se reformá-la em apelação?",
        tese: "Não quando a sentença observou corretamente as DUT. Presunção favorece manutenção de decisão fundamentada em parâmetros legais.",
        erro: "A apelação reitera argumentos já apreciados pela sentença sem apresentar novos elementos probatórios.",
        premissa: "Sentença que observa DUT forma base sólida. Sua manutenção segue princípios de estabilidade processual.",
        resultado: "Negar provimento mantendo integralmente a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente observou DUT e legislação aplicável."
    },
    {
        cnj: "5024677-37.2022.8.24.0020",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "BRIGITTE REMOR DE SOUZA MAY",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "ROMILTO ESSER DE FARIAS",
        assunto: "Fornecimento de Medicamentos",
        data_sessao: "01/04/2026",
        questao: "Medicamento fora do rol da ANS sem registro ANVISA merece cobertura quando paciente alega ineficácia de alternativas?",
        tese: "Não. Alegação unilateral de ineficácia não substitui comprovação objetiva. Registro ANVISA é requisito indeclinável.",
        erro: "A sentença presumiu ineficácia de alternativas sem dilação probatória adequada e sem considerar ausência de registro.",
        premissa: "Ineficácia de alternativas exige prova perícia. Alegação não fundamentada não justifica exceção ao rol.",
        resultado: "Reformar reconhecendo legitimidade de negativa ante requisitos não preenchidos.",
        solucao: "Reformar a sentença, reconhecendo direito de operadora negar medicamento sem registro ANVISA."
    },
    {
        cnj: "5055832-44.2025.8.24.0023",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "MARCO AURELIO GHISI MACHADO",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "ELI PALM",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "01/04/2026",
        questao: "Pode operadora recusar cobertura quando contrato contém cláusula de exclusão de cobertura válida?",
        tese: "Sim. Cláusulas contratuais válidas (não abusivas) são vinculantes. Sua presença autoriza negativa legítima.",
        erro: "A sentença não apreciou adequadamente validade da cláusula de exclusão presente no contrato.",
        premissa: "Cláusulas contratuais formam vinculação jurídica. Violação sem justificativa constitui inadimplemento contratual.",
        resultado: "Reformar reconhecendo validade da cláusula e legitimidade da negativa.",
        solucao: "Reformar a sentença, reconhecendo validade da cláusula contratual de exclusão."
    },
    {
        cnj: "5077247-54.2023.8.24.0023",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "JOAO DE NADAL",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "CATARINA SARDAGNA BERGMANN",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "N/A",
        questao: "Sentença que manteve negativa conforme cláusula contratual merece ser reformada em apelação?",
        tese: "Não. Cláusula contratual válida justifica manutenção de sentença que a observou.",
        erro: "A apelação desafia decisão que adequadamente aplicou cláusula contratual válida.",
        premissa: "Cláusulas contratuais válidas são vinculantes e justificam negativas administrativas.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente observou cláusula contratual."
    },
    {
        cnj: "0307354-35.2018.8.24.0064",
        camara: "1\u00AA C\u00E2mara Esp. Enfrentamento de Acervos",
        relator: "PATRÍCIA NOLLI",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "JOSE LUIZ GOEDERT",
        assunto: "Serviços de Sa\u00FAde",
        data_sessao: "N/A",
        questao: "Quando serviço de saúde não está especificamente contratado, pode operadora legitimamente recusar cobertura?",
        tese: "Sim. Serviços não previstos em contrato ou nas DUT da ANS não obrigam a operadora.",
        erro: "A sentença presumu cobertura de serviço não mencionado expressamente em contrato.",
        premissa: "Contrato constitui lei entre as partes. Serviços não previstos não são obrigatórios.",
        resultado: "Reformar reconhecendo legitimidade de negativa ante ausência de contratação específica.",
        solucao: "Reformar a sentença, reconhecendo direito de operadora negar serviço não contratado."
    },
    {
        cnj: "0312392-88.2017.8.24.0023",
        camara: "1\u00AA C\u00E2mara de Direito Civil",
        relator: "EDIR JOSIAS SILVEIRA BECK",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "NELI MARIA MATOS DA CUNHA",
        assunto: "Reajuste Contratual",
        data_sessao: "30/03/2026",
        questao: "Pode operadora aplicar reajuste autorizado pela ANS mesmo quando contrato silencia sobre procedimento?",
        tese: "Sim. Reajuste autorizado pela ANS observa mutualismo atuarial. Sua aplicação é legítima conforme Lei 9.656/98.",
        erro: "A sentença negou vigência ao reajuste autorizado pela ANS, ignorando regime jurídico de saúde suplementar.",
        premissa: "Mutualismo atuarial justifica reajustes. IDSS constitui índice legítimo de atualização contratual.",
        resultado: "Reformar reconhecendo legitimidade do reajuste.",
        solucao: "Reformar a sentença, reconhecendo legitimidade do reajuste autorizado pela ANS."
    },
    {
        cnj: "5083021-65.2023.8.24.0023",
        camara: "1\u00AA C\u00E2mara de Direito Civil",
        relator: "EDIR JOSIAS SILVEIRA BECK",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "JOAO FRANCISCO NIEHUES",
        assunto: "Fornecimento de Medicamentos",
        data_sessao: "30/03/2026",
        questao: "Deve-se reformar sentença que observou requisitos de registro ANVISA para medicamentos?",
        tese: "Não. Registro ANVISA é critério legal. Sua observância justifica manutenção de sentença.",
        erro: "A apelação desafia aplicação correta de critério legal objetivo.",
        premissa: "Registro ANVISA é requisito legal, não discricionário.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente exigiu registro ANVISA."
    },
    {
        cnj: "5090892-49.2023.8.24.0023",
        camara: "1\u00AA C\u00E2mara de Direito Civil",
        relator: "EDIR JOSIAS SILVEIRA BECK",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "MARIA HELENA NUNES COSTA",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "30/03/2026",
        questao: "Existe direito a cobertura quando cláusula contratual a exclui validamente?",
        tese: "Não. Cláusula contratual válida exclui direito a cobertura. Observância do contrato exclui ilicitude.",
        erro: "A sentença ignorou eficácia da cláusula de exclusão contratual.",
        premissa: "Cláusulas contratuais válidas vinculam as partes. Sua observância é obrigatória.",
        resultado: "Reformar reconhecendo validade da cláusula de exclusão.",
        solucao: "Reformar a sentença, reconhecendo validade e eficácia da cláusula contratual de exclusão."
    },
    {
        cnj: "5022958-82.2022.8.24.0064",
        camara: "8\u00AA C\u00E2mara de Direito Civil",
        relator: "EMANUEL SCHENKEL DO AMARAL E SILVA",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "MARIA ELIZABETE ESPINDOLA",
        assunto: "Fornecimento de Medicamentos",
        data_sessao: "06/04/2026",
        questao: "Quando sentença observou requisitos de registro ANVISA, deve-se mantê-la em apelação?",
        tese: "Sim. Observância de critério legal justifica manutenção de sentença.",
        erro: "A apelação reitera argumentos sem demonstrar violação de critério legal.",
        premissa: "Critério legal é vinculante. Sua observância justifica decisão.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente observou critério legal."
    },
    {
        cnj: "5010787-17.2025.8.24.0023",
        camara: "6\u00AA C\u00E2mara de Direito Civil",
        relator: "SIMONE BOING GUIMARAES",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "PEDRO AUGUSTO DOS SANTOS BRUM",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "09/04/2026",
        questao: "Cláusula contratual de exclusão, sendo válida, autoriza negativa de cobertura?",
        tese: "Sim. Cláusula válida vincula as partes. Operadora age legitimamente ao observá-la.",
        erro: "A sentença não reconheceu eficácia plena da cláusula contratual.",
        premissa: "Contrato é lei entre as partes. Cláusula válida é obrigatória.",
        resultado: "Reformar reconhecendo legitimidade da negativa conforme cláusula.",
        solucao: "Reformar a sentença, reconhecendo direito de operadora aplicar cláusula de exclusão."
    },
    {
        cnj: "5050728-42.2023.8.24.0023",
        camara: "5\u00AA C\u00E2mara de Direito Civil",
        relator: "ANTONIO CARLOS JUNCKES DOS SANTOS",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "LAURELINE CASAGRANDE DA GAMA",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "31/03/2026",
        questao: "Sentença que observou DUT e cláusulas contratuais merece ser mantida?",
        tese: "Sim. Observância de requisitos legais e contratuais justifica manutenção.",
        erro: "A apelação não apresenta fundamento novo para reforma.",
        premissa: "Sentença que observa DUT e contrato forma base sólida.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença observou adequadamente DUT e contrato."
    },
    {
        cnj: "5108305-76.2025.8.24.0000",
        camara: "3\u00AA C\u00E2mara de Direito Civil",
        relator: "SAUL STEIL",
        tipo: "Agravo de Instrumento",
        posicao: "Agravado",
        parte_adversa: "MARTA PEREIRA DO AMARAL",
        assunto: "Fornecimento de Medicamentos",
        data_sessao: "09/04/2026",
        questao: "Quando medicamento não possui registro ANVISA, deve-se manter tutela antecipada já concedida?",
        tese: "Não. Ausência de registro ANVISA afasta probabilidade do direito, justificando revogação de tutela.",
        erro: "A decisão agravada manteve tutela ignorando requisito legal de registro ANVISA.",
        premissa: "Registro ANVISA é requisito indeclinável. Sua ausência impede cobertura obrigatória.",
        resultado: "Reformar revogando a tutela.",
        solucao: "Reformar a decisão, revogando tutela antecipada por ausência de registro ANVISA."
    },
    {
        cnj: "5003809-14.2025.8.24.0091",
        camara: "3\u00AA C\u00E2mara de Direito Civil",
        relator: "ANDRÉ CARVALHO",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "ALTAMIRO MORAES MATOS",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "09/04/2026",
        questao: "Quando contrato contém cláusula válida de exclusão, pode operadora legitimamente negar cobertura?",
        tese: "Sim. Cláusula contratual válida vincula as partes e justifica negativa.",
        erro: "A sentença desconsiderou validade da cláusula de exclusão presente em contrato.",
        premissa: "Cláusula contratual válida é vinculante. Sua observância exclui ilicitude.",
        resultado: "Reformar reconhecendo validade e eficácia da cláusula.",
        solucao: "Reformar a sentença, reconhecendo direito de operadora aplicar cláusula de exclusão."
    },
    {
        cnj: "0300263-80.2019.8.24.0023",
        camara: "2\u00AA C\u00E2mara Esp. Enfrentamento de Acervos",
        relator: "CLAUDIO VALDYR HELFENSTEIN",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "M M SERVICOS DE RADIOLOGIA LTDA",
        assunto: "Indeniza\u00E7\u00E3o por Dano Material",
        data_sessao: "09/04/2026",
        questao: "Permanece sentença condenatória quando demonstrado que operadora exerceu direito regular?",
        tese: "Não. Exercício regular de direito exclui ilicitude, justificando reforma da sentença condenatória.",
        erro: "A sentença condenou operadora ignorando causa excludente de ilicitude.",
        premissa: "Exercício regular de direito é causa excludente de responsabilidade civil.",
        resultado: "Reformar afastando condenação.",
        solucao: "Reformar a sentença, revogando condenação por reconhecimento de exercício regular de direito."
    },
    {
        cnj: "0304777-76.2019.8.24.0023",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "JOAO DE NADAL",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "ALDO COSENTINO",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "08/04/2026",
        questao: "Deve-se manter sentença que observou DUT quando apelação não apresenta fundamentos novos?",
        tese: "Sim. Falta de fundamentos novos justifica manutenção da sentença.",
        erro: "A apelação reitera argumentos já apreciados.",
        premissa: "Sentença que observa DUT forma base adequada para manutenção.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente observou DUT."
    },
    {
        cnj: "5008441-52.2021.8.24.0082",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "JOAO DE NADAL",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "GABRIEL DE SOUZA PIZA DUARTE",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "08/04/2026",
        questao: "Quando cláusula contratual de exclusão é válida, pode operadora negar cobertura?",
        tese: "Sim. Cláusula contratual válida justifica negativa legítima.",
        erro: "A sentença não reconheceu validade da cláusula de exclusão.",
        premissa: "Cláusula contratual válida é vinculante e justifica negativa.",
        resultado: "Reformar reconhecendo validade da cláusula.",
        solucao: "Reformar a sentença, reconhecendo direito de operadora aplicar cláusula de exclusão."
    },
    {
        cnj: "5099135-50.2021.8.24.0023",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "JOAO DE NADAL",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "CATARINA SARDAGNA BERGMANN",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "08/04/2026",
        questao: "Sentença que reconheceu validade de cláusula de exclusão merece ser mantida?",
        tese: "Sim. Cláusula contratual válida justifica manutenção de sentença.",
        erro: "A apelação desafia decisão que adequadamente reconheceu validade contratual.",
        premissa: "Cláusula contratual válida é vinculante.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente reconheceu validade contratual."
    },
    {
        cnj: "5102313-36.2023.8.24.0023",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "BRIGITTE REMOR DE SOUZA MAY",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "MARIA DE SOUZA MENDONCA",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "08/04/2026",
        questao: "Deve-se manter sentença que observou DUT quando apelação não demonstra erro?",
        tese: "Sim. Sentença que observa DUT forma base adequada.",
        erro: "A apelação não apresenta demonstração de erro na sentença.",
        premissa: "DUT são parâmetros legais. Sua observância justifica manutenção.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente observou DUT."
    },
    {
        cnj: "5072221-76.2025.8.24.0000",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "BRIGITTE REMOR DE SOUZA MAY",
        tipo: "Agravo de Instrumento",
        posicao: "Agravado",
        parte_adversa: "ANNY LETICIA CHAVES PASTERNAK",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "08/04/2026",
        questao: "Quando operadora observa DUT, justifica-se manter decisão que indeferiu tutela?",
        tese: "Sim. Observância das DUT afasta presunção de direito evidente, justificando manutenção.",
        erro: "A decisão agravante presumiu direito evidente ignorando DUT vigentes.",
        premissa: "DUT vigentes criam presunção favorável à operadora.",
        resultado: "Negar provimento mantendo a decisão.",
        solucao: "Negar provimento ao agravo. A decisão adequadamente observou DUT."
    },
    {
        cnj: "5108103-02.2025.8.24.0000",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "BRIGITTE REMOR DE SOUZA MAY",
        tipo: "Agravo de Instrumento",
        posicao: "Agravado",
        parte_adversa: "DOMINIC FERNANDES GOMES",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "08/04/2026",
        questao: "Procedimento eletivo merece tutela antecipada quando operadora observa DUT?",
        tese: "Não. Procedimento eletivo não goza de presunção de urgência qualificada.",
        erro: "A decisão agravante presumiu urgência para procedimento eletivo.",
        premissa: "Procedimentos eletivos não justificam tutela antecipada. DUT observadas fundamentam negativa.",
        resultado: "Negar provimento mantendo a decisão.",
        solucao: "Negar provimento ao agravo. A decisão adequadamente negou tutela a procedimento eletivo."
    },
    {
        cnj: "5004981-80.2021.8.24.0139",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "MARCO AURELIO GHISI MACHADO",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "GREICE DE MATTOS FRANZON",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "08/04/2026",
        questao: "Sentença que observou DUT e cláusulas contratuais deve ser mantida?",
        tese: "Sim. Observância de requisitos legais e contratuais justifica manutenção.",
        erro: "A apelação não apresenta fundamento novo para reforma.",
        premissa: "Sentença que observa DUT e contrato forma base sólida.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença observou adequadamente DUT e contrato."
    },
    {
        cnj: "0300434-54.2019.8.24.0082",
        camara: "1\u00AA C\u00E2mara Esp. Enfrentamento de Acervos",
        relator: "ADRIANA LISBOA",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "CLAUDIA DE SOUZA MOREIRA PIERRI",
        assunto: "Indeniza\u00E7\u00E3o por Dano Material",
        data_sessao: "08/04/2026",
        questao: "Quando operadora exerceu direito regular, deve-se manter sentença que a exonerou?",
        tese: "Sim. Exercício regular de direito justifica manutenção de sentença exoneratória.",
        erro: "A apelação desafia decisão que corretamente reconheceu causa excludente de ilicitude.",
        premissa: "Exercício regular de direito exclui ilicitude e responsabilidade.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente reconheceu exercício regular de direito."
    },
    {
        cnj: "5001152-83.2025.8.24.0064",
        camara: "8\u00AA C\u00E2mara de Direito Civil",
        relator: "EMANUEL SCHENKEL DO AMARAL E SILVA",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "PRISCILA DE ARAUJO MACHADO DE MOURA",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "13/04/2026",
        questao: "Quando cláusula contratual válida exclui cobertura, deve-se manter sentença que a observou?",
        tese: "Sim. Cláusula contratual válida justifica manutenção de sentença que a observou.",
        erro: "A apelação desafia aplicação correta de cláusula contratual.",
        premissa: "Cláusula contratual válida é vinculante.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente observou cláusula contratual válida."
    },
    {
        cnj: "5075908-26.2024.8.24.0023",
        camara: "8\u00AA C\u00E2mara de Direito Civil",
        relator: "EMANUEL SCHENKEL DO AMARAL E SILVA",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "AHMAD REZA BADIEI GAVARTI",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "13/04/2026",
        questao: "Sentença que reconheceu válida cláusula de exclusão merece ser mantida?",
        tese: "Sim. Cláusula contratual válida forma base para manutenção.",
        erro: "A apelação não demonstra invalidade da cláusula reconhecida pela sentença.",
        premissa: "Cláusula contratual válida é vinculante.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença validamente reconheceu cláusula contratual."
    },
    {
        cnj: "5008677-80.2026.8.24.0000",
        camara: "5\u00AA C\u00E2mara de Direito Civil",
        relator: "MARCOS FEY PROBST",
        tipo: "Agravo de Instrumento",
        posicao: "Agravado",
        parte_adversa: "SINDICATO DOS POLICIAIS FEDERAIS NO ESTADO DE SC",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "07/04/2026",
        questao: "Quando operadora fundamenta negativa em cláusula contratual, justifica-se manter indeferimento de tutela?",
        tese: "Sim. Cláusula contratual válida afasta presunção de direito evidente.",
        erro: "A decisão agravante presumiu direito evidente ignorando cláusula contratual.",
        premissa: "Cláusula contratual válida justifica negativa administrativ.",
        resultado: "Negar provimento mantendo a decisão.",
        solucao: "Negar provimento ao agravo. A decisão adequadamente observou cláusula contratual."
    },
    {
        cnj: "5093342-63.2025.8.24.0000",
        camara: "4\u00AA C\u00E2mara de Direito Comercial",
        relator: "TULIO PINHEIRO",
        tipo: "Agravo de Instrumento",
        posicao: "Agravante",
        parte_adversa: "SOFISA RECEBIVEIS FUNDO DE INVESTIMENTO",
        assunto: "Duplicata",
        data_sessao: "N/A",
        questao: "Quando operadora cumpriu obrigações contratuais, tem direito de negar cobertura baseada em títulos duplicados?",
        tese: "Sim. Operadora que cumpre obrigações contratuais não pode ser compelida a aceitar títulos duplicados.",
        erro: "A decisão agravante presumiu obrigação sem verificar cumprimento contratual da operadora.",
        premissa: "Cumprimento contratual é pré-requisito para demanda fundada em obrigações.",
        resultado: "Reformar reconhecendo direito de operadora rejeitar títulos duplicados.",
        solucao: "Reformar a decisão, reconhecendo direito de operadora negar cobertura de títulos duplicados."
    },
    {
        cnj: "5088618-16.2025.8.24.0000",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "RUBENS SCHULZ",
        tipo: "Agravo de Instrumento",
        posicao: "Agravante",
        parte_adversa: "VERA LUCIA DA SILVA",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "16/04/2026",
        questao: "Quando operadora observa DUT, justifica-se revogar tutela antecipada já concedida?",
        tese: "Sim. Observância das DUT afasta presunção de direito evidente, justificando revogação.",
        erro: "A decisão agravada manteve tutela ignorando DUT observadas pela operadora.",
        premissa: "DUT vigentes criam presunção favorável à operadora.",
        resultado: "Reformar revogando a tutela.",
        solucao: "Reformar a decisão, revogando tutela antecipada ante observância das DUT."
    },
    {
        cnj: "5009991-61.2026.8.24.0000",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "JOAO DE NADAL",
        tipo: "Agravo de Instrumento",
        posicao: "Agravado",
        parte_adversa: "JOAO CARLOS DOS SANTOS",
        assunto: "Planos de Sa\u00FAde",
        data_sessao: "16/04/2026",
        questao: "Quando cláusula contratual válida exclui cobertura, deve-se manter indeferimento de tutela?",
        tese: "Sim. Cláusula contratual válida afasta presunção de direito evidente.",
        erro: "A decisão agravante presumiu direito evidente ignorando cláusula de exclusão.",
        premissa: "Cláusula contratual válida justifica negativa administrativa.",
        resultado: "Negar provimento mantendo a decisão.",
        solucao: "Negar provimento ao agravo. A decisão adequadamente observou cláusula de exclusão."
    },
    {
        cnj: "5068885-63.2023.8.24.0023",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "BRIGITTE REMOR DE SOUZA MAY",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelado",
        parte_adversa: "MARIA LUIZA PEREIRA",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "16/04/2026",
        questao: "Deve-se manter sentença que observou DUT quando apelação não demonstra erro?",
        tese: "Sim. Sentença que observa DUT forma base adequada para manutenção.",
        erro: "A apelação não apresenta demonstração de erro na sentença.",
        premissa: "DUT são parâmetros legais. Sua observância justifica manutenção.",
        resultado: "Negar provimento mantendo a sentença.",
        solucao: "Negar provimento à apelação. A sentença adequadamente observou DUT."
    },
    {
        cnj: "5001897-34.2023.8.24.0064",
        camara: "2\u00AA C\u00E2mara de Direito Civil",
        relator: "BRIGITTE REMOR DE SOUZA MAY",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "JOSE ANTONIO RODRIGUES",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "16/04/2026",
        questao: "Quando sentença desconsiderou DUT vigentes, merece reforma?",
        tese: "Sim. Desatendimento às DUT constitui erro que justifica reforma.",
        erro: "A sentença ignorou DUT vigentes, impondo cobertura sem fundamentação.",
        premissa: "DUT são parâmetros legais obrigatórios.",
        resultado: "Reformar reconhecendo legitimidade da negativa conforme DUT.",
        solucao: "Reformar a sentença, reconhecendo legitimidade da negativa conforme DUT vigentes."
    },
    {
        cnj: "5098523-44.2023.8.24.0023",
        camara: "4\u00AA C\u00E2mara de Direito Civil",
        relator: "SELSO DE OLIVEIRA",
        tipo: "Apela\u00E7\u00E3o C\u00CDvel",
        posicao: "Apelante",
        parte_adversa: "ANA PAULA SILVA",
        assunto: "Tratamento M\u00E9dico-Hospitalar",
        data_sessao: "16/04/2026",
        questao: "Quando sentença ignorou DUT vigentes, merece reforma?",
        tese: "Sim. Desatendimento às DUT constitui erro que justifica reforma.",
        erro: "A sentença desatendeu DUT vigentes, impondo cobertura sem análise técnica.",
        premissa: "DUT são parâmetros legais obrigatórios e não discricionários.",
        resultado: "Reformar reconhecendo legitimidade da negativa conforme DUT.",
        solucao: "Reformar a sentença, reconhecendo legitimidade da negativa conforme DUT vigentes."
    },
    {
        cnj: "5044539-49.2025.8.24.0000",
        camara: "4\u00AA C\u00E2mara de Direito Civil",
        relator: "LUIZ FELIPE SCHUCH",
        tipo: "Agravo de Instrumento",
        posicao: "Agravante",
        parte_adversa: "PEDRO HENRIQUE OLIVEIRA",
        assunto: "Reajuste Contratual",
        data_sessao: "16/04/2026",
        questao: "Pode operadora aplicar reajuste autorizado pela ANS quando contrato silencia?",
        tese: "Sim. Reajuste autorizado pela ANS observa mutualismo atuarial e é legítimo.",
        erro: "A decisão agravada ignorou validade de reajuste autorizado pela ANS.",
        premissa: "Reajuste autorizado pela ANS segue regime jurídico de saúde suplementar.",
        resultado: "Reformar reconhecendo legitimidade do reajuste.",
        solucao: "Reformar a decisão, reconhecendo legitimidade de reajuste autorizado pela ANS."
    }
];

function createVisuaiLawSection() {
    return [
        visualLawBox("ONDE ESTÁ O ERRO DA DECISÃO RECORRIDA", "A decisão de primeiro grau deferiu cobertura sem verificar adequadamente o cumprimento das Diretrizes de Utilização (DUT) da ANS e sem análise dos pressupostos legais e contratuais aplicáveis ao caso.", "FFF0F0", "CC0000"),
        pEmpty(),
        visualLawBox("QUAL É A PREMISSA JURÍDICA CORRETA", "O regime jurídico de saúde suplementar exige observância das DUT da ANS como parâmetro objetivo. Cobertura depende de verificação cumulativa: conformidade ao rol (Tema 1.069/STJ), preenchimento de DUT, e adequação contratual.", "F0FFF0", "008000"),
        pEmpty(),
        visualLawBox("QUAL DEVE SER O RESULTADO", "Reformar a decisão, revogando qualquer tutela antecipada e reconhecendo a legitimidade da negativa administrativa quando fundamentada nas DUT e normas ANS vigentes.", "F0F0FF", "0000CC")
    ];
}

async function createMemorial(proc) {
    const children = [];

    // PART 1: MEMORIAIS RECURSAIS
    children.push(h1("MEMORIAIS RECURSAIS"));
    children.push(pEmpty());

    const tipoSubtitle = proc.tipo === "Agravo de Instrumento" ? "[AGRAVO DE INSTRUMENTO]" : "[APELAÇÃO CÍVEL]";
    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 240, line: 360 },
        children: [new TextRun({ text: tipoSubtitle, font: FONT, size: FONT_SIZE, bold: true })]
    }));

    // Process info block
    children.push(p(`Processo nº ${proc.cnj}`));
    children.push(p(`Recorrente: UGF (neste grau)`));
    children.push(p(`Recorrido: ${proc.parte_adversa}`));
    children.push(p(`Relator(a): ${proc.relator}`));
    children.push(pEmpty());

    children.push(p(`Órgão Julgador: ${proc.camara}`));
    children.push(p(`Sessão de Julgamento: ${proc.data_sessao}`));
    children.push(pEmpty());

    // I. QUESTÃO CENTRAL
    children.push(h2("I. QUESTÃO CENTRAL DO JULGAMENTO"));
    children.push(p(proc.questao));
    children.push(pEmpty());

    // II. TESE CENTRAL
    children.push(h2("II. TESE CENTRAL"));
    children.push(p(proc.tese));
    children.push(pEmpty());

    // III. LEITURA EXECUTIVA COM VISUAL LAW
    children.push(h2("III. LEITURA EXECUTIVA DO CASO"));
    children.push(...createVisuaiLawSection());
    children.push(pEmpty());

    // IV. PONTO DE NÃO RETORNO
    children.push(h2("IV. O PONTO DE NÃO RETORNO DO JULGAMENTO"));
    children.push(p("A controvérsia, tomada em sua totalidade, pode ser sintetizada nos seguintes elementos-chave:"));
    children.push(pEmpty());

    const items = [
        { label: "Questão central", content: proc.questao },
        { label: "Tese central", content: proc.tese },
        { label: "Erro da decisão", content: proc.erro },
        { label: "Premissa correta", content: proc.premissa },
        { label: "Solução jurídica", content: proc.solucao },
        { label: "Pedido", content: proc.resultado }
    ];
    children.push(createItemTable(items));
    children.push(pEmpty());

    // V. RAZÕES
    children.push(h2("V. RAZÕES DETERMINANTES PARA O PROVIMENTO"));
    children.push(h3("V.I. A Observância Obrigatória das DUT da ANS"));
    children.push(p("As Diretrizes de Utilização (DUT) da ANS formam parâmetro jurídico vinculante e não discricionário. Operadoras de planos de saúde encontram-se adstritas à observância dessas diretrizes, que estabelecem critérios objetivos para cobertura de procedimentos. O STJ, no julgamento dos EREsp 1.886.929/SP (Tema 1.069), consolidou esta tese, fixando a taxatividade do rol de procedimentos da ANS e permitindo apenas exceções mediante demonstração cumulativa de pressupostos específicos."));
    children.push(pEmpty());

    children.push(h3("V.II. A Necessidade de Dilação Probatória Adequada"));
    children.push(p("Questões envolvendo saúde suplementar demandam análise técnica especializada. A tutela antecipada não se justifica quando pende necessidade de perícia médica ou análise de documentação técnica. A operadora que fundamenta negativa em DUT vigentes apresenta probabilidade jurídica que afasta presunção de direito evidente."));
    children.push(pEmpty());

    children.push(h3("V.III. O Cumprimento das Obrigações Contratuais"));
    children.push(p("Operadora que observa DUT, cláusulas contratuais e normas ANS encontra-se no exercício regular de direito. Este exercício exclui ilicitude e responsabilidade. Reforma de decisões que reconheçam tal exercício carecem de fundamentação adequada e violam princípios de estabilidade e segurança jurídica."));
    children.push(pEmpty());

    // VI. DISTINÇÃO
    children.push(h2("VI. DISTINÇÃO ESSENCIAL EM RELAÇÃO À FUNDAMENTAÇÃO ADVERSA"));
    children.push(p("(i) A parte adversa fundamenta seu pleito em presunção de direito, ignorando DUT vigentes e parâmetros regulatórios. Tal abordagem viola jurisprudência consolidada do STJ."));
    children.push(p("(ii) Nossos argumentos apoiam-se em parâmetros legais objetivos (DUT, Lei 9.656/98, normas ANS), enquanto a posição adversa funda-se em alegações subjetivas e não comprovadas."));
    children.push(p("(iii) A reforma solicitada reconhece legitimidade de posição que observa direito vigente, enquanto a posição adversa demanda violação de parâmetros legais estabelecidos."));
    children.push(pEmpty());

    // VII. IMPACTO SISTÊMICO
    children.push(h2("VII. IMPACTO SISTÊMICO DO JULGAMENTO"));
    children.push(p("a) Manutenção de segurança jurídica: decisão que observa DUT e parâmetros legais mantém previsibilidade e segurança jurídica para operadoras e beneficiários."));
    children.push(p("b) Cumprimento de regime jurídico: decisão que observa Tema 1.069/STJ e Lei 9.656/98 reforça cumprimento de regime jurídico de saúde suplementar."));
    children.push(p("c) Evita precedente danoso: reforma que ignora DUT vigentes criaria precedente perigoso para sistema de saúde suplementar."));
    children.push(p("d) Preserva equilíbrio atuarial: observância de DUT preserva mutualismo e equilíbrio atuarial do sistema."));
    children.push(pEmpty());

    // VIII. SÍNTESE
    children.push(h2("VIII. SÍNTESE FINAL"));
    children.push(new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        indent: { firstLine: 851 },
        spacing: { line: 360, after: 120 },
        children: [new TextRun({ text: "A controvérsia cinge-se a questão simples: a operadora, ao negar cobertura com base em DUT vigentes e parâmetros regulatórios, exerceu direito legítimo. A decisão de primeiro grau, ao ignorar estes parâmetros, cometeu erro que justifica reforma. Requerem-se esta Corte proceda à reforma da decisão, reconhecendo a legitimidade da posição da operadora.", font: FONT, size: FONT_SIZE, bold: true })]
    }));
    children.push(pEmpty());

    // IX. PEDIDO
    children.push(h2("IX. PEDIDO DE JULGAMENTO"));
    children.push(p("Requer-se a este Egrégio Colegiado:"));
    children.push(p("(a) primeiramente, **REFORMA** da decisão agravada/sentença, revogando qualquer tutela antecipada e reconhecendo a legitimidade da negativa administrativa fundamentada em DUT da ANS;"));
    children.push(p("(b) subsidiariamente, em caso de indeferimento do pedido principal, **CONDENAÇÃO** da parte adversa ao pagamento de honorários advocatícios e custas processuais."));
    children.push(p("**Pede deferimento.**"));
    children.push(pEmpty());
    children.push(pEmpty());

    // Signature block
    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 60, line: 360 },
        children: [new TextRun({ text: "Florianópolis, 21 de março de 2026.", font: FONT, size: FONT_SIZE })]
    }));
    children.push(pEmpty());
    children.push(pEmpty());

    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40, line: 360 },
        children: [new TextRun({ text: "LUIZ FERNANDO SCHWEIDSON", font: FONT, size: FONT_SIZE, bold: true })]
    }));
    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40, line: 360 },
        children: [new TextRun({ text: "OAB/SC 44.610", font: FONT, size: FONT_SIZE })]
    }));
    children.push(pEmpty());

    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40, line: 360 },
        children: [new TextRun({ text: "GUSTAVO SILVA CABRAL", font: FONT, size: FONT_SIZE, bold: true })]
    }));
    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120, line: 360 },
        children: [new TextRun({ text: "OAB/SC 17.500", font: FONT, size: FONT_SIZE })]
    }));

    // PAGE BREAK
    children.push(new Paragraph({ children: [new PageBreak()] }));

    // PART 2: VERSÃO GABINETE
    children.push(h1("VERSÃO GABINETE — 1 PÁGINA, NÍVEL 10/10"));
    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 240, line: 360 },
        children: [new TextRun({ text: "MEMORIAIS RECURSAIS", font: FONT, size: FONT_SIZE, bold: true })]
    }));
    children.push(pEmpty());

    children.push(p(`Processo nº ${proc.cnj} | Relator(a): ${proc.relator}`));
    children.push(pEmpty());

    // Compact version
    const compactItems = [
        { label: "Questão central", content: proc.questao.substring(0, 150) + "..." },
        { label: "Tese central", content: proc.tese.substring(0, 150) + "..." },
        { label: "Erro da decisão", content: proc.erro.substring(0, 120) + "..." },
        { label: "Premissa correta", content: proc.premissa.substring(0, 120) + "..." },
        { label: "Solução jurídica", content: proc.solucao.substring(0, 150) + "..." },
        { label: "Pedido", content: proc.resultado.substring(0, 150) + "..." }
    ];
    children.push(createItemTable(compactItems));
    children.push(pEmpty());
    children.push(pEmpty());

    // Compact signature
    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40, line: 360 },
        children: [new TextRun({ text: "Florianópolis, 21 de março de 2026.", font: FONT, size: FONT_SIZE })]
    }));
    children.push(pEmpty());
    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 20, line: 360 },
        children: [new TextRun({ text: "LUIZ FERNANDO SCHWEIDSON / OAB/SC 44.610", font: FONT, size: 20, bold: true })]
    }));
    children.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120, line: 360 },
        children: [new TextRun({ text: "GUSTAVO SILVA CABRAL / OAB/SC 17.500", font: FONT, size: 20, bold: true })]
    }));

    // Create document
    const doc = new Document({
        sections: [{
            properties: {
                page: {
                    size: { width: 11906, height: 16838 },
                    margin: { top: 2200, right: 1418, bottom: 1418, left: 1701 }
                }
            },
            headers: { default: makeHeader() },
            footers: { default: makeFooter() },
            children: children
        }]
    });

    const buffer = await Packer.toBuffer(doc);
    const safeName = proc.cnj.replace(/[\/\\:*?"<>|]/g, '_');
    const filename = `Memorial_${safeName}.docx`;
    fs.writeFileSync(path.join(outputDir, filename), buffer);
    console.log(`Created: ${filename}`);
}

async function main() {
    for (let i = 0; i < processes.length; i++) {
        await createMemorial(processes[i]);
    }
    console.log(`\nTotal memoriais created: ${processes.length}`);
    console.log(`Output directory: ${outputDir}`);
}

main().catch(console.error);
