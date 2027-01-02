---
id: cqrs
tipo: padrao
nome: CQRS
aliases:
  - Command Query Responsibility Segregation
descricao: Separa o modelo de escrita (comandos que mudam estado) do modelo de leitura (consultas), permitindo que cada lado use estrutura e escala próprias. Os dois podem ficar no mesmo banco ou em bancos separados.
fonte_ids:
  - ms_cqrs
  - fowler_cqrs
  - azure_cqrs
exemplo: Comandos gravam o pedido em tabelas normalizadas, e a tela de listagem lê de uma projeção já no formato dela.
quando_usar:
  - Leituras muito mais frequentes que escritas, ou com formatos distintos do modelo de domínio
  - Domínios com regras de escrita ricas e telas de consulta agregadas
  - Combinação com Event Sourcing para projeções
quando_evitar:
  - "A maioria dos sistemas: o padrão acrescenta complexidade e risco, e só vale em partes do domínio que ganham com ele"
  - CRUD simples, em que o modelo único resolve
  - Leitura em banco próprio sem um time que saiba lidar com consistência eventual
status: publicado
fontes:
  - id: ms_cqrs
    tipo: artigo
    titulo: "Pattern: Command Query Responsibility Segregation (microservices.io)"
    link: https://microservices.io/patterns/data/cqrs.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: fowler_cqrs
    tipo: artigo
    titulo: CQRS (Martin Fowler)
    link: https://martinfowler.com/bliki/CQRS.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: azure_cqrs
    tipo: artigo
    titulo: CQRS pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[system_design_arquitetura|System design e arquitetura]]"
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[banco_relacional|Banco relacional]]"
  - "[[busca_analitico|Busca]]"
  - "[[analitico_olap|Banco analítico (OLAP)]]"
familia: distribuido-arquitetura
subfamilia: Consistência e dados
problema: Um único modelo atende mal leituras complexas e escritas com regras de negócio, e as duas cargas têm perfis de escala diferentes.
tradeoffs:
  - "Ganha: leitura otimizada e escala independente; paga: dois modelos para manter e sincronizar"
  - "Ganha: domínio de escrita focado; paga: consistência eventual, quando a leitura tem armazenamento próprio"
consequencias:
  - No mesmo banco, os dois modelos podem ser atualizados na mesma transação, sem atraso
  - "Com armazenamento separado, a tela precisa tolerar leitura defasada, e a projeção pede reconstrução e monitoramento de atraso"
sinais:
  compensa:
    - "Leitura e escrita precisam de formatos muito diferentes"
    - "A leitura é muito maior que a escrita e disputa o mesmo banco"
    - "O negócio aceita um pequeno atraso, se a leitura tiver banco próprio"
  nao_compensa:
    - "A tela mostra quase o mesmo que foi gravado"
    - "Uma réplica ou uma visão do banco já resolve"
    - "O usuário precisa ver na hora o que salvou, e a leitura ficaria em outro banco"
padroes:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[change_data_capture|Change Data Capture]]"
  - "[[command|Command (GoF)]]"
  - "[[database_per_service|Database per Service]]"
  - "[[event_sourcing|Event Sourcing]]"
  - "[[event_carried_state_transfer|Event-Carried State Transfer]]"
  - "[[sharding|Sharding]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[sustentar_sistemas_financeiros_em_escala|Sustentar sistemas financeiros em escala]]"
  - "[[operar_varejo_com_picos_sazonais|Operar varejo online com volume alto e picos sazonais]]"
variacoes:
  - arq-escolha-dados
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# CQRS
<!-- padrao:gen -->

## A ideia
Um caminho para mudar dados e outro para mostrar dados. A mudança passa pelas regras do negócio; a consulta entrega pronto o que a tela precisa.

```mermaid
flowchart TD
  U["Pessoa"]:::base -- "muda algo" --> C["Comando: fechar pedido"]:::foco
  C --> R["Regras do negócio"]:::foco --> E[("Modelo de escrita")]:::bom
  E -- "atualiza" --> L[("Modelo de leitura")]:::bom
  U -- "quer ver" --> Q["Consulta: meus pedidos"]:::base --> L
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Comece pelo nível mais simples
| Nível | O que muda | Atraso na leitura |
|---|---|---|
| 1. Código separado | Uma função que fecha o pedido, outra que lista pedidos, no mesmo banco | Não |
| 2. Modelo de leitura no mesmo banco | Uma visão ou tabela já no formato da tela, atualizada na mesma transação | Não |
| 3. Banco de leitura próprio | A escrita publica eventos, e a leitura se atualiza por eles | Sim |

Cada nível custa mais do que o anterior. Só suba quando o de baixo não atender, com medição na mão.

**Precisa de mensageria ou de Event Sourcing?** Não. São combinações possíveis, e cada uma traz o próprio custo.

## Erros comuns
- Aplicar no sistema inteiro. A recomendação é usar só na parte do domínio que ganha com isso.
- Ir direto ao nível 3 e descobrir que a pessoa salva e não vê o que salvou.
- Pôr regra de negócio na leitura.

## Para quem já tem experiência
- No nível 3, publique com [[transactional_outbox|Transactional Outbox]] e faça a projeção aceitar evento repetido.
- Meça o atraso da projeção e tenha um jeito ensaiado de reconstruí-la do zero.
- Para a pessoa que acabou de salvar, leia da escrita ou mostre o resultado do próprio comando.
- Dê ao comando o nome da intenção: `ReservarQuarto`, e não `AtualizarSituacao`.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
