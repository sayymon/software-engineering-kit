---
id: metrica_norte_e_guardrail
tipo: abordagem
nome: "Métrica norte e métricas de proteção"
descricao: "Um número que resume o valor entregue e poucos outros que não podem piorar enquanto ele sobe."
exemplo: "Norte: compras repetidas por mês. Proteção: margem, tempo do checkout e reclamações."
quando_usar:
  - "Quando cada área olha um número diferente"
  - "Ao liberar uma mudança que pode ajudar um lado e machucar outro"
quando_evitar:
  - "Como meta individual de uma pessoa"
status: rascunho
publico: false
fonte_ids:
  - trustworthy_metrics
fontes:
  - id: trustworthy_metrics
    tipo: artigo
    titulo: Trustworthy Online Controlled Experiments
    link: https://experimentguide.com/
    status_revisao: pendente
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - produto
---
# Métrica norte e métricas de proteção
Um número só, sem proteção, convida ao atalho: dá para subir a recompra vendendo com prejuízo.

## Como escolher a métrica norte
- Sobe quando a pessoa recebe valor, e não quando só clica.
- O time consegue mexer nela com o próprio trabalho.
- Qualquer pessoa entende em uma frase.

## Como escolher a proteção
Pergunte o que quebraria se a métrica norte subisse do jeito errado. Dois ou três números bastam, cada um com o seu limite.

Relacionado: [[metricas_de_produto|Métricas de produto]] e [[tec_guardrail_metrics|Métricas de guardrail]].
