---
id: variaveis_e_tipos
tipo: abordagem
nome: "Variáveis e tipos"
descricao: "Variável é um nome para um valor que o programa guarda. O tipo diz o que aquele valor é e o que dá para fazer com ele."
exemplo: "\"2\" + \"2\" dá \"22\", e 2 + 2 dá 4. O símbolo é o mesmo, e o tipo muda tudo."
quando_usar:
  - "Sempre que o programa precisa lembrar de algo"
  - "Quando uma conta sai errada ou aparece erro de tipo"
quando_evitar:
  - "Para guardar o que dá para calcular na hora: dois lugares com o mesmo dado acabam discordando"
status: publicado
fonte_ids:
  - mdn_variaveis
  - mdn_tipos_de_dados
  - mdn_tipagem_estatica
  - mdn_tipagem_dinamica
fontes:
  - id: mdn_variaveis
    tipo: artigo
    titulo: "Storing the information you need: Variables (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_tipos_de_dados
    tipo: artigo
    titulo: "JavaScript data types and data structures (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_tipagem_estatica
    tipo: artigo
    titulo: "Static typing (MDN Glossary)"
    link: https://developer.mozilla.org/en-US/docs/Glossary/Static_typing
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: mdn_tipagem_dinamica
    tipo: artigo
    titulo: "Dynamic typing (MDN Glossary)"
    link: https://developer.mozilla.org/en-US/docs/Glossary/Dynamic_typing
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - programacao
---
# Variáveis e tipos

## A ideia
Uma caixa com **etiqueta**. A etiqueta é o **nome**, o que está dentro é o **valor**, e o formato da caixa é o **tipo**: numa caixa de ovos não cabe suco.

```mermaid
flowchart TD
  N["Nome: idade"]:::base --> V["Valor: 30"]:::foco
  V --> T{"Tipo: número"}:::foco
  T -- "somar 1" --> B["31"]:::bom
  T -- "pôr em maiúsculas" --> X["Não faz sentido"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Os tipos que existem em quase toda linguagem
- **Número inteiro:** 30. Para contar.
- **Número com vírgula:** 19,90. Para medir.
- **Texto:** "Ana". Sempre entre aspas.
- **Verdadeiro ou falso:** pago, ou não pago. Chama-se **booleano**.
- **Vazio:** ainda não tem valor. Costuma se chamar **nulo**.
- **Lista:** vários valores em ordem.
- **Registro:** vários valores com nome, como uma ficha de cliente.

## O sinal de igual engana
```text
idade = 30
idade = idade + 1
```

Na matemática, a segunda linha seria absurda. Aqui, `=` quer dizer **"guarde"**: pegue o valor de idade, some 1 e guarde de volta. Agora idade é 31.

## Variável e constante
Variável pode mudar. **Constante** não muda depois de criada. Comece pela constante e só troque quando precisar: menos coisas mudando é menos coisa para acompanhar.

## Quem confere o tipo, e quando
- **Tipagem estática:** antes de rodar. O erro aparece enquanto você escreve.
- **Tipagem dinâmica:** durante a execução. Escreve-se mais rápido, e o erro aparece quando aquela linha roda.

## Erros comuns
- Nomes como `x`, `dado2` e `temp`. Escreva `dias_de_atraso`.
- Somar um número que veio de um formulário sem converter. Ele chegou como texto.
- Usar algo vazio como se tivesse valor.
- Guardar telefone ou CEP como número. Os zeros da esquerda somem. Se você não faz conta com aquilo, é texto.

## Para quem já tem experiência
- Atribuir uma lista pode copiar só a **referência**. Duas variáveis passam a apontar para a mesma lista, e mudar uma muda a "outra".
- "Estática" e "forte" são coisas diferentes. Uma diz **quando** confere, e a outra, **quanto** converte sem avisar.
- Dê tipo próprio ao que tem regra: dinheiro, e-mail, identificador. Trocar um pelo outro passa a ser erro, e não surpresa.
- Represente a ausência de forma explícita, em vez de usar zero ou texto vazio como código secreto.

## Próximo passo
Com os valores guardados, faça algo com eles: [[operadores_e_expressoes|Operadores e expressões]].

Relacionado: [[logica_de_programacao|Lógica de programação]], [[processo_e_memoria|Processo e memória]] e [[linguagens_de_programacao|Tipos de linguagem]].
