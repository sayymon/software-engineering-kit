---
id: metricas_de_produto
tipo: abordagem
nome: Métricas de produto
descricao: Escolher poucos indicadores ligados ao valor entregue e ao comportamento do usuário, para decidir com evidência em vez de opinião.
exemplo: Depois de mudar o cadastro, menos gente volta na segunda semana. O número por etapa mostra que a desistência está na tela de documentos.
quando_usar:
  - Ao definir meta de produto, experimento ou prioridade
  - Ao revisar se uma funcionalidade entregou o resultado esperado
  - Ao comparar coortes e segmentos de usuário
quando_evitar:
  - Como painel de vaidade sem decisão associada
  - Para medir pessoa em vez de comportamento agregado
status: publicado
fonte_ids:
  - nng_teste_ab
  - gov_metricas
fontes:
  - id: gov_metricas
    tipo: artigo
    titulo: "GOV.UK Service Manual, How to set performance metrics for your service"
    link: https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
  - dados
---
# Métricas de produto

## A ideia
Um número só serve se **muda uma decisão**. Comece pela pergunta, e não pelo painel.

```mermaid
flowchart TD
  P["Para que o produto existe?"]:::base --> H["O que achamos que ajuda?"]:::base
  H --> M["O que medir para saber?"]:::foco
  M --> D{"O número muda o que vamos fazer?"}:::foco
  D -- "sim" --> U["Acompanhe"]:::bom
  D -- "não" --> X["Tire do painel"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Três ou quatro números bastam para responder "isto está funcionando?". O resto é detalhe para investigar.

## Tipos
- Métrica principal: o resultado que o produto persegue.
- Métrica de ativação: primeiro valor real entregue ao usuário.
- Retenção: volta a usar depois do primeiro uso.
- Engajamento: frequência e profundidade de uso.
- Funil: etapa em que o usuário avança ou abandona.
- Coorte: grupo com a mesma origem ou data, comparado ao longo do tempo.
- Proteção: o que não pode piorar enquanto o resto melhora.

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
5. Confira se a proteção não piorou.
6. Registre a decisão e revise depois.

## Armadilhas
- Métrica que só cresce e nunca orienta ação.
- Mudança de definição no meio da comparação.
- Sazonalidade tratada como efeito da funcionalidade.
- Média que esconde segmento pequeno e crítico.
- Teste sem métrica de proteção.
- Dado pessoal sem base legal e sem minimização.

## Sinais de alerta
- Painel com dezenas de números e nenhuma decisão.
- Meta sem dono e sem revisão.
- Sucesso declarado sem comparar com linha de base.
- Retenção medida só no primeiro dia.
- Funil sem etapa de valor.

Para escolher: [[metrica_norte_e_guardrail|Métrica norte e métricas de proteção]] e [[resultado_e_entrega|Resultado contra entrega]]. Para decidir depois: [[ciclo_de_vida_da_feature|Ciclo de vida da funcionalidade]].

## Para quem já tem experiência
- Escreva a definição ao lado do número: o que conta, em que janela, de onde vem, quem cuida.
- Olhe por grupo de chegada. A média esconde que os novos estão indo embora.
- Combine número com conversa. O número diz **onde** dói; a pessoa diz **por quê**.
- Prepare a medição junto com a funcionalidade. Depois do lançamento não há mais o "antes" para comparar.
- Colete o mínimo de dado pessoal. Veja [[privacidade_no_ciclo_de_vida_do_dado|Privacidade no ciclo de vida do dado]].

## Próximo passo
Só vai escolher um número? Comece pela [[metrica_norte_e_guardrail|métrica norte]].

Relacionado: [[teoria_de_testes|Teoria de testes]], [[plataforma_e_devex|Plataforma e experiência de desenvolvimento]] e [[acessibilidade_e_i18n|Acessibilidade e internacionalização]].
