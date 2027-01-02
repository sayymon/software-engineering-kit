---
id: interpreter
tipo: padrao
nome: Interpreter
aliases:
  - Interpretador
descricao: Define uma representação para a gramática de uma linguagem simples e um interpretador que avalia sentenças nessa linguagem.
fonte_ids:
  - gof_interpreter
  - book_gof
exemplo: Um filtro de busca como idade > 30 E cidade = "SP" vira uma árvore de expressões avaliada sobre cada registro.
quando_usar:
  - Linguagens de regras, filtros e expressões simples
  - DSLs internas de pequena gramática
  - Avaliação de consultas ou expressões configuráveis
quando_evitar:
  - Gramáticas complexas, em que geradores de parser são mais adequados
  - Quando regras simples cabem em configuração declarativa
status: publicado
fontes:
  - id: gof_interpreter
    tipo: artigo
    titulo: Interpreter pattern (Wikipedia)
    link: https://en.wikipedia.org/wiki/Interpreter_pattern
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[validacao_schemas|Validação e schemas]]"
familia: gof
subfamilia: Comportamental
problema: Problemas recorrentes que podem ser descritos por uma pequena linguagem (regras, filtros, expressões) ficam rígidos se codificados à mão.
tradeoffs:
  - "Ganha: gramática extensível por classes; paga: cada regra vira uma classe e gramáticas grandes ficam difíceis de manter"
  - "Ganha: avaliação desacoplada da sintaxe; paga: desempenho inferior a soluções compiladas"
consequencias:
  - Filtros de busca e regras de negócio configuráveis são os usos mais comuns
  - Composite costuma representar a árvore sintática
padroes:
  - "[[composite|Composite (GoF)]]"
  - "[[strategy|Strategy (GoF)]]"
  - "[[visitor|Visitor (GoF)]]"
casosDeUso:
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[analise_de_dados_e_bi|Análise de dados e BI]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Interpreter
<!-- padrao:gen -->

## A ideia
Uma regra escrita em texto vira uma árvore de pedacinhos, e cada pedacinho sabe responder a sua parte.

```mermaid
flowchart TD
  R["Regra: idade maior que 30 E cidade igual a Recife"]:::base --> E["E: as duas precisam valer"]:::foco
  E --> A["Idade maior que 30?"]:::bom
  E --> B["Cidade igual a Recife?"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Assim, a pessoa do negócio muda a regra sem esperar uma publicação do sistema.

## Você precisa disto?
Provavelmente não. Antes, tente nesta ordem:
1. uma lista de opções na configuração;
2. uma tabela de decisão;
3. uma linguagem de regras que já existe.

Crie a sua só se ela for pequena e couber em poucos tipos de pedaço.

## Erros comuns
- Executar o texto da pessoa como código do sistema. É porta aberta para ataque; leia e aceite só o que você conhece. Veja [[injection|Injeção]].
- Começar pequena e crescer até virar uma linguagem de programação sem ferramentas.
- Erro sem explicação. Diga onde está o problema na regra.
- Não pôr limite de tamanho e de tempo. Uma regra enorme para o serviço.

## Qual escolher
- **Interpreter:** as regras mudam e são combinadas por quem usa.
- **[[strategy|Strategy (GoF)]]:** poucas regras, escritas no código.
- **[[visitor|Visitor (GoF)]]:** a árvore já existe, e você quer operações novas sobre ela.

## Para quem já tem experiência
- O padrão trata da avaliação da árvore. Ler o texto e montá-la é outro trabalho, com ferramentas próprias.
- A árvore é um [[composite|Composite (GoF)]]. Serve também para explicar o resultado: mostre qual pedaço negou.
- Regra editável é código em produção: versão, teste, revisão e volta.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
