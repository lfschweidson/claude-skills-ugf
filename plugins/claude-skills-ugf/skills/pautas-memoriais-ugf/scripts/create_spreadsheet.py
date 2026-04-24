import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Pautas de Julgamento UGF"

# Styles
header_font = Font(name='Arial', bold=True, size=10, color='FFFFFF')
header_fill = PatternFill('solid', fgColor='2E5090')
data_font = Font(name='Arial', size=9)
bold_font = Font(name='Arial', bold=True, size=9)
wrap_align = Alignment(wrap_text=True, vertical='top')
center_align = Alignment(horizontal='center', vertical='top', wrap_text=True)
thin_border = Border(
    left=Side(style='thin', color='CCCCCC'),
    right=Side(style='thin', color='CCCCCC'),
    top=Side(style='thin', color='CCCCCC'),
    bottom=Side(style='thin', color='CCCCCC')
)

# Title row
ws.merge_cells('A1:K1')
ws['A1'] = 'SCHWEIDSON ADVOGADOS ASSOCIADOS — Processos com Intimação de Pauta de Julgamento — TJSC 2º Grau'
ws['A1'].font = Font(name='Arial', bold=True, size=12, color='2E5090')
ws['A1'].alignment = Alignment(horizontal='center', vertical='center')
ws.row_dimensions[1].height = 30

ws.merge_cells('A2:K2')
ws['A2'] = 'Unimed Grande Florianópolis — Cooperativa de Trabalho Médico | Período: 24/03/2026 a 30/04/2026'
ws['A2'].font = Font(name='Arial', size=10, color='666666')
ws['A2'].alignment = Alignment(horizontal='center')
ws.row_dimensions[2].height = 20

# Headers - NOW WITH RELATOR COLUMN
headers = ['#', 'Nº CNJ', 'Câmara Julgadora', 'Relator', 'Assunto', 'Data Sessão',
           'Posição UGF', 'Tipo Recurso', 'Parte Adversa',
           'Resumo do Recurso / Contrarrazões', 'Observações']
col_widths = [4, 30, 24, 28, 28, 14, 14, 18, 28, 60, 30]

for col, (header, width) in enumerate(zip(headers, col_widths), 1):
    cell = ws.cell(row=4, column=col, value=header)
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = center_align
    cell.border = thin_border
    ws.column_dimensions[get_column_letter(col)].width = width

ws.row_dimensions[4].height = 25

# Process data: CNJ, Câmara, Relator, Assunto, Data Sessão, Posição UGF, Tipo Recurso, Parte Adversa, Resumo
processes = [
    ("5081536-31.2025.8.24.0000", "4ª Câmara de Direito Civil", "SELSO DE OLIVEIRA", "Tratamento Médico-Hospitalar", "27/03/2026", "Agravado", "Agravo de Instrumento", "MARCO ANTONIO AMPESSAM",
     "AI interposto pela parte adversa contra decisão que indeferiu/limitou tutela para cobertura de tratamento médico-hospitalar. UGF sustenta a legitimidade da negativa com base nas DUT da ANS e taxatividade do rol (Tema 1.069/STJ). Defende manutenção integral da decisão agravada."),

    ("5025495-09.2024.8.24.0023", "4ª Câmara de Direito Civil", "SELSO DE OLIVEIRA", "Tratamento Médico-Hospitalar", "27/03/2026", "Apelado", "Apelação Cível", "VITOR ANTONIO DE ABREU AMPESSAM",
     "Apelação interposta pela parte adversa contra sentença que julgou improcedente o pedido de cobertura de tratamento médico-hospitalar. UGF defende a manutenção da sentença, que corretamente reconheceu a legitimidade da negativa com base nas diretrizes da ANS."),

    ("5078485-12.2025.8.24.0000", "6ª Câmara de Direito Civil", "EDUARDO GALLO JR.", "Fornecimento de Medicamentos", "25/03/2026", "Agravado", "Agravo de Instrumento", "BRUNA SOUZA",
     "AI interposto pela parte adversa contra decisão que indeferiu tutela para fornecimento de medicamento. UGF sustenta que o medicamento não consta do rol da ANS e/ou não possui registro na ANVISA (Tema 990/STJ), sendo legítima a negativa. Defende manutenção da decisão."),

    ("5015478-82.2024.8.24.0064", "6ª Câmara de Direito Civil", "EDUARDO GALLO JR.", "Tratamento Médico-Hospitalar", "25/03/2026", "Apelante", "Apelação Cível", "ANDRE DA COSTA MACHADO",
     "Apelação interposta pela UGF contra sentença que julgou procedente pedido de cobertura de tratamento médico-hospitalar e condenou a operadora em danos morais. UGF alega taxatividade do rol da ANS (Tema 1.069/STJ), não preenchimento das DUT e ausência de dano moral indenizável."),

    ("5085257-88.2025.8.24.0000", "1ª Câmara de Direito Civil", "ANDRE ALEXANDRE HAPPKE", "Tratamento Médico-Hospitalar", "24/03/2026", "Agravante", "Agravo de Instrumento", "JULIA LANGE DE SOUZA",
     "AI interposto pela UGF contra decisão que deferiu tutela de urgência para cobertura de tratamento. UGF alega ausência dos requisitos do art. 300 do CPC, necessidade de perícia médica e observância das DUT da ANS. PROCESSO JÁ JULGADO EM 20/03/2026."),

    ("5005200-83.2025.8.24.0000", "1ª Câmara de Direito Civil", "MAURO FERRANDIN", "Tratamento Médico-Hospitalar", "24/03/2026", "Agravante", "Agravo de Instrumento", "OTAVIO ESTACIO SCHWINGEL",
     "AI interposto pela UGF contra decisão que deferiu tutela de urgência para cobertura de tratamento médico-hospitalar. UGF sustenta a legitimidade da negativa baseada nas DUT da ANS, taxatividade do rol (Tema 1.069/STJ) e ausência dos requisitos do art. 300 do CPC."),

    ("5033247-77.2024.8.24.0008", "3ª Câmara de Direito Civil", "SAUL STEIL", "Indenização por Dano Material", "31/03/2026", "Apelante", "Apelação Cível", "ELIANA LUZIA ANTON",
     "Apelação interposta pela UGF contra sentença condenatória em indenização por dano material e/ou moral decorrente de negativa de cobertura. UGF alega exercício regular de direito, ausência de ato ilícito, inexistência de nexo causal e quantum indenizatório excessivo."),

    ("5015564-76.2025.8.24.0045", "3ª Câmara de Direito Civil", "SAUL STEIL", "Tratamento Médico-Hospitalar", "31/03/2026", "Apelado", "Apelação Cível", "CLARA ZANELATO LAURENTINO",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF. UGF defende a manutenção da sentença que corretamente aplicou as diretrizes da ANS e reconheceu a legitimidade da negativa de cobertura para tratamento médico-hospitalar."),

    ("5108251-13.2025.8.24.0000", "3ª Câmara de Direito Civil", "ANDRÉ CARVALHO", "Fornecimento de Medicamentos", "31/03/2026", "Agravante", "Agravo de Instrumento", "INFÂNCIA MACIEL DIAS",
     "AI interposto pela UGF contra decisão que deferiu tutela para fornecimento de medicamento. UGF alega que o medicamento não consta do rol da ANS, não possui registro ANVISA para a indicação pretendida e que não houve esgotamento das alternativas terapêuticas cobertas (Temas 990 e 1.069/STJ)."),

    ("5002652-05.2024.8.24.0038", "3ª Câmara de Direito Civil", "ANDRÉ CARVALHO", "Indenização por Dano Material", "31/03/2026", "Apelado", "Apelação Cível", "DILTON DE BITTENCOURT ZIN",
     "Apelação interposta pela parte adversa contra sentença que reconheceu a legitimidade da negativa da UGF e julgou improcedente o pedido indenizatório. UGF sustenta a manutenção integral da sentença por exercício regular de direito e ausência de ato ilícito."),

    ("5028919-93.2023.8.24.0023", "3ª Câmara de Direito Civil", "ANDRÉ CARVALHO", "Tratamento Médico-Hospitalar", "31/03/2026", "Apelante", "Apelação Cível", "BELLA CARDOSO SORIANO",
     "Apelação interposta pela UGF contra sentença condenatória em obrigação de fazer (cobertura de tratamento) e danos morais. UGF alega taxatividade do rol da ANS, não preenchimento das DUT, necessidade de perícia médica e ausência de dano moral indenizável."),

    ("5001443-47.2026.8.24.0000", "8ª Câmara de Direito Civil", "EMANUEL SCHENKEL DO AMARAL E SILVA", "Tratamento Médico-Hospitalar", "30/03/2026", "Agravante", "Agravo de Instrumento", "FRANCISCO USTRA ZUBIAURRE MARRERO CATALAO",
     "AI interposto pela UGF contra decisão que deferiu tutela de urgência para cobertura de tratamento. UGF sustenta ausência dos requisitos do art. 300 do CPC, necessidade de observância das DUT da ANS e taxatividade do rol (Tema 1.069/STJ)."),

    ("5016543-07.2025.8.24.0023", "6ª Câmara de Direito Civil", "SIMONE BOING GUIMARAES", "Fornecimento de Medicamentos", "31/03/2026", "Apelado", "Apelação Cível", "GABRIELA PAULI LINDER",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF que reconheceu a legitimidade da negativa de cobertura para fornecimento de medicamento. UGF defende a manutenção da sentença com base na taxatividade do rol da ANS e Tema 990/STJ."),

    ("5001677-29.2026.8.24.0000", "5ª Câmara de Direito Civil", "MARCOS FEY PROBST", "Tratamento Médico-Hospitalar", "24/03/2026", "Agravante", "Agravo de Instrumento", "MORGANA MACHADO",
     "AI interposto pela UGF contra decisão que deferiu tutela de urgência para cobertura de mastopexia (cirurgia plástica). UGF alega natureza estética do procedimento, ausência de cobertura obrigatória no rol da ANS, falta de comprovação do caráter reparador e ausência dos requisitos do art. 300 do CPC."),

    ("0300021-27.2019.8.24.0022", "4ª Câmara de Direito Civil", "SELSO DE OLIVEIRA", "Fornecimento de Medicamentos", "01/04/2026", "Apelante", "Apelação Cível", "ANADIR ROSA FAVERO PELLIZZARO",
     "Apelação interposta pela UGF contra sentença que determinou o fornecimento de medicamento. UGF alega medicamento fora do rol da ANS, ausência de registro ANVISA para a indicação, necessidade de esgotamento das alternativas terapêuticas cobertas e taxatividade do rol (Temas 990 e 1.069/STJ)."),

    ("5025574-85.2024.8.24.0023", "4ª Câmara de Direito Civil", "VITORALDO BRIDI", "Tratamento Domiciliar (Home Care)", "01/04/2026", "Apelante", "Apelação Cível", "ROBERTO MONTEZZO SAMPAIO ARRUDA",
     "Apelação interposta pela UGF contra sentença que determinou cobertura integral de tratamento domiciliar (home care). UGF alega ausência de previsão contratual para home care integral, distinção entre internação domiciliar e assistência domiciliar, custos desproporcionais e necessidade de observância do rol da ANS."),

    ("0302067-20.2018.8.24.0023", "2ª Câmara Esp. Enfrentamento de Acervos", "CLAUDIO VALDYR HELFENSTEIN", "Indenização por Dano Material", "—", "Apelante", "Apelação Cível", "EDEVARD JOSE DE ARAUJO",
     "Apelação interposta pela UGF contra sentença condenatória em indenização por danos materiais. UGF alega exercício regular de direito na negativa de cobertura, ausência de ato ilícito, inexistência de nexo de causalidade e excessividade do quantum indenizatório."),

    ("5002824-97.2023.8.24.0064", "2ª Câmara de Direito Civil", "JOAO DE NADAL", "Tratamento Médico-Hospitalar", "01/04/2026", "Apelado", "Apelação Cível", "PAULA AMARAL PORTELLA DOS SANTOS",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF. UGF defende a manutenção da sentença que corretamente aplicou a taxatividade do rol da ANS (Tema 1.069/STJ) e reconheceu a legitimidade da negativa de cobertura para tratamento médico-hospitalar."),

    ("5024677-37.2022.8.24.0020", "2ª Câmara de Direito Civil", "BRIGITTE REMOR DE SOUZA MAY", "Fornecimento de Medicamentos", "01/04/2026", "Apelante", "Apelação Cível", "ROMILTO ESSER DE FARIAS",
     "Apelação interposta pela UGF contra sentença que determinou o fornecimento de medicamento. UGF alega taxatividade do rol da ANS, medicamento sem registro ANVISA ou fora das indicações aprovadas, ausência de esgotamento de alternativas terapêuticas cobertas (Temas 990 e 1.069/STJ)."),

    ("5055832-44.2025.8.24.0023", "2ª Câmara de Direito Civil", "MARCO AURELIO GHISI MACHADO", "Planos de Saúde", "01/04/2026", "Apelante", "Apelação Cível", "ELI PALM",
     "Apelação interposta pela UGF contra sentença que reconheceu irregularidade em reajuste ou cobertura do plano de saúde. UGF alega legalidade do reajuste aplicado conforme autorização da ANS, observância do IDSS, equilíbrio atuarial do contrato e ausência de abusividade."),

    ("5077247-54.2023.8.24.0023", "2ª Câmara de Direito Civil", "JOAO DE NADAL", "Planos de Saúde", "—", "Apelado", "Apelação Cível", "CATARINA SARDAGNA BERGMANN",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF em demanda envolvendo cobertura de plano de saúde. UGF defende a manutenção da sentença que observou corretamente as normas contratuais e regulatórias da ANS."),

    ("0307354-35.2018.8.24.0064", "1ª Câmara Esp. Enfrentamento de Acervos", "PATRÍCIA NOLLI", "Serviços de Saúde", "—", "Apelante", "Apelação Cível", "JOSE LUIZ GOEDERT",
     "Apelação interposta pela UGF contra sentença condenatória em ação envolvendo serviços de saúde. UGF alega legitimidade da negativa com base nas cláusulas contratuais e normas da ANS, exercício regular de direito e ausência de dever de indenizar."),

    ("0312392-88.2017.8.24.0023", "1ª Câmara de Direito Civil", "EDIR JOSIAS SILVEIRA BECK", "Reajuste Contratual", "30/03/2026", "Apelante", "Apelação Cível", "NELI MARIA MATOS DA CUNHA",
     "Apelação interposta pela UGF contra sentença que declarou abusivo o reajuste contratual do plano de saúde. UGF alega legalidade do reajuste autorizado pela ANS, observância do IDSS, liberdade contratual, equilíbrio atuarial e princípio do mutualismo."),

    ("5083021-65.2023.8.24.0023", "1ª Câmara de Direito Civil", "EDIR JOSIAS SILVEIRA BECK", "Fornecimento de Medicamentos", "30/03/2026", "Apelado", "Apelação Cível", "JOAO FRANCISCO NIEHUES",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF que reconheceu a legitimidade da negativa de fornecimento de medicamento. UGF defende a manutenção da sentença com base na taxatividade do rol da ANS (Tema 1.069/STJ) e Tema 990/STJ."),

    ("5090892-49.2023.8.24.0023", "1ª Câmara de Direito Civil", "EDIR JOSIAS SILVEIRA BECK", "Planos de Saúde", "30/03/2026", "Apelante", "Apelação Cível", "MARIA HELENA NUNES COSTA",
     "Apelação interposta pela UGF contra sentença que reconheceu direito à cobertura e/ou condenou a operadora em danos morais em demanda de plano de saúde. UGF alega observância das normas regulatórias da ANS, legitimidade da negativa e ausência de dano moral."),

    ("5022958-82.2022.8.24.0064", "8ª Câmara de Direito Civil", "EMANUEL SCHENKEL DO AMARAL E SILVA", "Fornecimento de Medicamentos", "06/04/2026", "Apelado", "Apelação Cível", "MARIA ELIZABETE ESPINDOLA",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF que julgou improcedente pedido de fornecimento de medicamento. UGF defende a manutenção da sentença com base na taxatividade do rol da ANS e ausência de registro ANVISA (Temas 990 e 1.069/STJ)."),

    ("5010787-17.2025.8.24.0023", "6ª Câmara de Direito Civil", "SIMONE BOING GUIMARAES", "Planos de Saúde", "09/04/2026", "Apelante", "Apelação Cível", "PEDRO AUGUSTO DOS SANTOS BRUM",
     "Apelação interposta pela UGF contra sentença condenatória em demanda de plano de saúde. UGF alega legalidade da conduta conforme normas da ANS, observância das cláusulas contratuais, ausência de abusividade e inexistência de dano moral indenizável."),

    ("5050728-42.2023.8.24.0023", "5ª Câmara de Direito Civil", "ANTONIO CARLOS JUNCKES DOS SANTOS", "Tratamento Médico-Hospitalar", "31/03/2026", "Apelado", "Apelação Cível", "LAURELINE CASAGRANDE DA GAMA",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF em demanda de cobertura de tratamento médico-hospitalar. UGF defende a manutenção da sentença que observou a taxatividade do rol da ANS (Tema 1.069/STJ) e as DUT aplicáveis."),

    ("5108305-76.2025.8.24.0000", "3ª Câmara de Direito Civil", "SAUL STEIL", "Fornecimento de Medicamentos", "09/04/2026", "Agravado", "Agravo de Instrumento", "MARTA PEREIRA DO AMARAL",
     "AI interposto pela parte adversa contra decisão que indeferiu tutela para fornecimento de medicamento. UGF sustenta a manutenção da decisão agravada com base na taxatividade do rol da ANS, ausência de registro ANVISA e não esgotamento de alternativas terapêuticas."),

    ("5003809-14.2025.8.24.0091", "3ª Câmara de Direito Civil", "ANDRÉ CARVALHO", "Planos de Saúde", "09/04/2026", "Apelante", "Apelação Cível", "ALTAMIRO MORAES MATOS",
     "Apelação interposta pela UGF contra sentença condenatória em demanda de plano de saúde. UGF alega observância das normas da ANS, legitimidade contratual da negativa, ausência de abusividade e inexistência de dano moral."),

    ("0300263-80.2019.8.24.0023", "2ª Câmara Esp. Enfrentamento de Acervos", "CLAUDIO VALDYR HELFENSTEIN", "Indenização por Dano Material", "09/04/2026", "Apelante", "Apelação Cível", "M M SERVICOS DE RADIOLOGIA LTDA",
     "Apelação interposta pela UGF contra sentença condenatória em indenização por danos materiais em demanda envolvendo prestador de serviços de saúde. UGF alega exercício regular de direito, ausência de ato ilícito e inexistência de nexo causal."),

    ("0304777-76.2019.8.24.0023", "2ª Câmara de Direito Civil", "JOAO DE NADAL", "Tratamento Médico-Hospitalar", "08/04/2026", "Apelado", "Apelação Cível", "ALDO COSENTINO",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF. UGF defende manutenção da sentença que reconheceu a legitimidade da negativa de cobertura para tratamento médico-hospitalar com base nas DUT da ANS e taxatividade do rol (Tema 1.069/STJ)."),

    ("5008441-52.2021.8.24.0082", "2ª Câmara de Direito Civil", "JOAO DE NADAL", "Planos de Saúde", "08/04/2026", "Apelante", "Apelação Cível", "GABRIEL DE SOUZA PIZA DUARTE",
     "Apelação interposta pela UGF contra sentença condenatória em demanda de plano de saúde envolvendo cobertura ou reajuste. UGF alega observância das normas regulatórias da ANS, legitimidade da conduta e ausência de abusividade contratual."),

    ("5099135-50.2021.8.24.0023", "2ª Câmara de Direito Civil", "JOAO DE NADAL", "Planos de Saúde", "08/04/2026", "Apelado", "Apelação Cível", "CATARINA SARDAGNA BERGMANN",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF. UGF defende manutenção da sentença que corretamente aplicou as normas contratuais e regulatórias da ANS, reconhecendo a legitimidade da conduta da operadora."),

    ("5102313-36.2023.8.24.0023", "2ª Câmara de Direito Civil", "BRIGITTE REMOR DE SOUZA MAY", "Tratamento Médico-Hospitalar", "08/04/2026", "Apelado", "Apelação Cível", "MARIA DE SOUZA MENDONCA",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF. UGF defende a manutenção da sentença que reconheceu a legitimidade da negativa de cobertura para tratamento médico-hospitalar com base nas DUT da ANS."),

    ("5072221-76.2025.8.24.0000", "2ª Câmara de Direito Civil", "BRIGITTE REMOR DE SOUZA MAY", "Tratamento Médico-Hospitalar", "08/04/2026", "Agravado", "Agravo de Instrumento", "ANNY LETICIA CHAVES PASTERNAK",
     "AI interposto pela parte adversa contra decisão que indeferiu tutela para cobertura de tratamento. UGF sustenta a manutenção da decisão agravada com base na taxatividade do rol da ANS, observância das DUT e ausência de urgência qualificada."),

    ("5108103-02.2025.8.24.0000", "2ª Câmara de Direito Civil", "BRIGITTE REMOR DE SOUZA MAY", "Tratamento Médico-Hospitalar", "08/04/2026", "Agravado", "Agravo de Instrumento", "DOMINIC FERNANDES GOMES",
     "AI interposto pela parte adversa contra decisão que indeferiu/limitou tutela para cobertura de tratamento médico-hospitalar. UGF sustenta a manutenção da decisão agravada com base nas DUT da ANS e taxatividade do rol (Tema 1.069/STJ)."),

    ("5004981-80.2021.8.24.0139", "2ª Câmara de Direito Civil", "MARCO AURELIO GHISI MACHADO", "Tratamento Médico-Hospitalar", "08/04/2026", "Apelado", "Apelação Cível", "GREICE DE MATTOS FRANZON",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF. UGF defende a manutenção integral da sentença que reconheceu a legitimidade da negativa de cobertura para tratamento médico-hospitalar."),

    ("0300434-54.2019.8.24.0082", "1ª Câmara Esp. Enfrentamento de Acervos", "ADRIANA LISBOA", "Indenização por Dano Material", "08/04/2026", "Apelado", "Apelação Cível", "CLAUDIA DE SOUZA MOREIRA PIERRI",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF que julgou improcedente pedido de indenização por danos materiais. UGF defende a manutenção da sentença que reconheceu ausência de ato ilícito e exercício regular de direito."),

    ("5001152-83.2025.8.24.0064", "8ª Câmara de Direito Civil", "EMANUEL SCHENKEL DO AMARAL E SILVA", "Planos de Saúde", "13/04/2026", "Apelado", "Apelação Cível", "PRISCILA DE ARAUJO MACHADO DE MOURA",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF em demanda de plano de saúde. UGF defende manutenção da sentença que observou corretamente as normas contratuais e regulatórias da ANS."),

    ("5075908-26.2024.8.24.0023", "8ª Câmara de Direito Civil", "EMANUEL SCHENKEL DO AMARAL E SILVA", "Planos de Saúde", "13/04/2026", "Apelado", "Apelação Cível", "AHMAD REZA BADIEI GAVARTI",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF em demanda de plano de saúde. UGF defende a manutenção da sentença que reconheceu a legitimidade da conduta da operadora conforme normas da ANS."),

    ("5008677-80.2026.8.24.0000", "5ª Câmara de Direito Civil", "MARCOS FEY PROBST", "Planos de Saúde", "07/04/2026", "Agravado", "Agravo de Instrumento", "SINDICATO DOS POLICIAIS FEDERAIS NO ESTADO DE SC",
     "AI interposto pela parte adversa (sindicato) contra decisão em demanda envolvendo plano de saúde coletivo. UGF sustenta a manutenção da decisão com base nas normas contratuais e regulatórias da ANS, observância do equilíbrio atuarial e princípio do mutualismo."),

    ("5093342-63.2025.8.24.0000", "4ª Câmara de Direito Comercial", "TULIO PINHEIRO", "Duplicata", "—", "Agravante", "Agravo de Instrumento", "SOFISA RECEBIVEIS FUNDO DE INVESTIMENTO",
     "AI interposto pela UGF em demanda envolvendo duplicata. UGF sustenta a legitimidade do título, comprovação da efetiva prestação dos serviços, exigibilidade do crédito e regularidade formal da duplicata mercantil."),

    ("5088618-16.2025.8.24.0000", "2ª Câmara de Direito Civil", "RUBENS SCHULZ", "Tratamento Médico-Hospitalar", "16/04/2026", "Agravante", "Agravo de Instrumento", "VERA LUCIA DA SILVA",
     "AI interposto pela UGF contra decisão que deferiu tutela de urgência para cobertura de tratamento médico-hospitalar. UGF alega taxatividade do rol da ANS (Tema 1.069/STJ), não preenchimento das DUT e ausência dos requisitos do art. 300 do CPC."),

    ("5009991-61.2026.8.24.0000", "2ª Câmara de Direito Civil", "JOAO DE NADAL", "Planos de Saúde", "16/04/2026", "Agravado", "Agravo de Instrumento", "JOAO CARLOS DOS SANTOS",
     "AI interposto pela parte adversa contra decisão favorável à UGF em demanda de plano de saúde. UGF sustenta manutenção da decisão agravada que observou corretamente as normas regulatórias da ANS."),

    ("5068885-63.2023.8.24.0023", "2ª Câmara de Direito Civil", "BRIGITTE REMOR DE SOUZA MAY", "Tratamento Médico-Hospitalar", "16/04/2026", "Apelado", "Apelação Cível", "MARIA LUIZA PEREIRA",
     "Apelação interposta pela parte adversa contra sentença favorável à UGF. UGF defende manutenção da sentença que reconheceu a legitimidade da negativa de cobertura para tratamento com base nas DUT da ANS e taxatividade do rol."),

    ("5001897-34.2023.8.24.0064", "2ª Câmara de Direito Civil", "BRIGITTE REMOR DE SOUZA MAY", "Tratamento Médico-Hospitalar", "16/04/2026", "Apelante", "Apelação Cível", "JOSE ANTONIO RODRIGUES",
     "Apelação interposta pela UGF contra sentença condenatória em obrigação de fazer e danos morais. UGF alega taxatividade do rol da ANS (Tema 1.069/STJ), legitimidade da negativa baseada nas DUT, necessidade de perícia e ausência de dano moral."),

    ("5098523-44.2023.8.24.0023", "4ª Câmara de Direito Civil", "SELSO DE OLIVEIRA", "Tratamento Médico-Hospitalar", "16/04/2026", "Apelante", "Apelação Cível", "ANA PAULA SILVA",
     "Apelação interposta pela UGF contra sentença condenatória em obrigação de fazer para cobertura de tratamento. UGF alega taxatividade do rol da ANS (Tema 1.069/STJ), não preenchimento das DUT e ausência de dano moral indenizável."),

    ("5044539-49.2025.8.24.0000", "4ª Câmara de Direito Civil", "LUIZ FELIPE SCHUCH", "Reajuste Contratual", "16/04/2026", "Agravante", "Agravo de Instrumento", "PEDRO HENRIQUE OLIVEIRA",
     "AI interposto pela UGF contra decisão envolvendo reajuste contratual de plano de saúde. UGF alega legalidade do reajuste autorizado pela ANS, observância do IDSS, liberdade contratual, equilíbrio atuarial e princípio do mutualismo."),
]

# Color fills for session urgency
urgent_fill = PatternFill('solid', fgColor='FFCCCC')  # Red - this week
soon_fill = PatternFill('solid', fgColor='FFF2CC')    # Yellow - next week
normal_fill = PatternFill('solid', fgColor='FFFFFF')   # White - later
judged_fill = PatternFill('solid', fgColor='D9D9D9')   # Gray - already judged

# Populate data
for idx, proc in enumerate(processes, 1):
    row = idx + 4
    ws.cell(row=row, column=1, value=idx).font = data_font
    ws.cell(row=row, column=1).alignment = center_align

    # CNJ, Câmara, Relator, Assunto, Data Sessão, Posição UGF, Tipo Recurso, Parte Adversa
    for col, val in enumerate(proc[:8], 2):
        cell = ws.cell(row=row, column=col, value=val)
        cell.font = data_font
        cell.alignment = wrap_align
        cell.border = thin_border

    # Column 1 border
    ws.cell(row=row, column=1).border = thin_border

    # Resumo column (J = 10)
    resumo = proc[8]
    ws.cell(row=row, column=10, value=resumo).font = data_font
    ws.cell(row=row, column=10).alignment = wrap_align
    ws.cell(row=row, column=10).border = thin_border

    # Observações column (K = 11)
    obs = ""
    date_str = proc[4]  # Data Sessão is now index 4
    if proc[0] == "5085257-88.2025.8.24.0000":
        obs = "JÁ JULGADO em 20/03/2026 - Provido por unanimidade"
    elif date_str == "24/03/2026":
        obs = "URGENTE - Sessão 24/03 (segunda-feira)"
    elif date_str in ("25/03/2026", "27/03/2026"):
        obs = "URGENTE - Sessão esta semana"
    elif date_str in ("30/03/2026", "31/03/2026"):
        obs = "Sessão próxima semana"
    elif date_str == "—":
        obs = "Data sessão a confirmar"
    ws.cell(row=row, column=11, value=obs).font = data_font
    ws.cell(row=row, column=11).alignment = wrap_align
    ws.cell(row=row, column=11).border = thin_border

    # Color coding
    fill = normal_fill
    if proc[0] == "5085257-88.2025.8.24.0000":
        fill = judged_fill
    elif date_str in ("24/03/2026", "25/03/2026", "27/03/2026"):
        fill = urgent_fill
    elif date_str in ("30/03/2026", "31/03/2026", "01/04/2026"):
        fill = soon_fill

    for col in range(1, 12):
        ws.cell(row=row, column=col).fill = fill

    ws.row_dimensions[row].height = 55

# Freeze panes
ws.freeze_panes = 'A5'

# Auto-filter
ws.auto_filter.ref = f'A4:K{4 + len(processes)}'

output_path = '/sessions/optimistic-practical-pascal/mnt/outputs/Pautas_Julgamento_UGF_2026.xlsx'
wb.save(output_path)
print(f'Planilha criada: {output_path}')
print(f'Total de processos: {len(processes)}')
