# Método de Pesquisa em 5 Camadas

Toda busca jurisprudencial deve ser estruturada combinando 5 camadas para maximizar a relevância dos resultados e eliminar ruído.

## Camada 1 — Universo Material

Termos que identificam o campo jurídico. Usar ao menos um:

```
"plano de saúde" | "saúde suplementar" | operadora | "cooperativa médica" | "cooperativa de trabalho médico"
```

## Camada 2 — Subtese

O tema específico da pesquisa. Exemplos:

| Tema | Termos de busca |
|------|----------------|
| Rol da ANS | "rol da ANS", "rol de procedimentos", "cobertura obrigatória" |
| Cobertura fora do rol | "cobertura fora do rol", "fora do rol", "extra-rol" |
| DUT | "diretriz de utilização", DUT, "diretrizes de utilização" |
| OPME | OPME, "órtese", "prótese", "material especial" |
| Cirurgia robótica | "cirurgia robótica", "cirurgia assistida por robô", "técnica robótica" |
| Medicamento off-label | "off label", "off-label", "medicamento fora", "uso off label" |
| Home care | "home care", "internação domiciliar", "assistência domiciliar" |
| Terapias seriadas | "terapia ABA", "fonoaudiologia", "terapia ocupacional", "psicoterapia" |
| Reembolso | "reembolso", "livre escolha", "rede credenciada" |
| Taxatividade | "taxatividade", "taxatividade mitigada", "exemplificativo" |
| ADI 7265 | "ADI 7265", "requisitos cumulativos", "cobertura excepcional" |
| Alternativa terapêutica | "alternativa terapêutica", "substituto terapêutico", "procedimento equivalente" |
| Evidência científica | "evidência científica", "evidência de alto nível", "comprovação científica" |

## Camada 3 — Âncora Normativa/Regulatória

Referência legal que sustenta a tese. Usar ao menos uma quando possível:

```
"Lei 9.656" | ANS | "resolução normativa" | DUT | "rol da ANS" | "ADI 7265" | "Tema 1069" | "Tema 990" | Anvisa
```

## Camada 4 — Resultado Pretendido

O desfecho favorável à operadora. Combinar com a busca para filtrar precedentes úteis:

```
improcedência | reforma | "ausência de abusividade" | "inexistência de cobertura obrigatória" |
"não obrigatoriedade" | "revogação da tutela" | "não preenchimento" | "ausência dos pressupostos" |
"ausência dos requisitos" | "exercício regular de direito" | "conformidade" | "observância" |
"ausência de comprovação cumulativa" | "não preenchimento dos requisitos da ADI 7265"
```

## Camada 5 — Exclusão de Ruído

Termos a excluir para evitar resultados irrelevantes:

```
NOT (SUS OR "erro médico" OR "responsabilidade hospitalar" OR odontológico OR "responsabilidade civil genérica")
```

## Construção da Query Final

A lógica-base de pesquisa combina as 5 camadas:

```
(CAMADA 1) AND (CAMADA 2) AND (CAMADA 3) AND (CAMADA 4) NOT (CAMADA 5)
```

**Exemplo prático — Medicamento off-label:**

```
("plano de saúde" OR operadora) AND ("off label" OR "medicamento fora") AND ("ANS" OR "Lei 9.656" OR Anvisa OR "Tema 990") AND (improcedência OR reforma OR "ausência de abusividade" OR "não preenchimento") NOT (SUS OR "erro médico" OR odontológico)
```

## Adaptação por Portal

Cada portal tem sintaxe diferente. Adaptar a query:

- **STJ (SCON):** aceita operadores AND, OR, NOT, aspas. Campo "Pesquisa Livre" no inteiro teor.
- **TJSC:** aceita aspas e operadores booleanos no campo de busca livre. Filtrar por câmara e período.
- **Jusbrasil:** busca textual simples. Usar frases entre aspas. Filtrar por tribunal e data.

## Variações Estratégicas

Se a query principal retornar poucos resultados, experimentar em ordem:

1. Remover a Camada 4 (resultado) e filtrar manualmente
2. Ampliar sinônimos na Camada 2
3. Trocar a Camada 3 por referência mais genérica
4. Buscar pelo número de um precedente paradigmático conhecido e localizar julgados que o citam
5. Substituir a Camada 4 por termos do resultado oposto (para localizar precedentes adversos a serem distinguidos)
6. Combinar Camada 2 com "alternativa terapêutica" ou "substituto" para localizar precedentes sobre existência de cobertura equivalente no rol
