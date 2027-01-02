---
id: proxy
tipo: padrao
nome: Proxy
aliases: []
descricao: Fornece um substituto ou representante de outro objeto que controla o acesso a ele (lazy loading, cache, controle de acesso, chamada remota).
fonte_ids:
  - gof_proxy
  - book_gof
exemplo: Um objeto no lugar do serviço abre a transação antes de repassar a chamada e a confirma depois.
quando_usar:
  - Lazy loading de objetos caros
  - Controle de acesso, cache e logging transparentes
  - Representante local de um serviço remoto
quando_evitar:
  - Quando o acesso direto é suficiente
  - Quando a indireção esconde custos de rede que o cliente deveria enxergar
status: publicado
fontes:
  - id: gof_proxy
    tipo: artigo
    titulo: Proxy (refactoring.guru)
    link: https://refactoring.guru/design-patterns/proxy
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[orm_acesso_dados|ORM e acesso a dados]]"
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
familia: gof
subfamilia: Estrutural
problema: É preciso controlar ou adiar o acesso a um objeto (caro, remoto ou protegido) sem que o cliente perceba a diferença.
tradeoffs:
  - "Ganha: acesso controlado sem alterar o objeto real; paga: latência e complexidade adicionais"
  - "Ganha: o cliente ignora detalhes do acesso; paga: mais uma camada para percorrer ao investigar um erro"
consequencias:
  - Frameworks geram proxies dinâmicos para transações, segurança e cache
  - O proxy de rede, como o de um service mesh, aplica a mesma ideia fora do processo
padroes:
  - "[[adapter|Adapter (GoF)]]"
  - "[[decorator|Decorator (GoF)]]"
  - "[[service_mesh|Service Mesh]]"
  - "[[sidecar|Sidecar]]"
casosDeUso:
  - "[[revisao_de_codigo|Revisão de código]]"
  - "[[depuracao_e_correcao_de_bugs|Depuração e correção de bugs]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Proxy
<!-- padrao:gen -->

## A ideia
Um objeto fica na frente de outro, com a mesma interface, e decide o que fazer antes de repassar a chamada: conferir permissão, guardar o resultado ou adiar a criação.

```mermaid
flowchart TD
  Q["Quem chama pede o relatório"]:::base --> X{"Proxy: tem permissão?"}:::foco
  X -- "não" --> N["Recusa"]:::ruim
  X -- "sim" --> R["Objeto real gera o relatório"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Quem chama faz o pedido do mesmo jeito, com ou sem o intermediário.

## Erros comuns
- Esconder uma chamada de rede atrás do que parece um método comum. Quem usa não espera lentidão nem falha.
- Guardar resultado que depende de quem pediu sem incluir a pessoa na chave.
- Conferir a permissão só no intermediário e deixar o objeto real acessível por outro caminho.

## Qual escolher
- **Proxy:** mesma interface, controla o acesso.
- **[[decorator|Decorator (GoF)]]:** mesma interface, acrescenta comportamento, e quem usa monta as camadas.
- **[[adapter|Adapter (GoF)]]:** muda a interface.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
