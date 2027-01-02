---
id: rate_limiting
tipo: padrao
nome: Rate Limiting
aliases:
  - Throttling
  - Limitação de Taxa
descricao: Limita o número de requisições que um cliente pode fazer em um período, usando algoritmos como token bucket, leaky bucket e janelas fixas ou deslizantes.
fonte_ids:
  - azure_rate_limiting
  - aws_load_shedding
  - stripe_rate_limiters
  - cloudflare_contagem
exemplo: O gateway permite 100 requisições por minuto por chave de API e responde 429 com o cabeçalho Retry-After ao exceder.
quando_usar:
  - APIs públicas e parceiros com cota contratada
  - Proteção de dependências com capacidade conhecida
  - Prevenção de abuso e de custo em chamadas pagas (inclusive LLM)
quando_evitar:
  - Tráfego interno controlado por backpressure, em que o limite duplicaria o mecanismo
  - Quando a causa da sobrecarga é capacidade insuficiente e a ação correta é escalar
status: publicado
fontes:
  - id: cloudflare_contagem
    tipo: guia
    titulo: "How we built rate limiting capable of scaling to millions of domains (Cloudflare)"
    link: https://blog.cloudflare.com/counting-things-a-lot-of-different-things/
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
  - "[[chave_valor_cache|Chave-valor e cache]]"
familia: distribuido-arquitetura
subfamilia: Resiliência
problema: Clientes sem limite esgotam capacidade, geram custo imprevisível e degradam o serviço para todos, seja por abuso ou por bug.
tradeoffs:
  - "Ganha: justiça entre clientes e proteção do serviço; paga: clientes legítimos podem receber 429 em picos"
  - "Ganha: custo previsível; paga: estado distribuído (contadores) para manter consistente"
consequencias:
  - Retornar 429 com Retry-After ajuda os clientes a se adaptarem
  - Limites por cliente, por rota e globais podem coexistir
sinais:
  compensa:
    - "Um único consumidor já deixou os outros lentos"
    - "A dependência por trás cobra por chamada ou tem cota"
    - "Há tentativa repetida de senha ou de cadastro"
  nao_compensa:
    - "O serviço é interno, com poucos consumidores conhecidos"
    - "A capacidade sobra mesmo no pico medido"
padroes:
  - "[[api_gateway|API Gateway (padrão)]]"
  - "[[backpressure|Backpressure]]"
  - "[[bulkhead|Bulkhead]]"
  - "[[cache_aside|Cache-aside]]"
  - "[[load_shedding|Load Shedding]]"
casosDeUso:
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
variacoes: []
notaCompleta:
  - "[[rate_limiting|Rate Limiting]]"
dataVerificacao: 2027-01-01
tags:
  - padrao
guia_ids:
  - tec_rate_limiting
---
# Rate Limiting
<!-- padrao:gen -->

## A ideia
Cada cliente tem uma cota por período. Dentro da cota, o pedido passa. Acima dela, recebe uma recusa educada, que diz quando voltar.

```mermaid
flowchart TD
  P["Pedido chega com a chave do cliente"]:::base --> E{"Ainda tem cota neste minuto?"}:::foco
  E -- "sim" --> A["Atende e desconta 1"]:::bom
  E -- "não" --> R["Recusa com 429 e diz quando voltar"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Os dois lados
- **Você recebe chamadas:** o limite protege o serviço e divide a capacidade entre os clientes.
- **Você chama um serviço com cota:** controle o seu ritmo. Guarde os pedidos numa fila durável e envie aos poucos, em vez de ser recusado e insistir.

## Como contar
| Jeito | Como funciona | Cuidado |
|---|---|---|
| Janela fixa | Zera a conta a cada minuto | Deixa passar até o dobro na virada |
| Janela deslizante | Conta sempre os últimos 60 segundos | Guarda mais dados |
| Balde de fichas (token bucket) | Cada pedido gasta uma ficha; elas voltam num ritmo fixo | Aceita rajadas até o tamanho do balde |
| Balde furado (leaky bucket) | Saída em ritmo constante | A rajada espera ou é recusada |

Na dúvida, comece pelo balde de fichas: aceita uma rajada curta e segura o ritmo médio.

## Erros comuns
- Contar em cada servidor separadamente. Com dez servidores, o limite real vira dez vezes maior.
- Limitar só por endereço de rede: muita gente de uma mesma empresa divide o mesmo.
- Recusar sem dizer quando voltar. O cliente insiste e piora.
- Dar o mesmo peso a um pedido barato e a um caro.

## Limitar ou descartar?
O limite olha **quem pede** e vale sempre. O [[load_shedding|Load Shedding]] olha **como está o servidor** e só age na sobrecarga. Um não substitui o outro.

## Para quem já tem experiência
- Decida o que fazer quando o contador compartilhado cair: liberar tudo ou recusar tudo. Num login, recusar costuma ser o certo.
- Solte aos poucos: 100 por segundo podem ser 20 a cada 200 ms, sem rajada.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
