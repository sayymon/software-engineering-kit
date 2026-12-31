---
id: finops_e_custo_unitario
tipo: abordagem
nome: FinOps e custo unitário
descricao: Tornar custo de nuvem e operação visível por serviço, cliente e transação, e usar essa visão para decidir arquitetura e prioridade.
exemplo: O custo por pedido sobe após uma consulta sem cache; a equipe vê o impacto por tenant e corrige antes de fechar o mês.
quando_usar:
  - Quando o custo cresce mais que o uso ou a receita
  - Ao escolher arquitetura, tamanho, cache ou modelo de cobrança
  - Ao definir preço, margem e prioridade de otimização
quando_evitar:
  - Como corte cego que degrada confiabilidade ou experiência
  - Para micro-otimizar centavos enquanto o gargalo está em outro lugar
status: rascunho
fonte_ids:
  - finops_framework
fontes:
  - id: finops_framework
    tipo: artigo
    titulo: FinOps Framework
    link: https://www.finops.org/framework/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - custo
  - nuvem
---
# FinOps e custo unitário
Custo total não decide prioridade; custo por unidade de valor decide. A unidade pode ser requisição, pedido, cliente, tenant, transação ou minuto de uso. Sem ela, crescimento e eficiência parecem a mesma coisa.

## Visibilidade
- Etiqueta recurso por serviço, time, ambiente e tenant quando possível.
- Separe custo fixo, variável e ocioso.
- Rateio pode ser aproximado, mas precisa ser explícito.
- Relatório mostra tendência e variação, não só a fatura do mês.
- Alerta de anomalia evita surpresa no fechamento.

## Custo unitário
- Divida o custo pelo volume que gera valor.
- Compare a mesma unidade ao longo do tempo e entre arquiteturas.
- Inclua pessoas, licença e operação, não só infraestrutura.
- Margem por cliente revela contrato que cresce sem retorno.
- Custo por requisição expõe consulta, cache e modelo caro.

## Otimização
- Ajuste tamanho e capacidade ao uso real.
- Escala automática reduz ocioso, mas pode aumentar latência e custo de cold start.
- [[cache_aside|Cache aside]] e [[semantic_caching|Cache semântico]] reduzem chamada repetida.
- Ciclo de vida de armazenamento e retenção cortam dado sem uso.
- Compromisso de longo prazo ajuda carga previsível; flexibilidade ajuda pico incerto.
- [[rate_limiting|Rate limiting]] protege custo e capacidade ao mesmo tempo.
- Otimização que quebra SLO não é economia.

## Decisão
- Quem é o dono do custo e quem aprova exceção.
- Qual trade-off entre custo, latência, confiabilidade e experiência.
- Qual meta de eficiência e em qual prazo.
- Como revisar depois da mudança.

## Sinais de alerta
- Fatura sem dono e sem rateio.
- Crescimento de custo sem crescimento de uso.
- Recurso ocioso contratado para pico que não existe.
- Cache ou retenção infinita por falta de política.
- Preço definido sem custo unitário.
- Corte que aumenta incidente e retrabalho.

Relacionado: [[plataforma_e_devex|Plataforma e experiência de desenvolvimento]], [[consistencia_e_consenso|Consistência e consenso]] e [[multi_tenancy|Multi-tenancy]].
