---
id: logica_de_programacao
tipo: abordagem
nome: "Lógica de programação"
descricao: "Transformar um problema em passos pequenos, na ordem certa, que qualquer pessoa ou máquina consegue seguir sem adivinhar nada."
exemplo: "Para achar o produto mais barato: guarde o primeiro preço, passe por todos e troque o guardado sempre que aparecer um menor."
quando_usar:
  - "Antes de escrever qualquer código"
  - "Quando você sabe a linguagem e mesmo assim trava diante do problema"
quando_evitar:
  - "Para planejar tudo nos mínimos detalhes: escreva os passos, teste e ajuste"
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
# Lógica de programação

## A ideia
Montar um móvel pede três tipos de instrução: **faça isto e depois aquilo**, **se sobrar parafuso, confira**, e **repita nas quatro pernas**. Todo programa, do mais simples ao maior, é feito dessas três.

```mermaid
flowchart TD
  S["Sequência: um passo depois do outro"]:::base --> D{"Decisão: a condição vale?"}:::foco
  D -- "sim" --> A["Faz uma coisa"]:::base
  D -- "não" --> B["Faz outra"]:::base
  A --> R{"Repetição: ainda há itens?"}:::foco
  B --> R
  R -- "sim" --> D
  R -- "não" --> F["Fim"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Como sair do problema e chegar aos passos
1. **Repita o problema com as suas palavras.** Não conseguiu? Falta informação.
2. **Entrada e saída.** O que eu recebo? O que preciso entregar?
3. **Resolva um caso à mão.** Com números de verdade, no papel.
4. **Repare no que você fez.** Cada coisa que a sua mão fez é um passo.
5. **Escreva os passos em português.** Isso se chama pseudocódigo.
6. **Teste com casos chatos:** nenhum item, um só, valores iguais.

## Um exemplo inteiro
Problema: achar o menor preço de uma lista.

```text
menor = primeiro preço da lista
para cada preço da lista
  se preço < menor
    menor = preço
mostrar menor
```

Agora siga com o dedo, para a lista 30, 12, 25:

| Preço | É menor? | `menor` |
|---|---|---|
| 30 | não | 30 |
| 12 | sim | 12 |
| 25 | não | 12 |

Essa tabela se chama **teste de mesa**. É o jeito mais barato de achar um erro.

E se a lista estiver vazia? Não há primeiro preço. Você acabou de achar um defeito antes de ele existir.

## Erros comuns
- Abrir o editor antes de saber os passos.
- Passos vagos: "processar os dados". Processar como?
- Esquecer o vazio, o zero e o último.
- Tentar resolver tudo de uma vez. Resolva uma versão menor do problema e cresça.

## Para quem já tem experiência
- Diga o que é sempre verdade a cada volta: "`menor` é o menor dos que já vi". Essa frase prova o laço e acha erros de borda.
- Travou? Mude a representação do dado. Com a estrutura certa, metade das decisões some.
- Separe o que decide do que faz. Regra sem acesso a banco nem tela é fácil de testar.
- Só depois de certo pergunte se é rápido: [[analise_de_complexidade|Análise de complexidade]].

## Próximo passo
Os passos precisam guardar informação: [[variaveis_e_tipos|Variáveis e tipos]].

Relacionado: [[arte_de_codar|A arte de codar]], [[decisoes_e_repeticoes|Decisões e repetições]] e [[busca_linear|Busca linear]].
