---
id: modularidade
tipo: abordagem
nome: "Modularidade"
descricao: "Dividir o sistema em partes que escondem uma decisão cada, para que essa decisão possa mudar sem mexer no resto."
exemplo: "Só o módulo de pagamento sabe qual é o provedor. Trocar de provedor muda esse módulo, e o resto da loja nem percebe."
quando_usar:
  - "Ao começar um sistema ou uma parte grande dele"
  - "Quando duas pessoas não conseguem trabalhar sem esbarrar uma na outra"
quando_evitar:
  - "Num script curto, lido inteiro em um minuto"
status: publicado
fonte_ids:
  - parnas_modulos
  - ousterhout_aula_modulos
fontes:
  - id: parnas_modulos
    tipo: artigo
    titulo: "On the Criteria To Be Used in Decomposing Systems into Modules (D. L. Parnas, 1972)"
    link: https://wstomv.win.tue.nl/edu/2ip30/references/criteria_for_modularization.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ousterhout_aula_modulos
    tipo: artigo
    titulo: "CS 190, Modular Design (notas de aula de John Ousterhout)"
    link: https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=modularDesign
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - design
  - arquitetura
---
# Modularidade

## A ideia
A tomada da parede não conta se a energia vem de uma usina ou de um painel solar. Você só conhece os furos. Um bom módulo é assim: **mostra pouco e esconde uma decisão que pode mudar**.

```mermaid
flowchart TD
  L["Carrinho"]:::base --> I["Cobrar este valor"]:::bom
  A["Assinatura"]:::base --> I
  I --> S["Escondido: qual provedor, repetição, formato do erro"]:::foco
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Para dividir, não pergunte "qual é o passo 1, 2, 3?". Pergunte **"o que pode mudar?"** e dê um módulo para cada resposta.

## Passo a passo
1. Liste as decisões difíceis ou que podem mudar: provedor, formato de arquivo, regra de preço, forma de guardar.
2. Crie uma parte para cada uma. Só ela conhece aquela decisão.
3. Escreva o que os outros podem pedir a essa parte, sem contar como ela faz.
4. Teste a divisão: imagine a decisão mudando. Se outra parte também precisa mudar, algo vazou.

## Por que não dividir pela ordem dos passos
"Ler, calcular, gravar" parece natural. Mas as três partes precisam conhecer o formato do dado, e mudar o formato mexe nas três. A ordem em que as coisas acontecem raramente é uma boa fronteira.

## Sinais de que a fronteira funciona
- Dá para explicar a parte em uma frase, sem "e também".
- Dá para testá-la sem ligar o sistema inteiro.
- Quem usa nunca precisou abrir o código dela.

## Erros comuns
- Criar muitas partes minúsculas. Cada uma cobra o preço de ser aprendida.
- Deixar a decisão escapar pela interface, como um erro que traz o nome do banco de dados.
- Achar que módulo precisa ser um serviço separado. Uma pasta com uma porta de entrada clara já é um módulo.

## Para quem já tem experiência
- Compare o tamanho da interface com o que ela esconde. Interface grande com pouco dentro é custo sem retorno.
- Módulos limpos e dependências em níveis são qualidades diferentes. Você pode ter uma sem a outra, então confira as duas.
- Torne a fronteira verificável: uma regra automática que recusa importação proibida vale mais que um desenho.
- Só separe em serviços depois que a fronteira se provou dentro do mesmo programa. Mudar de ideia ali é barato.

## Próximo passo
Quer ver isso num sistema inteiro? Siga para [[monolito_modular|Monolito modular]].

Relacionado: [[acoplamento_e_coesao|Acoplamento e coesão]], [[bounded_context|Contexto delimitado]] e [[arquitetura_hexagonal|Arquitetura hexagonal]].
