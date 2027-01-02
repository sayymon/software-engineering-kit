---
id: flyweight
tipo: padrao
nome: Flyweight
aliases: []
descricao: Compartilha partes comuns do estado entre muitos objetos para reduzir o uso de memória, separando estado intrínseco (compartilhado) de extrínseco (por contexto).
fonte_ids:
  - gof_flyweight
  - book_gof
exemplo: Um editor de texto guarda um objeto Glifo por caractere e o reutiliza em todas as posições, sem copiar a fonte.
quando_usar:
  - Grandes quantidades de objetos com estado repetido (caracteres, partículas, tiles)
  - Memória é o gargalo medido
  - Interning de strings e pools de objetos imutáveis
quando_evitar:
  - Quando o volume de objetos é pequeno
  - Quando o estado extrínseco é tão grande que anula o ganho
status: publicado
fontes:
  - id: gof_flyweight
    tipo: artigo
    titulo: Flyweight (refactoring.guru)
    link: https://refactoring.guru/design-patterns/flyweight
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_frontend_web|Frameworks de frontend web]]"
familia: gof
subfamilia: Estrutural
problema: Milhares ou milhões de objetos similares consomem memória demais por duplicar dados idênticos.
tradeoffs:
  - "Ganha: economia de memória; paga: complexidade para separar estados e custo de lookup"
  - "Ganha: menos pressão no GC; paga: objetos compartilhados precisam ser imutáveis"
consequencias:
  - A reserva de textos iguais, feita por muitas linguagens, é a aplicação mais comum
  - Só vale medir e aplicar quando o perfil de memória justificar
padroes:
  - "[[composite|Composite (GoF)]]"
  - "[[prototype|Prototype (GoF)]]"
  - "[[singleton|Singleton (GoF)]]"
casosDeUso:
  - "[[depuracao_e_correcao_de_bugs|Depuração e correção de bugs]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Flyweight
<!-- padrao:gen -->

## A ideia
Num mapa com um milhão de árvores, não guarde um milhão de desenhos iguais. Guarde **um** desenho de cada espécie, e em cada árvore só a posição.

```mermaid
flowchart TD
  A["Árvore 1: posição 10, 20"]:::base --> P["Pinheiro: desenho e cor"]:::foco
  B["Árvore 2: posição 35, 8"]:::base --> P
  C["Árvore 3: posição 50, 41"]:::base --> I["Ipê: desenho e cor"]:::foco
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
```

O que é igual é compartilhado. O que muda fica em cada um.

## Antes de usar, meça
É uma otimização de memória, e deixa o código mais difícil de entender. Só vale se a medição mostrar:
1. uma quantidade enorme de objetos;
2. muitos dados repetidos entre eles;
3. memória como problema de verdade.

## Erros comuns
- Aplicar por precaução.
- Permitir mudança na parte compartilhada. Altera um pinheiro, e todos mudam.
- Nunca soltar o que foi guardado. A economia vira vazamento.

## Qual escolher
- **Flyweight:** muitos usam **ao mesmo tempo** uma parte que não muda.
- **Reserva de objetos, como a de conexões:** cada um é usado por **um** de cada vez e depois devolvido. É outro padrão.
- **[[singleton|Singleton (GoF)]]:** existe um só, e ele pode mudar.

## Para quem já tem experiência
- Troca memória por processamento quando parte do contexto precisa ser recalculada.
- Muitas linguagens já compartilham textos iguais. Veja se o ganho já não está lá.
- Às vezes o melhor é mudar o formato dos dados, como colunas em vez de objetos.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
