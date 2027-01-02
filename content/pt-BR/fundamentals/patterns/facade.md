---
id: facade
tipo: padrao
nome: Facade
aliases: []
descricao: Oferece uma interface simples para um subsistema complexo, escondendo suas partes e dependências.
fonte_ids:
  - gof_facade
  - book_gof
exemplo: A fachada do pedido coordena estoque, pagamento e notificação por trás de uma única chamada.
quando_usar:
  - Simplificar o uso de bibliotecas ou subsistemas complexos
  - Definir uma fronteira clara entre camadas
  - Reduzir dependências do cliente
quando_evitar:
  - Quando o cliente precisa de acesso fino às partes
  - Quando a fachada vira um deus-objeto com toda a lógica
status: publicado
fontes:
  - id: gof_facade
    tipo: artigo
    titulo: Facade (refactoring.guru)
    link: https://refactoring.guru/design-patterns/facade
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[clientes_http_api|Clientes HTTP e API]]"
familia: gof
subfamilia: Estrutural
problema: O cliente precisa orquestrar muitas classes de um subsistema para tarefas comuns, e fica acoplado aos detalhes internos.
tradeoffs:
  - "Ganha: API simples e menos acoplamento; paga: risco de a fachada inchar e centralizar demais"
  - "Ganha: o subsistema evolui por trás da fachada; paga: funcionalidades avançadas podem ficar inacessíveis"
consequencias:
  - Serviços de aplicação em camadas e SDKs de alto nível são fachadas
padroes:
  - "[[adapter|Adapter (GoF)]]"
  - "[[arquitetura_em_camadas|Arquitetura em Camadas]]"
  - "[[mediator|Mediator (GoF)]]"
  - "[[singleton|Singleton (GoF)]]"
casosDeUso:
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[documentacao_de_software|Documentação de software]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Facade
<!-- padrao:gen -->

## A ideia
É o botão "ver filme" do controle: por trás, ele liga a TV, baixa a luz e escolhe a entrada. Você aperta um só.

```mermaid
flowchart TD
  T["Tela: finalizar pedido"]:::base --> F["Fachada do pedido"]:::foco
  F --> E["Reserva estoque"]:::bom
  F --> P["Cobra"]:::bom
  F --> N["Avisa por e-mail"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

A tela conhece uma entrada, e não três peças nem a ordem delas.

## Erros comuns
- Virar a classe que faz tudo. Crie uma fachada por assunto, e não uma para o sistema inteiro.
- Pôr nela a regra de negócio. Ela chama quem sabe.
- Esconder a falha. Se a cobrança passou e o aviso falhou, quem chama precisa saber.
- Proibir o acesso às peças. Quem precisa do caso raro pode usá-las direto.

## Qual escolher
- **Facade:** simplifica um conjunto. As peças não sabem que ela existe.
- **[[mediator|Mediator (GoF)]]:** coordena peças que o conhecem e falam por ele.
- **[[adapter|Adapter (GoF)]]:** converte uma interface, em geral de um objeto só.
- **[[api_gateway|API Gateway]]:** a mesma ideia entre sistemas, pela rede.

## Para quem já tem experiência
- É um bom primeiro passo para mexer em código antigo: ponha a fachada, mude quem chama e só depois arrume o que está atrás.
- Entre módulos, serve de porta de entrada pública. Verifique no build que ninguém passa por fora.
- Várias gravações atrás de uma chamada não viram uma transação. Decida o que fazer quando a segunda falha.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
