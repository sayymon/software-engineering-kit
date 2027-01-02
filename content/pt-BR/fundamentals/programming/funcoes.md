---
id: funcoes
tipo: abordagem
nome: "Funções"
descricao: "Um pedaço de código com nome, que recebe valores, faz um trabalho e devolve um resultado, para usar quantas vezes quiser."
exemplo: "calcular_frete(cep, peso) é usada no carrinho, na página do produto e no e-mail. Mudou a regra, muda um lugar só."
quando_usar:
  - "Quando o mesmo trecho aparece pela segunda ou terceira vez"
  - "Quando um trecho merece um nome que explique o que ele faz"
quando_evitar:
  - "Para juntar trechos parecidos por acaso, que vão mudar por motivos diferentes"
status: publicado
fonte_ids:
  - mdn_funcoes
  - controle_de_fluxo
fontes:
  - id: mdn_funcoes
    tipo: artigo
    titulo: "Functions: reusable blocks of code (MDN)"
    link: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions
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
# Funções

## A ideia
Uma máquina de suco: você põe a **fruta**, ela **trabalha** e sai o **suco**. Você não precisa saber como ela é por dentro. Precisa saber **o que entra e o que sai**.

```mermaid
flowchart TD
  E["Entra: preço 100 e desconto 10%"]:::base --> F["Função: aplicar_desconto"]:::foco
  F --> S["Sai: 90"]:::bom
  S --> U["Quem chamou usa o resultado"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## As partes
```text
função aplicar_desconto(preco, percentual)
  devolver preco - preco * percentual / 100

total = aplicar_desconto(100, 10)
```

- **Nome:** um verbo que diz o que faz.
- **Parâmetros:** `preco` e `percentual`, o que ela espera receber.
- **Argumentos:** `100` e `10`, o que você mandou desta vez.
- **Retorno:** o valor que volta para quem chamou.

**Criar** a função não a executa. Ela só roda quando alguém a **chama**.

## O que acontece lá dentro fica lá dentro
Uma variável criada na função só existe nela. Isso se chama **escopo**, e é uma boa notícia: duas funções podem usar o nome `total` sem uma atrapalhar a outra.

## Passo a passo para criar uma boa função
1. Escreva em uma frase o que ela faz. Precisou de "e"? Talvez sejam duas.
2. Dê o nome a partir da frase.
3. Receba tudo de que precisa pelos parâmetros.
4. Devolva o resultado, em vez de só mostrar na tela.
5. Teste com um valor comum, um limite e um inválido.

## Erros comuns
- Esquecer de devolver. Quem chamou recebe vazio.
- Mostrar na tela em vez de devolver. Ninguém consegue usar o resultado depois.
- Mudar variáveis de fora sem avisar.
- Oito parâmetros na fila. Ninguém lembra a ordem.
- Um "verdadeiro" solto na chamada: `enviar(pedido, verdadeiro)`. Verdadeiro o quê?

## Para quem já tem experiência
- Função **pura** devolve sempre o mesmo para a mesma entrada e não mexe em nada fora. Concentre a regra nelas e deixe banco e rede na borda.
- Uma função pode ser guardada numa variável e passada a outra. É a base dos eventos e do "filtre por esta regra".
- **Recursão** é a função chamar a si mesma. Precisa de um caso que pare, e cada chamada ocupa memória da pilha.
- Duplicar duas vezes é mais barato que a abstração errada. Espere o terceiro caso para ver o que é igual de verdade.

## Próximo passo
Você já tem as peças. Veja como a máquina as executa: [[do_codigo_a_maquina|Do código à máquina]].

Relacionado: [[decisoes_e_repeticoes|Decisões e repetições]], [[modularidade|Modularidade]], [[acoplamento_e_coesao|Acoplamento e coesão]] e [[tratamento_de_erros|Tratamento de erros]].
