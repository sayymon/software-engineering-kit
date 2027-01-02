---
id: decisoes_e_repeticoes
tipo: abordagem
nome: "Decisões e repetições"
descricao: "Como o programa escolhe um caminho (se, senão) e como repete um trabalho (laço, ou loop) sem você escrever a mesma linha mil vezes."
exemplo: "Para cada aluno, se a nota é 7 ou mais, mostre \"aprovado\"; senão, mostre \"recuperação\". Serve para 3 alunos ou 3 mil."
quando_usar:
  - "Quando o que fazer depende de uma condição"
  - "Quando a mesma coisa vale para muitos itens"
quando_evitar:
  - "Para repetir à mão o que a linguagem já faz pronto, como somar ou filtrar uma lista"
status: publicado
fonte_ids:
  - mdn_decisoes
  - mdn_lacos
  - controle_de_fluxo
fontes:
  - id: mdn_decisoes
    tipo: artigo
    titulo: "Making decisions in your code: conditionals (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_lacos
    tipo: artigo
    titulo: "Looping code (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Loops
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: controle_de_fluxo
    tipo: artigo
    titulo: "More Control Flow Tools (Python Tutorial)"
    link: https://docs.python.org/3/tutorial/controlflow.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - programacao
---
# Decisões e repetições

## A ideia
**Decisão** é a bifurcação na estrada: só um lado é percorrido. **Repetição** é dar voltas na quadra: você continua **até que algo mande parar**.

```mermaid
flowchart TD
  I["Começo"]:::base --> Q{"Ainda há aluno?"}:::foco
  Q -- "sim" --> N{"Nota 7 ou mais?"}:::foco
  N -- "sim" --> A["Aprovado"]:::bom
  N -- "não" --> R["Recuperação"]:::base
  A --> Q
  R --> Q
  Q -- "não" --> F["Fim"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Decidir
```text
se nota >= 7
  mostrar "aprovado"
senão se nota >= 5
  mostrar "recuperação"
senão
  mostrar "reprovado"
```

A ordem importa: o primeiro que valer ganha, e os outros nem são olhados.

## Repetir
- **Para cada:** uma vez por item da lista. É o mais comum e o mais seguro.
- **Conte de 1 a 10:** quando você sabe quantas vezes.
- **Enquanto:** repete até uma condição mudar. Quando você **não** sabe quantas vezes.

```text
tentativas = 0
enquanto senha errada e tentativas < 3
  pedir senha
  tentativas = tentativas + 1
```

Sempre confira duas coisas: **o que faz parar**, e **se cada volta chega mais perto disso**.

## Sair antes da hora
- **Parar** (break): achei o que procurava, encerre o laço.
- **Pular** (continue): este item não interessa, vá para o próximo.

## Erros comuns
- **Laço infinito:** a condição nunca muda. O programa trava.
- **Errar por um:** uma volta a mais, ou a menos. Lembre que muitas linguagens contam a partir do zero.
- Mudar a lista enquanto passa por ela.
- `se` dentro de `se` dentro de `se`. Ninguém acompanha.

## Para quem já tem experiência
- Trate primeiro o que dá errado e saia. O caminho principal fica sem recuo.
- Muitos `senão se` sobre o mesmo valor pedem uma tabela: valor de um lado, ação do outro.
- Laço dentro de laço multiplica. Mil por mil já é um milhão. Um [[tabela_hash|mapa]] costuma trocar o laço de dentro.
- Consulta ao banco ou chamada de rede dentro do laço é o defeito de desempenho mais comum. Busque tudo de uma vez.
- Prefira filtrar, transformar e somar quando a linguagem oferece. Diz **o que** você quer, e não **como** andar.

## Próximo passo
O trecho ficou útil? Dê um nome a ele: [[funcoes|Funções]].

Relacionado: [[operadores_e_expressoes|Operadores e expressões]], [[logica_de_programacao|Lógica de programação]] e [[analise_de_complexidade|Análise de complexidade]].
