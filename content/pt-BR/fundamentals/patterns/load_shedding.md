---
id: load_shedding
tipo: padrao
nome: Load Shedding
aliases:
  - Descarte de carga
descricao: Sob sobrecarga, o serviço rejeita deliberadamente parte das requisições (as menos importantes primeiro) para manter latência e disponibilidade para o restante.
fonte_ids:
  - aws_load_shedding
  - stripe_rate_limiters
exemplo: Com a fila de entrada acima do limite, o serviço recusa pedidos de relatório e mantém os de checkout.
quando_usar:
  - Picos acima da capacidade provisionada
  - Serviços com tráfego priorizável (crítico x opcional)
  - Proteção de dependências compartilhadas
quando_evitar:
  - Sistemas sem priorização possível, em que o descarte aleatório prejudica clientes de forma injusta
  - Cargas previsíveis atendidas por autoscaling a tempo
status: publicado
categorias:
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
  - "[[observabilidade_apm|Observabilidade e APM]]"
familia: distribuido-arquitetura
subfamilia: Resiliência
problema: Quando a demanda excede a capacidade, aceitar tudo faz todas as requisições falharem por lentidão. Rejeitar uma parte preserva as demais.
tradeoffs:
  - "Ganha: o serviço continua respondendo ao tráfego prioritário; paga: algumas requisições legítimas são recusadas"
  - "Ganha: recuperação mais rápida; paga: exige classificar prioridade e detectar sobrecarga com precisão"
consequencias:
  - Os clientes precisam tratar 503 e 429 com retry com jitter
  - Métricas de descarte entram nos SLOs
sinais:
  compensa:
    - "No pico, todos os pedidos ficam lentos em vez de alguns serem recusados"
    - "Dá para separar pedidos essenciais dos adiáveis"
  nao_compensa:
    - "Aumentar a capacidade automaticamente acompanha o pico"
    - "Todo pedido tem a mesma importância e nenhum pode ser recusado"
padroes:
  - "[[backpressure|Backpressure]]"
  - "[[bulkhead|Bulkhead]]"
  - "[[rate_limiting|Rate Limiting (padrão)]]"
  - "[[timeout|Timeout]]"
casosDeUso:
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[operar_varejo_com_picos_sazonais|Operar varejo online com volume alto e picos sazonais]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Load Shedding
<!-- padrao:gen -->

## A ideia
Quando chega mais pedido do que o serviço aguenta, atender todos deixa todos lentos, e ninguém recebe resposta a tempo. Melhor recusar uma parte logo na entrada e atender bem o resto.

```mermaid
flowchart TD
  P["Pedidos acima da capacidade"]:::base --> S{"O servidor está no limite?"}:::foco
  S -- "não" --> A["Atende todos"]:::bom
  S -- "sim" --> I{"É essencial?"}:::foco
  I -- "sim: pagar" --> B["Atende rápido"]:::bom
  I -- "não: relatório" --> R["Recusa na hora"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Por que recusar ajuda
Sob sobrecarga, o servidor gasta esforço em respostas que o cliente já desistiu de esperar. O cliente repete, a carga cresce, e o serviço não se recupera sozinho. Recusar cedo corta esse ciclo.

## Erros comuns
- Recusar tarde, depois de já ter feito o trabalho. A recusa precisa ser a parte mais barata.
- Usar o mesmo limite de processador para recusar e para criar máquinas. O descarte segura o uso, e a capacidade nova nunca chega.
- Misturar o tempo das recusas com o dos atendimentos. Recusar é rápido, e o painel parece ótimo.
- Não testar além do ponto em que o serviço quebra.

## Por onde começar
1. Liste o que não pode parar e o que pode esperar.
2. Teste com carga até passar do limite, e veja quantos pedidos ainda saem bem.
3. Comece recusando só o que pode esperar, com alerta ligado.

## Para quem já tem experiência
- Meça o que foi atendido a tempo, e não o total recebido. No teste ideal, essa linha fica estável quando a carga passa do limite.
- Descarte o pedido cujo prazo já venceu antes de começar a trabalhar nele.
- Recusa com capacidade sobrando é alarme falso. Trate como defeito.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
