---
id: middleware
tipo: padrao
nome: Middleware
aliases:
  - Middleware HTTP
  - Intermediário de requisição
descricao: Componente que intercepta, transforma, permite ou encaminha uma requisição dentro de um pipeline antes ou depois do tratador principal.
fonte_ids:
  - middleware_md
exemplo: Um pipeline executa middleware de rastreamento, autenticação e autorização antes de chegar à regra de negócio.
quando_usar:
  - Aplicar preocupações transversais em pontos consistentes do pipeline
  - Integrar autenticação, autorização, observabilidade e validação à entrada de uma aplicação
  - Encadear etapas que podem interromper ou encaminhar uma requisição
quando_evitar:
  - Colocar regra de negócio específica em uma camada transversal
  - Esconder a política de autorização em uma cadeia difícil de observar ou testar
status: publicado
fontes:
  - id: middleware_md
    tipo: artigo
    titulo: Middleware
    link: https://developer.mozilla.org/en-US/docs/Glossary/Middleware
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[autenticacao_autorizacao_libs|Autenticação e autorização]]"
familia: distribuido-arquitetura
subfamilia: Integração e borda
problema: Preocupações transversais precisam ser aplicadas de forma consistente sem duplicar a mesma lógica em cada endpoint.
tradeoffs:
  - "Ganha: composição e reaproveitamento no pipeline; paga: ordem e efeitos implícitos podem dificultar o diagnóstico"
  - "Ganha: ponto central de enforcement; paga: uma falha ou configuração incorreta pode afetar muitas rotas"
consequencias:
  - A ordem dos middlewares faz parte do contrato e deve ser testada
  - Middleware aplica uma decisão de política, mas não define sozinho RBAC, ABAC ou ACL
padroes:
  - "[[chain_of_responsibility|Chain of Responsibility]]"
  - "[[rbac|RBAC]]"
  - "[[abac|ABAC]]"
  - "[[access_control_list|Access Control List (ACL)]]"
casosDeUso:
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[seguranca_de_codigo_e_dependencias|Segurança de código e dependências]]"
variacoes: []
dataVerificacao: 2027-01-01
tags:
  - padrao
  - seguranca
guia_ids:
  - tec_middleware
---
# Middleware
<!-- padrao:gen -->

## A ideia
São as etapas entre a porta e a mesa. Todo pedido passa por elas, e cada uma pode deixar seguir, mudar algo ou barrar.

```mermaid
flowchart TD
  R["Chega o pedido"]:::base --> I["Dá um número de rastreio"]:::base --> A{"Sabe quem é?"}:::foco
  A -- "não" --> N["Recusa aqui mesmo"]:::ruim
  A -- "sim" --> H["Regra de negócio"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

A regra de negócio não repete essas verificações. Elas ficam num lugar só.

## A ordem importa
1. Rastreio e registro, para enxergar inclusive o que foi recusado.
2. Limites de tamanho e de quantidade, antes de gastar trabalho.
3. Quem é a pessoa.
4. O que ela pode fazer.
5. A regra de negócio.

## Erros comuns
- Pôr uma rota antes da autenticação sem perceber. Teste que cada rota recusa quem não se identificou.
- Regra de negócio na etapa. Ela vale para todas as rotas, e ninguém a procura ali.
- Conferir só o papel. Saber se a pessoa pode ver **este** pedido exige olhar o pedido, já na regra.
- Etapa lenta. O custo cai em todas as chamadas.

## Qual escolher
- **Middleware:** dentro de um serviço, para todas as rotas.
- **[[api_gateway|API Gateway]]:** antes de vários serviços.
- **[[decorator|Decorator (GoF)]]:** em volta de um objeto ou função, e não da entrada inteira.

## Para quem já tem experiência
- É uma aplicação de [[chain_of_responsibility|Chain of Responsibility (GoF)]] à entrada do serviço. Não é um dos 23 padrões do livro GoF.
- Ele aplica a decisão de acesso, mas não a define. O modelo é [[rbac|RBAC]], [[abac|ABAC]] ou [[access_control_list|ACL]].
- "Middleware" também é o nome antigo do software que liga sistemas, como filas. Confirme de qual se fala.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
