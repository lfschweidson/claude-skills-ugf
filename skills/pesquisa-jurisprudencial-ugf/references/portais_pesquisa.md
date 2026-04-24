# Portais de Pesquisa — Navegação via Chrome MCP

## Sumário

1. [STJ — Jurisprudência Unificada](#stj)
2. [TJSC — Jurisprudência 2º Grau](#tjsc)
3. [Jusbrasil — Complemento](#jusbrasil)
4. [Regras Gerais do Chrome MCP](#regras-chrome-mcp)

---

## STJ — Jurisprudência Unificada {#stj}

**URL:** https://scon.stj.jus.br/SCON/

### Navegação:

1. Acessar a página de pesquisa de jurisprudência do STJ
2. No campo de pesquisa livre, inserir a query construída pelo método de 4 camadas
3. Filtrar:
   - Tipo: Acórdãos (prioridade) + Decisões Monocráticas (complementar)
   - Período: últimos 36 meses (ajustável)
   - Órgão julgador: Segunda Seção, 3ª Turma, 4ª Turma (direito privado)

### JavaScript para pesquisa:

```javascript
(async () => {
    const searchField = document.querySelector('#pesquisaLivre') ||
                        document.querySelector('textarea[name="livre"]') ||
                        document.querySelector('input[name="livre"]');
    if (!searchField) return 'Campo de pesquisa nao encontrado';

    searchField.value = 'QUERY_AQUI';
    searchField.dispatchEvent(new Event('input', { bubbles: true }));

    const submitBtn = document.querySelector('input[type="submit"]') ||
                      document.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.click();

    return 'Query submetida ao STJ';
})()
```

### Extração de resultados:

```javascript
(async () => {
    await new Promise(r => setTimeout(r, 3000));
    const results = [];
    const items = document.querySelectorAll('.documento, .resultado, [class*="juris"]');

    for (let i = 0; i < Math.min(items.length, 15); i++) {
        const text = items[i].textContent.trim().substring(0, 800);
        results.push('---ITEM ' + (i+1) + '---\n' + text);
    }

    if (results.length === 0) {
        const bodyText = document.body.textContent.substring(0, 2000);
        return 'Sem resultados estruturados. Texto da pagina: ' + bodyText;
    }

    return results.join('\n\n');
})()
```

### Prioridades no STJ:

- Acórdãos da 2ª Seção, 3ª e 4ª Turmas (competência para saúde suplementar)
- Temas repetitivos: 990, 1.069
- Informativos de Jurisprudência
- Pesquisa Pronta (temas consolidados)
- Julgados paradigmáticos ainda válidos, mesmo antigos

### Dados a extrair por julgado:

- Classe e número (REsp, AgInt, AREsp, etc.)
- Órgão julgador e Relator
- Data do julgamento
- Ementa completa
- Trechos do voto do relator (quando acessível no inteiro teor)
- Resultado: provido / não provido / parcialmente provido

---

## TJSC — Jurisprudência 2º Grau {#tjsc}

**URL:** https://busca.tjsc.jus.br/jurisprudencia/

### Navegação:

1. Acessar o portal de busca de jurisprudência do TJSC
2. Inserir a query no campo de pesquisa
3. Filtrar:
   - Tipo: Acórdão
   - Câmaras: priorizar Câmaras de Direito Civil (1ª a 6ª) e Câmaras Especiais
   - Período: últimos 24 meses (prioridade últimos 12 meses)
   - Busca em: inteiro teor

### JavaScript para pesquisa:

```javascript
(async () => {
    const searchField = document.querySelector('#q') ||
                        document.querySelector('input[name="q"]') ||
                        document.querySelector('input[type="search"]') ||
                        document.querySelector('input[type="text"]');
    if (!searchField) return 'Campo de pesquisa nao encontrado';

    searchField.value = 'QUERY_AQUI';
    searchField.dispatchEvent(new Event('input', { bubbles: true }));

    const form = searchField.closest('form');
    if (form) form.submit();
    else {
        const btn = document.querySelector('button[type="submit"]') ||
                    document.querySelector('input[type="submit"]');
        if (btn) btn.click();
    }

    return 'Query submetida ao TJSC';
})()
```

### Extração de resultados:

```javascript
(async () => {
    await new Promise(r => setTimeout(r, 3000));
    const results = [];
    const items = document.querySelectorAll('.result-item, .resultado, .jurisprudencia-item, article');

    for (let i = 0; i < Math.min(items.length, 15); i++) {
        const text = items[i].textContent.trim().substring(0, 800);
        results.push('---ITEM ' + (i+1) + '---\n' + text);
    }

    if (results.length === 0) {
        const bodyText = document.body.textContent.substring(0, 3000);
        return 'Texto da pagina: ' + bodyText;
    }

    return results.join('\n\n');
})()
```

### Prioridades no TJSC:

- Acórdãos das Câmaras de Direito Civil (1ª a 6ª)
- Câmaras Especiais de Enfrentamento de Acervos
- Julgados com improcedência ou reforma de sentença pró-consumidor
- Julgados que reconheçam observância da ANS / DUT
- Decisões que neguem cobertura fora do rol por ausência de requisitos ADI 7265

### Dados a extrair por julgado:

- Número do acórdão / apelação / agravo
- Câmara julgadora
- Relator(a)
- Data do julgamento
- Ementa
- Trechos do voto (quando no inteiro teor)
- Resultado: provimento / desprovimento / parcial

### Tendências locais a mapear:

- Câmaras com maior receptividade à tese pró-operadora
- Expressões decisórias recorrentes
- Padrões de votação em temas específicos

---

## Jusbrasil — Complemento {#jusbrasil}

**URL:** https://www.jusbrasil.com.br/jurisprudencia/

O Jusbrasil é fonte **complementar**, nunca âncora principal. Usar para ampliar variações terminológicas, localizar caminhos argumentativos e captar vocabulário jurisprudencial recorrente.

### Navegação:

1. Acessar Jusbrasil jurisprudência
2. Buscar com termos-chave entre aspas
3. Filtrar por tribunal (TJSC, STJ) e período

### Classificação dos achados:

| Categoria | Descrição |
|-----------|-----------|
| Reforço retórico | Linguagem útil para fortalecer argumentação |
| Analogia | Raciocínio exportável de outro tribunal/caso |
| Tendência | Repetição de fórmulas decisórias |
| Insuficiente sozinho | Precisa confirmação em base oficial |

**Sempre que um achado do Jusbrasil parecer útil**, tratá-lo como pista de pesquisa e buscar confirmação no portal oficial (STJ ou TJSC).

---

## Regras Gerais do Chrome MCP {#regras-chrome-mcp}

### Retorno de dados:
- Retornar **apenas strings simples** nos resultados JavaScript
- **Nunca** retornar URLs, cookies, query strings ou dados base64
- Limitar cada retorno a ~3000 caracteres para evitar truncamento

### Navegação:
- Aguardar carregamento completo antes de extrair (usar `setTimeout` ou verificação)
- Se uma página não carregar, tentar novamente uma vez antes de registrar falha
- Usar `navigate` para ir a URLs; usar `javascript_tool` para executar scripts na página

### Extração em lotes:
- Se houver mais de 15 resultados, extrair em lotes de 10-15
- Para páginas longas, rolar (scroll) antes de extrair

### Sessões e captchas:
- Portais podem exigir captcha — se bloqueado, registrar e pular
- Se encontrar erro de "muitas requisições", aguardar 30 segundos antes de retomar
