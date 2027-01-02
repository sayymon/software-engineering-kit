---
id: operadores_e_expressoes
tipo: abordagem
nome: "Operadores e expressões"
descricao: "Os símbolos que calculam, comparam e combinam valores. Uma expressão é qualquer trecho que, no fim, vira um valor."
exemplo: "idade >= 18 e tem_ingresso vira verdadeiro ou falso, e esse resultado decide se a pessoa entra."
quando_usar:
  - "Ao escrever uma conta, uma comparação ou uma condição"
  - "Quando a conta dá um valor estranho, como 0,30000000000000004"
quando_evitar:
  - "Para pôr toda a regra numa linha só: divida e dê nome às partes"
status: publicado
fonte_ids:
  - expressoes_python
  - ponto_flutuante
fontes:
  - id: expressoes_python
    tipo: artigo
    titulo: "Expressions (Python Language Reference)"
    link: https://docs.python.org/3/reference/expressions.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ponto_flutuante
    tipo: artigo
    titulo: "Floating-Point Arithmetic: Issues and Limitations (Python Tutorial)"
    link: https://docs.python.org/3/tutorial/floatingpoint.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - programacao
---
# Operadores e expressões

## A ideia
Uma calculadora tem teclas de conta. A linguagem tem essas e mais duas famílias: as que **perguntam** (é maior? é igual?) e as que **juntam respostas** (isto **e** aquilo).

```mermaid
flowchart TD
  A["idade é 20"]:::base --> C1{"idade >= 18"}:::foco
  B["tem ingresso"]:::base --> C2["verdadeiro"]:::bom
  C1 --> V["verdadeiro"]:::bom
  V --> E{"Os dois valem?"}:::foco
  C2 --> E
  E --> R["Pode entrar"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## As três famílias
- **Conta:** `+` soma, `-` subtrai, `*` multiplica, `/` divide, `%` dá o resto da divisão.
- **Comparação:** `==` igual, `!=` diferente, `<`, `>`, `<=`, `>=`. A resposta é sempre verdadeiro ou falso.
- **Lógica:** **e** exige as duas coisas, **ou** aceita uma delas, **não** inverte.

O resto é mais útil do que parece. `numero % 2 == 0` diz se é par.

## Um igual ou dois?
`=` **guarda** um valor. `==` **pergunta** se são iguais. Trocar um pelo outro é dos erros mais antigos da profissão.

## Quem é calculado primeiro
`2 + 3 * 4` dá 14, porque a multiplicação vem antes. Na lógica, em geral **e** vem antes de **ou**. Não decore: **use parênteses**. Eles são de graça e ajudam quem lê.

## Por que 0,1 + 0,2 não dá 0,3
O computador guarda números em base 2. Nela, 0,1 é como um terço na nossa: não termina nunca. Ele guarda o mais perto que consegue, e a sobra aparece: 0,30000000000000004.

Para **dinheiro**, guarde centavos como inteiro, ou use um tipo decimal.

## Erros comuns
- `=` no lugar de `==`.
- `se idade > 18 ou 21`. A máquina entende `(idade > 18) ou (21)`. Escreva a comparação inteira dos dois lados.
- Esquecer que, em algumas linguagens, `7 / 2` entre inteiros dá 3.
- Dividir sem pensar no zero.

## Para quem já tem experiência
- **e** e **ou** costumam parar assim que a resposta está decidida. Por isso `existe(x) e x.valor > 0` é seguro, e a ordem importa.
- Não compare números com vírgula por igualdade. Veja se a diferença é menor que uma margem.
- Inteiro tem tamanho. Ao passar do limite, pode dar a volta e virar negativo, sem avisar.
- Negar uma condição composta troca o operador: não (A e B) é o mesmo que (não A) ou (não B).
- Dê nome à condição: `pode_entrar`. A linha do `se` passa a ser lida como frase.

## Próximo passo
Use o verdadeiro ou falso para escolher um caminho: [[decisoes_e_repeticoes|Decisões e repetições]].

Relacionado: [[variaveis_e_tipos|Variáveis e tipos]] e [[logica_de_programacao|Lógica de programação]].
