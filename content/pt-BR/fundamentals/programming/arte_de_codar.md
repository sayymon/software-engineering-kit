---
id: arte_de_codar
tipo: abordagem
nome: "A arte de codar"
descricao: "Programar é entender um problema, montar um passo a passo sem ambiguidade e escrevê-lo numa língua que o computador executa. Este é o mapa para começar."
exemplo: "\"Avise quem está com a conta atrasada\" vira: para cada conta, se venceu e não foi paga, mande um aviso."
quando_usar:
  - "Se você nunca programou, ou aprendeu copiando e quer entender a base"
  - "Ao revisar código feito por IA: é preciso saber ler para saber se está certo"
quando_evitar:
  - "Como lista para decorar: escolha um problema pequeno seu e volte aqui quando travar"
status: publicado
fonte_ids:
  - cs50_algoritmos
  - htdp_prefacio
fontes:
  - id: cs50_algoritmos
    tipo: artigo
    titulo: "Week 0, Computer Science and Problem Solving (CS50, Harvard)"
    link: https://cs50.harvard.edu/x/notes/0/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: htdp_prefacio
    tipo: artigo
    titulo: "How to Design Programs, Preface"
    link: https://htdp.org/2024-11-6/Book/part_preface.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - programacao
---
# A arte de codar

## A ideia
Você explica uma receita a alguém que **nunca cozinhou e obedece ao pé da letra**. "Sal a gosto" não serve. Programar é isso: pensar até a receita não deixar dúvida, e só então escrevê-la. **A parte difícil é pensar, e não digitar.**

```mermaid
flowchart TD
  P["Problema, em palavras"]:::base --> A["Algoritmo: o passo a passo"]:::foco
  A --> C["Código: o passo a passo numa linguagem"]:::base
  C --> M["O computador executa"]:::base
  M --> Q{"O resultado é o esperado?"}:::foco
  Q -- "sim" --> B["Resolvido"]:::bom
  Q -- "não" --> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## As seis peças de qualquer linguagem
Mudam as palavras, e as peças são as mesmas. Em ordem de estudo:

1. [[logica_de_programacao|Lógica]]: quebrar o problema em passos.
2. [[variaveis_e_tipos|Variáveis e tipos]]: guardar informação com um nome.
3. [[operadores_e_expressoes|Operadores]]: calcular e comparar.
4. [[decisoes_e_repeticoes|Decisões e repetições]]: escolher um caminho, ou repetir.
5. [[funcoes|Funções]]: dar nome a um pedaço e usar de novo.
6. Coleções: listas e mapas, para guardar muitos itens. Veja [[tabela_hash|Tabela hash]].

## As peças juntas
Um exemplo em português, que não é de nenhuma linguagem:

```text
função total_atrasado(contas)
  total = 0
  para cada conta em contas
    se conta.venceu e não conta.paga
      total = total + conta.valor
  devolver total
```

Tente ler em voz alta. Se fez sentido, você acabou de ler código.

## Depois das peças
- Como o texto vira ação na máquina: [[do_codigo_a_maquina|Do código à máquina]].
- Por que existem tantas linguagens: [[linguagens_de_programacao|Tipos de linguagem]].
- O que roda na página: [[linguagens_do_navegador|Linguagens do navegador]].
- O que roda num sensor ou num motor: [[programacao_embarcada|Programação embarcada]].

## Por onde começar hoje
1. Escolha um problema de dez minutos, como dividir a conta do jantar.
2. Escreva os passos em português.
3. Faça no papel, com números de verdade.
4. Passe para uma linguagem. **Qualquer uma serve para aprender a pensar.**
5. Rode, quebre, leia o erro e conserte.

## Erros comuns
- Trocar de linguagem toda semana. A segunda é fácil quando a primeira ficou firme.
- Começar pelo framework, sem as peças. Quando algo falha, não dá para saber de quem é a culpa.
- Aceitar o código da IA sem conseguir explicar cada linha.
- Achar que quem programa bem não erra. Erra, e acha o erro rápido.

## Para quem já tem experiência
- Código é lido muito mais vezes do que é escrito. Nome bom e função curta pagam mais que esperteza.
- Escreva primeiro o exemplo de entrada e saída. Ele mostra o que você ainda não entendeu, e já é o teste.
- Com IA escrevendo, sobra para você a parte que sempre foi a mais cara: dizer o que é certo e conferir.

## Comece pela lógica
A primeira peça é a [[logica_de_programacao|Lógica de programação]].

Relacionado: [[depuracao_sistematica|Depuração sistemática]], [[teoria_de_testes|Teoria de testes]] e [[principios_de_design|Princípios de design de software]].
