---
id: bounded_context
tipo: padrao
nome: Contexto delimitado
aliases:
  - Bounded context
descricao: "Fronteira explícita dentro da qual um modelo e a sua linguagem valem, com um dono e um contrato para quem está fora."
exemplo: "Em Suporte, cliente é quem abriu o chamado; em Cobrança, é quem paga a fatura. Cada contexto tem a sua classe Cliente, ligada pelo mesmo identificador."
quando_usar:
  - "A mesma palavra tem regras diferentes em áreas diferentes"
  - "Mais de um time altera o mesmo modelo"
  - "Preparação para dividir um sistema em módulos ou serviços"
quando_evitar:
  - "Um time, um vocabulário e poucas regras"
  - "Divisão feita só para ter mais serviços"
status: publicado
fonte_ids:
  - fowler_bounded_context
  - azure_analise_de_dominio
fontes:
  - id: fowler_bounded_context
    tipo: artigo
    titulo: "Bounded Context (Martin Fowler)"
    link: https://martinfowler.com/bliki/BoundedContext.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: azure_analise_de_dominio
    tipo: artigo
    titulo: "Domain analysis for microservices (Azure Architecture Center)"
    link: https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[system_design_arquitetura|System design e arquitetura]]"
familia: distribuido-arquitetura
subfamilia: Estrutura
problema: "Um modelo único para o negócio inteiro acumula exceções: cada área puxa o conceito para o seu lado, e toda mudança vira negociação."
tradeoffs:
  - "Ganha: cada área evolui o seu modelo sem pedir licença; paga: conceitos parecidos existem em mais de um lugar"
  - "Ganha: linguagem clara dentro da fronteira; paga: tradução e contrato entre os contextos"
consequencias:
  - "A integração passa a ser por contrato, e não por tabela ou classe em comum"
  - "O dado compartilhado fica com um dono, e os outros guardam só o que precisam"
  - "Fronteira errada custa caro depois que vira serviço: vale testar antes dentro de um só sistema"
sinais:
  compensa:
    - Dois times mudam a mesma classe ou tabela por motivos diferentes
    - A equipe pergunta "qual cliente?" ou "qual pedido?" nas conversas
    - O mesmo registro tem campos que só uma das áreas preenche
  nao_compensa:
    - Toda mudança de regra atravessa os dois lados da fronteira
    - As pessoas do negócio não reconhecem a divisão
    - Um lado precisa chamar o outro para responder quase tudo
padroes:
  - "[[anti_corruption_layer|Anti-Corruption Layer]]"
  - "[[database_per_service|Database per Service]]"
  - "[[microservices|Microservices]]"
  - "[[monolito_modular|Monolito Modular]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Contexto delimitado
<!-- padrao:gen -->

## A ideia
A mesma palavra quer dizer coisas diferentes em áreas diferentes. Em vez de forçar uma definição única, trace uma fronteira: dentro dela, cada palavra tem um só significado.

```mermaid
flowchart TD
  subgraph S["Suporte"]
    A["Cliente: quem abriu o chamado"]:::base
  end
  subgraph C["Cobrança"]
    B["Cliente: quem paga a fatura"]:::base
  end
  A -- "mesmo identificador" --- B
  style S fill:transparent,stroke:#8a94a6,stroke-dasharray:4 3,color:#8a94a6
  style C fill:transparent,stroke:#8a94a6,stroke-dasharray:4 3,color:#8a94a6
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
```

A fronteira é de significado, e não de infraestrutura. Um contexto pode ser um módulo dentro de um sistema só.

## Como encontrar uma fronteira
1. Converse com quem trabalha em cada área e anote as palavras que usam.
2. Marque as que mudam de sentido. "Qual cliente?" é o melhor sinal.
3. Veja quem decide sobre cada regra. Dono diferente costuma ser contexto diferente.
4. Desenhe os contextos e o que passa de um para o outro.

## Sinais de fronteira errada
- Uma mudança simples exige alterar e publicar dois contextos juntos.
- Um contexto precisa do banco do outro para trabalhar.
- Os dois lados trocam quase o modelo inteiro em cada mensagem.
- Ninguém sabe dizer quem é o dono de um dado.

## Para quem já tem experiência
- Contexto não é sinônimo de microsserviço. Um serviço não deve atravessar contextos, mas um contexto pode ter vários serviços.
- Registre a relação entre eles: quem fornece, quem consome e quem negocia. Às vezes a melhor relação é nenhuma.
- Para se proteger do modelo do outro lado, use uma [[anti_corruption_layer|Anti-Corruption Layer]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Conceito:** [[ddd_estrategico|DDD estratégico]] traz os tipos de subdomínio e o mapa de contextos.
