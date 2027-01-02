---
id: deadlock
tipo: abordagem
nome: "Deadlock"
descricao: "Duas tarefas param para sempre porque cada uma segura o que a outra espera."
exemplo: "Uma transferência trava a conta A e pede a B. Outra, no mesmo instante, trava a B e pede a A. As duas ficam paradas."
quando_usar:
  - "Quando o sistema congela sem erro e sem gastar processador"
  - "Ao escrever código que precisa de duas travas ao mesmo tempo"
quando_evitar:
  - "Quando a espera termina sozinha depois de um tempo: aí é fila, e não deadlock"
status: publicado
fonte_ids:
  - ostep_defeitos_concorrencia
  - postgres_travas
fontes:
  - id: ostep_defeitos_concorrencia
    tipo: artigo
    titulo: "Operating Systems, Three Easy Pieces: Common Concurrency Problems"
    link: https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: postgres_travas
    tipo: artigo
    titulo: "Explicit Locking (PostgreSQL Documentation)"
    link: https://www.postgresql.org/docs/current/explicit-locking.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - concorrencia
  - banco-de-dados
---
# Deadlock

## A ideia
Num corredor estreito, duas pessoas se encontram. Cada uma espera a outra recuar. Ninguém está errado, e **ninguém sai do lugar**. Também se chama impasse, ou bloqueio mútuo.

```mermaid
flowchart TD
  T1["Transferência 1 segura a conta A"]:::foco -- "espera" --> B["Conta B"]:::ruim
  B -- "está com" --> T2["Transferência 2 segura a conta B"]:::foco
  T2 -- "espera" --> A["Conta A"]:::ruim
  A -- "está com" --> T1
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

A saída mais simples: **todos pegam na mesma ordem**. Se as duas começassem pela conta A, a segunda só esperaria a vez.

## As quatro condições
O deadlock só existe se as quatro forem verdade. Derrube uma, e ele não acontece.

| Condição | Como derrubar |
|---|---|
| Só um usa por vez | Evite a trava: dado que não muda, operação em um passo |
| Segura um e espera outro | Pegue tudo de uma vez, ou nada |
| Ninguém pode tomar à força | Espere com prazo; venceu, solte tudo e recomece |
| A espera forma um círculo | Pegue sempre na mesma ordem |

## O que fazer
1. Defina uma ordem, como a do menor número de conta para o maior, e escreva-a no código.
2. Segure a trava pelo menor tempo possível. Nunca durante uma chamada de rede.
3. Ponha prazo em toda espera.
4. Se o banco acusar deadlock, refaça a transação inteira, com limite de tentativas.

## Como descobrir
- No banco: ele percebe o círculo, cancela uma das transações e registra quais eram.
- No programa: peça uma lista do que cada thread está esperando. O círculo aparece ali.

## Erros comuns
- Aumentar o prazo de espera. O círculo continua, e a queixa só demora mais.
- Refazer só o último comando depois do erro. A transação inteira foi desfeita.
- Chamar código de outra pessoa com a trava na mão. Ele pode pedir outra trava.

## Para quem já tem experiência
- No banco, ele nasce sem nenhuma trava explícita: duas atualizações das mesmas linhas em ordem diferente bastam. Ordene as linhas antes de atualizar em lote.
- Não conte com qual transação será cancelada. Todas precisam saber refazer.
- Tentar, soltar e tentar de novo pode virar **livelock**: as duas recuam juntas para sempre. Some uma espera aleatória.
- Pool de conexões também trava: se cada tarefa segura uma e pede a segunda, um pool cheio nunca anda.

## Próximo passo
Dá para evitar a trava? Veja as opções em [[condicao_de_corrida|Condição de corrida]].

Relacionado: [[concorrencia_e_paralelismo|Concorrência e paralelismo]], [[modelagem_indices_e_transacoes|Transações]], [[timeout|Timeout]] e [[retry_backoff_exponencial|Retry com backoff]].
