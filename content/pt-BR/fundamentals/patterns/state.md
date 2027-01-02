---
id: state
tipo: padrao
nome: State
aliases:
  - Estado
descricao: Permite que um objeto altere seu comportamento quando seu estado interno muda, delegando o comportamento a objetos que representam cada estado.
fonte_ids:
  - gof_state
  - book_gof
exemplo: Um Pedido muda de Criado para Pago, Enviado e Entregue, e cada estado aceita apenas as transições válidas.
quando_usar:
  - Objetos com ciclo de vida e transições (pedido, pagamento, conexão)
  - Máquinas de estados finitos
  - Substituir ifs e switches repetidos por estado
quando_evitar:
  - Poucos estados com transições triviais
  - Quando uma tabela de transições declarativa expressa melhor
status: publicado
fontes:
  - id: gof_state
    tipo: artigo
    titulo: State (refactoring.guru)
    link: https://refactoring.guru/design-patterns/state
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[orquestracao_workflows_sagas|Orquestração de workflows e sagas]]"
  - "[[estado_dados_cliente|Estado e dados no cliente]]"
familia: gof
subfamilia: Comportamental
problema: Condicionais gigantes sobre o estado de um objeto espalham a mesma lógica por vários métodos e dificultam novos estados.
tradeoffs:
  - "Ganha: cada estado em uma classe e transições explícitas; paga: mais classes para fluxos pequenos"
  - "Ganha: novos estados sem alterar os existentes; paga: transições espalhadas podem ficar difíceis de ver em conjunto"
consequencias:
  - Orquestradores de workflow aplicam máquinas de estado em escala de serviços
  - Uma saga orquestrada é uma máquina de estado que coordena vários serviços
padroes:
  - "[[memento|Memento (GoF)]]"
  - "[[saga_orquestrada|SAGA Orquestrada]]"
  - "[[strategy|Strategy (GoF)]]"
casosDeUso:
  - "[[automacao_de_processos|Automação de processos]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# State
<!-- padrao:gen -->

## A ideia
O pedido se comporta de um jeito em cada fase. Em vez de perguntar a fase em todo lugar, cada fase sabe o que aceita e para onde vai.

```mermaid
flowchart TD
  A["Criado: aceita pagar e cancelar"]:::foco -- "pagar" --> B["Pago: aceita enviar e estornar"]:::foco
  B -- "enviar" --> C["Enviado: aceita confirmar entrega"]:::foco
  A -- "cancelar" --> X["Cancelado: não aceita nada"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Tentou enviar um pedido que não foi pago? A fase "Criado" recusa.

## Comece pelo desenho
Antes do código, liste as fases e as setas. Para cada fase, pergunte: "o que **não** pode acontecer aqui?". Só esse desenho já evita muitos defeitos.

## Erros comuns
- Representar a fase com vários campos de sim ou não. "Pago" e "cancelado" ao mesmo tempo vira possível.
- Criar uma classe por fase para três fases simples. Uma tabela de transições é mais fácil de ler.
- Ignorar o pedido inválido em silêncio. Recuse com aviso.
- Dois processos mudando a fase ao mesmo tempo. Grave só se a fase ainda for a esperada.

## Qual escolher
- **State:** o objeto muda de fase sozinho, e uma fase leva a outra.
- **[[strategy|Strategy (GoF)]]:** quem chama escolhe, e as opções não se conhecem.
- **Tabela de transições:** o que muda é só quais setas existem, e não o comportamento.

## Para quem já tem experiência
- Registre cada mudança com quem, quando e por quê. É o histórico que o suporte vai pedir.
- Separe a fase do efeito: grave a mudança e dispare o aviso depois, com [[transactional_outbox|Transactional Outbox]].
- Entre serviços, a mesma ideia aparece na [[saga_orquestrada|SAGA Orquestrada]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
