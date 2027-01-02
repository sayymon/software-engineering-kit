---
id: anti_corruption_layer
tipo: padrao
nome: Anti-Corruption Layer
aliases:
  - ACL
  - Camada anticorrupção
descricao: Camada de tradução entre o modelo de um sistema (legado ou externo) e o modelo do novo domínio, que impede que conceitos e esquemas externos vazem para o código novo.
fonte_ids:
  - azure_acl
  - book_richardson
exemplo: O adaptador converte o pedido do ERP legado em um agregado Pedido do novo domínio antes de qualquer regra de negócio.
quando_usar:
  - Integração com legado durante uma migração
  - Consumo de APIs de terceiros com modelo instável
  - Fronteira entre bounded contexts do DDD
quando_evitar:
  - Quando os dois modelos já são compatíveis
  - Integrações descartáveis de curtíssimo prazo
status: publicado
fontes:
  - id: azure_acl
    tipo: artigo
    titulo: Anti-corruption Layer pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[system_design_arquitetura|System design e arquitetura]]"
  - "[[frameworks_backend|Frameworks de backend]]"
familia: distribuido-arquitetura
subfamilia: Integração e borda
problema: Integrar com um sistema cujo modelo difere do seu contamina o domínio novo com nomes, formatos e regras alheios.
tradeoffs:
  - "Ganha: domínio protegido e trocas de fornecedor mais fáceis; paga: código de tradução para manter"
  - "Ganha: isolamento de mudanças externas; paga: latência e um componente a mais"
consequencias:
  - A ACL precisa de testes de contrato com o sistema externo
  - Combina com Strangler Fig em migrações
sinais:
  compensa:
    - "Nomes e códigos do sistema externo aparecem na regra de negócio"
    - "Uma mudança do fornecedor obrigou a mexer em várias partes"
    - "A troca do sistema externo está nos planos"
  nao_compensa:
    - "O modelo externo serve bem ao domínio"
    - "A integração será desligada em pouco tempo"
padroes:
  - "[[adapter|Adapter (GoF)]]"
  - "[[bounded_context|Contexto delimitado]]"
  - "[[arquitetura_hexagonal|Arquitetura Hexagonal]]"
  - "[[backend_for_frontend|Backend for Frontend]]"
  - "[[sidecar|Sidecar]]"
  - "[[strangler_fig|Strangler Fig]]"
casosDeUso:
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[entregar_produto_b2b|Software B2B (média empresa)]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Anti-Corruption Layer
<!-- padrao:gen -->

## A ideia
É um intérprete entre dois sistemas que falam línguas diferentes. O seu código continua na língua do seu negócio, e só o intérprete conhece a do outro.

```mermaid
flowchart TD
  N["Seu sistema: pedido pago"]:::bom -- "fala a sua língua" --> T["Camada que traduz"]:::foco
  T -- "fala a língua deles" --> L["Sistema antigo: STATUS 7, TP_DOC B"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Sem a camada, o "STATUS 7" se espalha pelas suas regras. Se o outro sistema mudar, você mexe em tudo.

## O que entra nela
- **Entra:** nomes, formatos, códigos, erros e a forma de chamar o outro sistema.
- **Não entra:** regra de negócio nem a ordem dos passos do processo.

## Erros comuns
- Traduzir pela metade: a resposta do outro sistema passa direto, com os nomes dele.
- Ignorar o que não tem tradução. Um código desconhecido deve falhar com aviso claro, e não virar um valor qualquer.
- Confiar no que chega. É uma fronteira: valide.
- Criar a camada quando os dois modelos já são parecidos.

## Para quem já tem experiência
- Pode ser um módulo no seu código ou um serviço separado. Comece pelo módulo: o serviço acrescenta demora e operação.
- Numa migração, diga desde já se ela é permanente ou sai junto com o sistema antigo.
- Teste a tradução com respostas reais do outro lado, guardadas sem dado pessoal.
- Na [[arquitetura_hexagonal|Arquitetura Hexagonal]], ela é um adaptador que também traduz o modelo.

A sigla ACL também é usada para [[access_control_list|Access Control List]], que trata de permissões e não tem relação com este padrão.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Conceito:** [[ddd_estrategico|DDD estratégico]], em que a camada é um dos tipos de relação entre contextos
