---
id: monolito_modular
tipo: padrao
nome: Monolito Modular
aliases:
  - Modular Monolith
descricao: Uma única unidade de deploy dividida em módulos com fronteiras explícitas e baixo acoplamento, cada um com sua API interna e, idealmente, seus próprios dados.
fonte_ids:
  - fowler_monolith_first
  - book_richardson
  - fowler_microservices
exemplo: Um aplicativo com módulos de pedidos, estoque e cobrança que só se comunicam por interfaces e eventos internos.
quando_usar:
  - Produtos novos ou em evolução rápida com um time pequeno ou médio
  - Ponto de partida antes de extrair microsserviços
  - Organizações sem estrutura para operar muitos serviços
quando_evitar:
  - Times grandes que precisam de deploy e escala independentes por módulo
  - Módulos com requisitos de runtime radicalmente diferentes
status: publicado
fontes: []
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[system_design_arquitetura|System design e arquitetura]]"
  - "[[frameworks_testes|Frameworks de testes]]"
familia: distribuido-arquitetura
subfamilia: Estilo arquitetural
problema: Monolitos sem fronteiras viram uma bola de lama, e microsserviços cedo demais trazem complexidade distribuída antes de o domínio estar entendido.
tradeoffs:
  - "Ganha: simplicidade operacional e refatoração barata; paga: disciplina para manter as fronteiras sem a ajuda da rede"
  - "Ganha: extrair um serviço depois fica viável, se as fronteiras forem respeitadas; paga: deploy e escala continuam atrelados ao conjunto"
consequencias:
  - Regras de dependência entre módulos precisam de testes automatizados
  - Evite compartilhar tabelas entre módulos
sinais:
  compensa:
    - "Um a poucos times trabalham no mesmo sistema"
    - "As fronteiras ainda estão sendo descobertas"
    - "O custo de operar vários serviços não se paga hoje"
  nao_compensa:
    - "Os módulos já precisam de publicação ou escala independentes"
    - "Nada no build impede um módulo de acessar o interno do outro"
padroes:
  - "[[arquitetura_em_camadas|Arquitetura em Camadas]]"
  - "[[arquitetura_hexagonal|Arquitetura Hexagonal]]"
  - "[[clean_architecture|Clean Architecture]]"
  - "[[microservices|Microservices]]"
  - "[[strangler_fig|Strangler Fig]]"
casosDeUso:
  - "[[lancar_produto_saas_com_pouca_equipe|Lançar um produto SaaS com pouca equipe]]"
  - "[[entregar_produto_b2b|Software B2B (média empresa)]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Monolito Modular
<!-- padrao:gen -->

## A ideia
É um sistema só, publicado de uma vez, mas arrumado por dentro em partes com porta de entrada. Pedidos não mexe nas tabelas de Estoque: pede ao módulo Estoque.

```mermaid
flowchart TD
  subgraph S["Uma publicação só"]
    direction TB
    P["Módulo Pedidos"]:::foco -- "pede pela entrada" --> E["Módulo Estoque"]:::foco
    P --> TP[("Tabelas de Pedidos")]:::bom
    E --> TE[("Tabelas de Estoque")]:::bom
  end
  style S fill:transparent,stroke:#8a94a6,stroke-dasharray:4 3,color:#8a94a6
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Se você está começando
Comece por aqui. Chamar uma função é mais simples do que chamar outro serviço pela rede, e mover uma fronteira errada custa pouco enquanto tudo está no mesmo lugar.

1. Crie uma pasta por assunto do negócio: `pedidos`, `estoque`, `cobranca`.
2. Em cada uma, escolha um arquivo de entrada. Os outros módulos só importam dele.
3. Dê a cada módulo as suas tabelas.
4. Faça a verificação do projeto falhar quando alguém importar o interior de outro módulo.

## Erros comuns
- Pastas separadas com todas as tabelas compartilhadas. O acoplamento continua, só mudou de lugar.
- Um módulo `comum` que cresce até conter a regra de todos.
- Dividir por camada técnica (telas, serviços, banco) e chamar isso de módulo.

## Para quem já tem experiência
- **Módulo bom facilita a extração, e não a garante.** O próprio autor de "Monolith First" diz ter poucos relatos de divisão que funcionou e trata o conselho como provisório.
- Extraia quando houver motivo medido, como ritmo de publicação ou carga muito diferente, e comece pela borda, com [[strangler_fig|Strangler Fig]].
- Uma transação que cruza dois módulos mostra uma fronteira a rever. Se virarem serviços, ela vai exigir uma [[saga_orquestrada|saga]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
