---
id: avaliacao_e_deriva
tipo: abordagem
nome: "Avaliação e deriva de modelos"
descricao: "Avaliar é medir se o modelo acerta nos casos que importam, antes de usar. Deriva é o mundo mudar depois, e o modelo que era bom piorar sem ninguém mexer nele."
exemplo: "Um filtro de fraude acertava bem em março. Em novembro os golpes mudaram, o código é o mesmo e ele passou a deixar escapar."
quando_usar:
  - "Antes de colocar um modelo no ar, e a cada troca de modelo ou de prompt"
  - "Quando as pessoas reclamam de uma resposta pior e nada foi alterado"
quando_evitar:
  - "Para regra exata: um teste comum com resultado certo ou errado basta"
status: publicado
fonte_ids:
  - ml_crash_divisao
  - ml_crash_metricas
  - ml_crash_monitoramento
  - regras_de_ml
fontes:
  - id: ml_crash_divisao
    tipo: artigo
    titulo: "Datasets: Dividing the original dataset (Google Machine Learning Crash Course)"
    link: https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ml_crash_metricas
    tipo: artigo
    titulo: "Classification: Accuracy, recall, precision, and related metrics (Google Machine Learning Crash Course)"
    link: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ml_crash_monitoramento
    tipo: artigo
    titulo: "Production ML systems: Monitoring pipelines (Google Machine Learning Crash Course)"
    link: https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: regras_de_ml
    tipo: artigo
    titulo: "Rules of Machine Learning: Best Practices for ML Engineering"
    link: https://developers.google.com/machine-learning/guides/rules-of-ml
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - ia
  - qualidade
---
# Avaliação e deriva de modelos

## A ideia
**Avaliação** é a prova de direção: antes de dirigir sozinho, mostre que sabe, em situações que você **não treinou**. **Deriva** é a cidade mudar depois: ruas novas, placas novas. Quem tirou a carteira uma vez e nunca mais olhou o mapa começa a errar.

```mermaid
flowchart TD
  A["Casos de prova, com a resposta certa"]:::base --> B["Mede o modelo"]:::foco
  B --> C{"Passou do mínimo?"}:::foco
  C -- "não" --> D["Ajusta"]:::ruim
  D --> B
  C -- "sim" --> E["Vai ao ar"]:::bom
  E --> F["Acompanha o uso real"]:::foco
  F -- "casos novos" --> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Como montar a primeira avaliação
1. Junte 30 a 50 casos **reais**: comuns, difíceis e os que já deram errado.
2. Escreva o que é uma boa resposta para cada um.
3. Separe uma parte e **não olhe para ela** enquanto ajusta. É a prova final.
4. Decida o mínimo aceitável **antes** de ver o resultado.
5. Compare com algo simples: a regra atual, ou a versão anterior.
6. Rode a cada mudança e guarde o número.

Trinta casos mostram erro grande. Para diferença pequena, é preciso bem mais: veja [[tec_evals|Evals de IA]].

## A nota que engana
De cada 100 compras, 1 é fraude. Um modelo que responde "não é fraude" para tudo acerta **99%**, e não serve para nada. Por isso, duas perguntas:

- **Precisão:** dos que ele apontou, quantos eram mesmo?
- **Cobertura** (recall): dos que existiam, quantos ele achou?

Apertar uma costuma soltar a outra. Qual erro custa mais: bloquear quem é honesto, ou deixar passar o golpe?

## Os jeitos de piorar sozinho
- **Mudou a entrada:** chegou público novo, outro idioma, outro formato.
- **Mudou a resposta certa:** a mesma compra que era normal virou golpe.
- **Mudou o caminho:** um campo passou a vir vazio, ou é calculado de outro jeito.
- **Mudou o modelo:** o fornecedor trocou a versão por trás do mesmo nome.

## Como perceber
- Compare a entrada desta semana com a da avaliação.
- Olhe a saída: respostas mais longas, mais recusas, uma categoria sumindo.
- Revise à mão uma amostra pequena, toda semana.
- Dê à pessoa um jeito fácil de dizer "isto está errado".

## Erros comuns
- Testar com os mesmos exemplos usados para ajustar.
- Olhar só a média. Ela esconde o grupo que vai muito mal.
- Retreinar no automático quando algo muda. Pode ser um defeito no dado.
- Não ter como voltar à versão anterior.

## Para quem já tem experiência
- Conjunto de prova se gasta. Cada decisão tomada olhando para ele o aproxima do treino. Renove.
- Quando o rótulo demora, a deriva da entrada é só um indício. Ela pode mudar sem a qualidade cair, e o contrário também acontece.
- Separe por tempo, e não por sorteio, quando o uso é prever o futuro. Sorteio vaza informação.
- Modelo como juiz precisa ser medido contra pessoas antes de valer: [[llm_as_judge|LLM as judge]].
- Compare versões caso a caso, nos mesmos casos. É mais sensível do que comparar duas médias.
- O modelo muda o que as pessoas fazem, e isso vira o próximo dado. Guarde uma fatia sem a influência dele.

## Próximo passo
Leve isso para a rotina de produção: [[mlops_e_dados_de_ia|MLOps e dados de IA]].

Relacionado: [[modelo_de_linguagem|Como funciona um modelo de linguagem]], [[guardrails_llm|Guardrails]], [[observabilidade|Observabilidade]] e [[teoria_de_testes|Teoria de testes]].
