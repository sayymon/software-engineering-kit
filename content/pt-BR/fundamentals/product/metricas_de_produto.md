---
id: metricas_de_produto
tipo: abordagem
nome: Métricas de produto
descricao: Escolher poucos indicadores ligados ao valor entregue e ao comportamento do usuário, para decidir com evidência em vez de opinião.
exemplo: Retenção semanal cai após uma mudança de onboarding; o funil mostra em qual etapa o usuário abandona.
quando_usar:
  - Ao definir meta de produto, experimento ou prioridade
  - Ao revisar se uma funcionalidade entregou o resultado esperado
  - Ao comparar coortes e segmentos de usuário
quando_evitar:
  - Como painel de vaidade sem decisão associada
  - Para medir pessoa em vez de comportamento agregado
status: rascunho
publico: false
fonte_ids:
  - lean_analytics
  - trustworthy_metrics
fontes:
  - id: lean_analytics
    tipo: livro
    titulo: Lean Analytics
    link: https://leananalyticsbook.com/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: trustworthy_metrics
    tipo: artigo
    titulo: Trustworthy Online Controlled Experiments
    link: https://experimentguide.com/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - produto
  - dados
---
# Métricas de produto
Métrica de produto responde se o comportamento mudou e se isso importa para o resultado. Ela precisa de definição, fonte, janela e dono, senão vira número disputável.

## Tipos
- Métrica principal: o resultado que o produto persegue.
- Métrica de ativação: primeiro valor real entregue ao usuário.
- Retenção: volta a usar depois do primeiro uso.
- Engajamento: frequência e profundidade de uso.
- Funil: etapa em que o usuário avança ou abandona.
- Coorte: grupo com a mesma origem ou data, comparado ao longo do tempo.
- Guardrail: o que não pode piorar no experimento.
- Contra-métrica: efeito colateral que o ganho pode esconder.

## Boa métrica
- Acionável: muda uma decisão.
- Comparável: mesma definição ao longo do tempo.
- Segmentável: permite separar público, canal e plano.
- Sensível: reage em janela útil.
- Difícil de manipular: não premia vaidade.
- Ligada ao valor: não só ao clique.

## Como usar
1. Declare a pergunta e a decisão que a métrica deve apoiar.
2. Defina numerador, denominador, janela e fonte.
3. Estabeleça linha de base e segmento.
4. Meça antes e depois com o mesmo critério.
5. Compare com guardrail e contra-métrica.
6. Registre a decisão e revise depois.

## Armadilhas
- Métrica que só cresce e nunca orienta ação.
- Mudança de definição no meio da comparação.
- Sazonalidade tratada como efeito da feature.
- Média que esconde segmento pequeno e crítico.
- Experimento sem guardrail.
- Dado pessoal sem base legal e sem minimização.

## Sinais de alerta
- Painel com dezenas de números e nenhuma decisão.
- Meta sem dono e sem revisão.
- Sucesso declarado sem comparar com linha de base.
- Retenção medida só no primeiro dia.
- Funil sem etapa de valor.

Para escolher: [[metrica_norte_e_guardrail|Métrica norte e métricas de proteção]] e [[resultado_e_entrega|Resultado contra entrega]]. Para decidir depois: [[ciclo_de_vida_da_feature|Ciclo de vida da funcionalidade]].

Relacionado: [[teoria_de_testes|Teoria de testes]], [[plataforma_e_devex|Plataforma e experiência de desenvolvimento]] e [[acessibilidade_e_i18n|Acessibilidade e internacionalização]].
