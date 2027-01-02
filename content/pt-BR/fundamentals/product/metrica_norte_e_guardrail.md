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
status: publicado
fonte_ids:
  - nng_teste_ab
  - amplitude_metrica_norte
fontes:
  - id: amplitude_metrica_norte
    tipo: artigo
    titulo: "Every Product Needs a North Star Metric"
    link: https://amplitude.com/blog/product-north-star-metric
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# Métrica norte e métricas de proteção

## A ideia
No carro, você olha a velocidade **e** a temperatura do motor. A métrica norte diz se você avança. As de proteção dizem se algo está quebrando no caminho.

```mermaid
flowchart TD
  N["Norte: compras repetidas por mês"]:::foco --> P{"A proteção continua boa?"}:::foco
  P -- "sim" --> S["Avanço de verdade"]:::bom
  P -- "não: a margem caiu" --> X["Subiu do jeito errado"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Um número só, sem proteção, convida ao atalho: dá para subir a recompra vendendo com prejuízo.

## Como escolher a métrica norte
- Sobe quando a pessoa recebe valor, e não quando só clica.
- O time consegue mexer nela com o próprio trabalho.
- Qualquer pessoa entende em uma frase.

## Como escolher a proteção
Pergunte o que quebraria se a métrica norte subisse do jeito errado. Dois ou três números bastam, cada um com o seu limite.

## Para quem já tem experiência
- Prefira um sinal que aparece **antes** do dinheiro. Receita do mês conta o que já passou.
- Escreva o limite da proteção antes do teste. Depois, sempre aparece um motivo para aceitar a piora.
- A métrica norte vale por uma estratégia, e não para sempre. Mudou a estratégia, reveja o número.
- Quando um número vira meta com prêmio, as pessoas melhoram o número. Não ligue a norte a bônus individual.

## Próximo passo
Precisa escolher os outros números? Veja [[metricas_de_produto|Métricas de produto]].

Relacionado: [[metricas_de_produto|Métricas de produto]] e [[tec_guardrail_metrics|Métricas de guardrail]].
