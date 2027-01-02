---
id: bridge
tipo: padrao
nome: Bridge
aliases: []
descricao: Separa uma abstração da sua implementação em duas hierarquias independentes, que podem variar separadamente.
fonte_ids:
  - gof_bridge
  - book_gof
exemplo: Alerta e lembrete são tipos de aviso, e cada um pode sair por e-mail ou SMS sem uma classe para cada combinação.
quando_usar:
  - Duas dimensões independentes de variação
  - Trocar a implementação em tempo de execução
  - Evitar acoplamento permanente entre abstração e plataforma
quando_evitar:
  - Uma única dimensão de variação
  - Sistemas pequenos em que a indireção só complica
status: publicado
fontes:
  - id: gof_bridge
    tipo: artigo
    titulo: Bridge (refactoring.guru)
    link: https://refactoring.guru/design-patterns/bridge
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_desktop|Frameworks de desktop]]"
  - "[[frameworks_mobile|Frameworks de mobile]]"
familia: gof
subfamilia: Estrutural
problema: Combinar duas dimensões de variação por herança (por exemplo, forma e renderizador) multiplica classes de forma explosiva.
tradeoffs:
  - "Ganha: hierarquias que evoluem separadamente; paga: desenho inicial mais abstrato"
  - "Ganha: menos classes que a herança combinatória; paga: mais indireção entre os objetos"
consequencias:
  - Em geral, o desenho com interfaces e composição já produz um Bridge naturalmente
  - Drivers de banco e de renderização são exemplos clássicos
padroes:
  - "[[abstract_factory|Abstract Factory (GoF)]]"
  - "[[adapter|Adapter (GoF)]]"
  - "[[strategy|Strategy (GoF)]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Bridge
<!-- padrao:gen -->

## A ideia
Quando duas coisas variam ao mesmo tempo, separe-as em duas listas e ligue uma à outra, em vez de criar uma classe para cada combinação.

```mermaid
flowchart TD
  A["Aviso: alerta"]:::base
  B["Aviso: lembrete"]:::base
  E["Canal: e-mail"]:::bom
  S["Canal: SMS"]:::bom
  A --> E
  A --> S
  B --> E
  B --> S
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Com 3 tipos de aviso e 4 canais, são 7 peças em vez de 12. Um canal novo é uma peça só.

## Como saber se é o caso
Olhe os nomes das classes. "AlertaPorEmail", "AlertaPorSms" e "LembretePorEmail" mostram duas ideias no mesmo nome. Cada ideia vira uma lista.

## Erros comuns
- Separar o que não varia de forma independente. Se cada tipo só funciona com um canal, não há o que ligar.
- Interface do canal feita sob medida para um deles. O próximo não cabe.
- Aplicar numa classe coesa, que tem uma variação só.

## Qual escolher
- **Bridge:** duas dimensões variam, e você as separa de propósito.
- **[[strategy|Strategy (GoF)]]:** um comportamento varia. A estrutura é quase igual; a intenção é outra.
- **[[adapter|Adapter (GoF)]]:** as peças já existem e não se encaixam.

## Para quem já tem experiência
- Costuma aparecer sozinho quando você prefere composição a herança. O nome ajuda a explicar o motivo.
- Diferenças reais entre canais, como limite de tamanho, precisam aparecer na interface. Esconder gera surpresa.
- Uma terceira dimensão vira uma terceira lista.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
